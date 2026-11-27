// Live project list from the public GitHub API, merged with curated overrides.
// Curated repositories hosted under other owners (organisations) are fetched
// individually and treated exactly like the account's own repositories.
// Unauthenticated requests are limited to 60/hour per visitor IP, so results
// are cached and the curated list is used whenever GitHub is unreachable.

export const CACHE_TTL = 60 * 60 * 1000;
const MAX_TAGS = 3;

const repoKey = url => url?.replace(/^https:\/\/github\.com\//i, '').replace(/\/$/, '').toLowerCase();

function prettify(name) {
  return name.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim().replace(/\b[a-z]/g, c => c.toUpperCase());
}

function fromRepo(repo, curated) {
  const tags = [...new Set([curated?.tag, repo.language, ...(repo.topics || [])].filter(Boolean))];
  return {
    name: curated?.name || prettify(repo.name),
    category: curated?.category || (repo.language ? `${repo.language} project` : 'Repository'),
    description: curated?.description || repo.description
      || `Source code for ${prettify(repo.name)}${repo.language ? `, written in ${repo.language}` : ''}.`,
    url: repo.html_url,
    tags: tags.slice(0, MAX_TAGS),
    stars: repo.stargazers_count || 0,
    updated: repo.pushed_at,
    featured: Boolean(curated?.featured),
  };
}

function fromCurated(project) {
  return { ...project, tags: project.tag ? [project.tag] : [], stars: 0, updated: null, featured: Boolean(project.featured) };
}

// Featured first, then most recently pushed. Curated repositories outside the
// account (e.g. organisation repos) are fetched live and ranked the same way.
export function mergeProjects(repos, curated, { user, hidden = [] } = {}) {
  const overrides = new Map(curated.map(project => [repoKey(project.url), project]));
  const hiddenSet = new Set(hidden.map(name => `${user}/${name}`.toLowerCase()));
  const seen = new Set();
  const live = repos
    .filter(repo => !repo.fork && !repo.archived && !repo.private)
    .filter(repo => repo.full_name.toLowerCase() !== `${user}/${user}`.toLowerCase()) // profile README repo
    .filter(repo => !hiddenSet.has(repo.full_name.toLowerCase()))
    .filter(repo => !seen.has(repo.full_name.toLowerCase()) && seen.add(repo.full_name.toLowerCase()))
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
    .map(repo => fromRepo(repo, overrides.get(repo.full_name.toLowerCase())));
  // Curated repos outside the account that could not be fetched still appear;
  // ones inside it that GitHub no longer lists were deleted or made private.
  const missing = curated
    .filter(project => !seen.has(repoKey(project.url)))
    .filter(project => !repoKey(project.url).startsWith(`${user}/`.toLowerCase()))
    .map(fromCurated);
  const all = [...live, ...missing];
  return [...all.filter(p => p.featured), ...all.filter(p => !p.featured)];
}

async function fetchJSON(fetchImpl, path) {
  const response = await fetchImpl(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json' } });
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
  return response.json();
}

export async function loadProjects({ user, curated, hidden, fetchImpl = globalThis.fetch, storage = globalThis.localStorage, now = Date.now() }) {
  const cacheKey = `github-repos:${user}`;
  let cached;
  try { cached = JSON.parse(storage?.getItem(cacheKey) || 'null'); } catch { cached = null; }
  const build = (repos, source, fetchedAt) => ({ projects: mergeProjects(repos, curated, { user, hidden }), source, fetchedAt });

  if (cached && now - cached.fetchedAt < CACHE_TTL) return build(cached.repos, 'live', cached.fetchedAt);
  const external = curated.map(project => repoKey(project.url))
    .filter(key => /^[^/]+\/[^/]+$/.test(key) && !key.startsWith(`${user}/`.toLowerCase()));
  try {
    const [own, ...others] = await Promise.all([
      fetchJSON(fetchImpl, `/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=100`),
      // One failing external repo should not hide the rest of the list.
      ...external.map(key => fetchJSON(fetchImpl, `/repos/${key}`).catch(() => null)),
    ]);
    if (!Array.isArray(own)) throw new Error('Unexpected GitHub response');
    const repos = [...own, ...others.filter(repo => repo?.full_name)];
    try { storage?.setItem(cacheKey, JSON.stringify({ fetchedAt: now, repos })); } catch { /* storage full or blocked */ }
    return build(repos, 'live', now);
  } catch {
    // A stale cache is still better than the hand-written list.
    if (cached) return build(cached.repos, 'cached', cached.fetchedAt);
    return { projects: curated.map(fromCurated), source: 'fallback', fetchedAt: null };
  }
}

export function relativeTime(iso, now = Date.now()) {
  const seconds = Math.max(0, (now - Date.parse(iso)) / 1000);
  const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (const [unit, size] of units) {
    const value = Math.floor(seconds / size);
    if (value >= 1) return `${value} ${unit}${value > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}
