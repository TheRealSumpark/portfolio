import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeProjects, loadProjects, relativeTime, CACHE_TTL } from '../src/github-projects.mjs';

const user = 'TheRealSumpark';
const repo = (name, pushed, extra = {}) => ({
  name, full_name: `${user}/${name}`, html_url: `https://github.com/${user}/${name}`,
  pushed_at: pushed, language: 'C', topics: [], stargazers_count: 0, fork: false, archived: false, description: null, ...extra,
});
const curated = [
  { name: 'E-Portfolio', category: 'Creative development', tag: 'Three.js', description: 'Curated.', url: `https://github.com/${user}/portfolio`, featured: true },
  { name: 'BestHost', category: 'Web application', tag: 'Symfony', description: 'Org repo.', url: 'https://github.com/PIDEVSportify/BestHost' },
  { name: 'Deleted', category: 'Old', tag: 'C', description: 'Gone.', url: `https://github.com/${user}/Deleted` },
];
const repos = [
  repo('old_thing', '2020-01-01T00:00:00Z'),
  repo('portfolio', '2026-01-01T00:00:00Z', { language: 'JavaScript' }),
  repo('newTool', '2026-06-01T00:00:00Z', { topics: ['security'], stargazers_count: 4 }),
  repo('forked', '2026-11-01T00:00:00Z', { fork: true }),
  repo('archived', '2026-11-01T00:00:00Z', { archived: true }),
  repo('secret', '2026-11-01T00:00:00Z'),
  repo(user, '2026-11-01T00:00:00Z'),
];

test('live repos are filtered, ordered newest first, and enriched by curated entries', () => {
  const list = mergeProjects(repos, curated, { user, hidden: ['secret'] });
  assert.deepEqual(list.map(p => p.name), ['E-Portfolio', 'New Tool', 'Old Thing', 'BestHost']);
  assert.equal(list[0].description, 'Curated.');
  assert.deepEqual(list[0].tags, ['Three.js', 'JavaScript']);
  assert.deepEqual(list[1].tags, ['C', 'security']);
  assert.equal(list[1].stars, 4);
  assert.match(list[2].description, /written in C/);
  assert.equal(list[3].updated, null);
});

const memoryStorage = () => { const data = new Map(); return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) }; };

test('successful fetch is cached and reused within the TTL', async () => {
  const storage = memoryStorage();
  let calls = 0;
  const fetchImpl = async () => { calls++; return { ok: true, json: async () => repos }; };
  const first = await loadProjects({ user, curated, fetchImpl, storage, now: 1000 });
  const second = await loadProjects({ user, curated, fetchImpl, storage, now: 1000 + CACHE_TTL - 1 });
  assert.equal(calls, 2); // account repos + one organisation repo, none on the cached load
  assert.equal(first.source, 'live');
  assert.deepEqual(second.projects, first.projects);
});

test('rate limits fall back to stale cache, then to the curated list', async () => {
  const fetchImpl = async () => ({ ok: false, status: 403 });
  const storage = memoryStorage();
  storage.setItem(`github-repos:${user}`, JSON.stringify({ fetchedAt: 0, repos }));
  const stale = await loadProjects({ user, curated, fetchImpl, storage, now: CACHE_TTL * 5 });
  assert.equal(stale.source, 'cached');
  const none = await loadProjects({ user, curated, fetchImpl: async () => { throw new Error('offline'); }, storage: memoryStorage() });
  assert.equal(none.source, 'fallback');
  assert.deepEqual(none.projects.map(p => p.name), curated.map(p => p.name));
});

test('relative time reads naturally', () => {
  const now = Date.parse('2026-11-27T00:00:00Z');
  assert.equal(relativeTime('2026-11-26T00:00:00Z', now), '1 day ago');
  assert.equal(relativeTime('2026-09-01T00:00:00Z', now), '2 months ago');
  assert.equal(relativeTime('2026-11-27T00:00:00Z', now), 'just now');
});

test('organisation repos are fetched and ranked by date like the account\'s own', async () => {
  const besthost = { ...repo('BestHost', '2021-03-01T00:00:00Z', { language: 'PHP' }), full_name: 'PIDEVSportify/BestHost', html_url: 'https://github.com/PIDEVSportify/BestHost' };
  const requested = [];
  const fetchImpl = async url => {
    requested.push(url);
    if (url.includes('/repos/pidevsportify/besthost')) return { ok: true, json: async () => besthost };
    if (url.includes(`/users/${user}/repos`)) return { ok: true, json: async () => repos };
    return { ok: false, status: 404 };
  };
  const { projects } = await loadProjects({ user, curated, hidden: ['secret'], fetchImpl, storage: memoryStorage() });
  assert.deepEqual(projects.map(p => p.name), ['E-Portfolio', 'New Tool', 'BestHost', 'Old Thing']);
  const card = projects[2];
  assert.equal(card.description, 'Org repo.');
  assert.equal(card.updated, besthost.pushed_at);
  assert.deepEqual(card.tags, ['Symfony', 'PHP']);
  assert.equal(requested.length, 2);
});
