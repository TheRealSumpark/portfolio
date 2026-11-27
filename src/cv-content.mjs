// Public CV content adapted from the English and French versions supplied by Yassine.
// Contact links come from the portfolio profile; personal phone details are omitted.
// Keep both languages in step: same groups, same order, same facts.
const technologies = [
  ['NetExec', 'BloodHound', 'PowerView', 'BloodyAD', 'ADMiner'],
  ['Burp Suite', 'SQLmap', 'FFUF', 'Gobuster', 'Dirsearch', 'XSSer', 'Ysoserial'],
  ['Metasploit', 'Sliver C2', 'Rustscan'],
  ['SEKOIA', 'SentinelOne', 'Microsoft 365 Defender', 'Wazuh'],
  ['Sigma', 'n8n', 'MCP'],
  ['KAPE', 'Volatility', 'FTK Imager'],
  ['Python', 'Bash', 'JavaScript', 'PHP', 'C', 'C++', 'Java'],
  ['Django', 'Flask', 'Laravel', 'Symfony'],
];

export const cvContent = {
  en: {
    eyebrow: '04 / Experience in orbit',
    title: 'My',
    introduction: 'Professional experience, certifications, technical strengths, and education.',
    role: 'Cybersecurity Engineer — Penetration Testing · SOC · DFIR',
    profile: 'Cybersecurity engineer with 3+ years of experience across penetration testing, security operations, and digital forensics. Leads Active Directory and web application assessments end to end, from scoping and client communication to reporting and remediation walkthroughs, and builds detection rules and automation for monitored client environments. Hack The Box CPTS and CWES certified.',
    expertise: ['Active Directory pentesting', 'Web application security', 'Detection engineering', 'Incident response & DFIR', 'Secure code review'],
    location: 'Paris, France',
    sections: { experience: 'Experience', education: 'Education', certifications: 'Certifications', technologies: 'Technical skills', languages: 'Languages' },
    verify: 'Verify',
    verifyLabel: name => `Verify the ${name} credential on Hack The Box`,
    job: {
      role: 'Cybersecurity Engineer',
      company: 'DELETEC',
      location: 'Paris, France',
      dates: 'Jan 2024 – Present',
      groups: [
        {
          title: 'Offensive security',
          highlights: [
            'Lead Active Directory and web application penetration tests, independently or in pairs, from scoping through the final report.',
            'Own client communication during engagements and present findings and prioritised remediation plans in debrief meetings.',
            'Wrote the team’s Active Directory assessment methodology and its standard report template.',
            'Test internal web applications and review Python, Django, and Flask code, guiding developers through remediation.',
          ],
        },
        {
          title: 'SOC & detection engineering',
          highlights: [
            'Monitor internal systems and three client environments with SIEM and EDR platforms (SEKOIA, SentinelOne, Microsoft 365 Defender), investigating IOCs and tracking KPIs to improve monitoring and reporting.',
            'Write and tune Sigma detection rules, and build enrichment workflows and automated reporting pipelines with n8n.',
            'Built an MCP (Model Context Protocol) interface for the SEKOIA monitoring dashboard, bringing SOC data into AI-assisted workflows.',
          ],
        },
        {
          title: 'Incident response & forensics',
          highlights: [
            'Lead digital forensics investigations after security incidents: trace the attack’s origin, collect and preserve evidence, and deliver detailed reports.',
            'Defined the department’s procedures, policies, and best practices for incident response, cyber crisis management, malware, and account compromise.',
          ],
        },
        {
          title: 'Leadership & enablement',
          highlights: [
            'Mentor apprentices through hands-on workshops, technical guidance, and support on cybersecurity projects.',
            'Design and run employee security awareness campaigns with quick-reference guides, newsletters, and internal CTFs.',
            'Help shape the company’s cybersecurity service offerings around client needs, market trends, and new technologies.',
          ],
        },
      ],
    },
    education: [
      { title: 'Exchange Year in Engineering', school: 'EPF — Engineering School', location: 'Paris, France', dates: '2022 – 2023' },
      { title: 'Computer Science Engineering Degree', detail: 'Cybersecurity major', school: 'Esprit Engineering School', location: 'Tunisia', dates: '2018 – 2023' },
    ],
    technologyLabels: ['Active Directory', 'Web application testing', 'Recon, exploitation & C2', 'SIEM & EDR', 'Detection & automation', 'Digital forensics', 'Programming languages', 'Web frameworks'],
    technologies,
    languages: ['English — Bilingual', 'French — Bilingual'],
    switchLabel: 'Français',
    switchDescription: 'Lire le CV en français',
    nextLanguage: 'fr',
    announcement: 'CV displayed in English.',
  },
  fr: {
    eyebrow: '04 / Mon parcours en orbite',
    title: 'Mon',
    introduction: 'Mon parcours professionnel, mes certifications, mes compétences techniques et ma formation.',
    role: 'Ingénieur en Cybersécurité — Tests d’intrusion · SOC · DFIR',
    profile: 'Ingénieur en cybersécurité avec plus de 3 ans d’expérience en tests d’intrusion, opérations SOC et investigation numérique. Pilote des audits Active Directory et d’applications web de bout en bout, du cadrage et de la relation client jusqu’au rapport et à la restitution des recommandations, et développe des règles de détection et des automatisations pour les environnements clients supervisés. Certifié Hack The Box CPTS et CWES.',
    expertise: ['Tests d’intrusion Active Directory', 'Sécurité des applications web', 'Ingénierie de détection', 'Réponse à incident et forensic', 'Revue de code sécurisée'],
    location: 'Paris, France',
    sections: { experience: 'Expérience', education: 'Formation', certifications: 'Certifications', technologies: 'Compétences techniques', languages: 'Langues' },
    verify: 'Vérifier',
    verifyLabel: name => `Vérifier la certification ${name} sur Hack The Box`,
    job: {
      role: 'Ingénieur en Cybersécurité',
      company: 'DELETEC',
      location: 'Paris, France',
      dates: 'Janvier 2024 – Présent',
      groups: [
        {
          title: 'Sécurité offensive',
          highlights: [
            'Conduite de tests d’intrusion Active Directory et d’applications web, en autonomie ou en binôme, du cadrage au rapport final.',
            'Gestion de la relation client pendant les missions et animation des réunions de restitution : présentation des vulnérabilités et des plans de remédiation priorisés.',
            'Rédaction de la méthodologie d’audit Active Directory de l’équipe et de son modèle de rapport standard.',
            'Tests d’intrusion d’applications internes et revue de code Python, Django et Flask ; accompagnement des développeurs dans la remédiation.',
          ],
        },
        {
          title: 'SOC et ingénierie de détection',
          highlights: [
            'Supervision des systèmes internes et de trois environnements clients avec des solutions SIEM et EDR (SEKOIA, SentinelOne, Microsoft 365 Defender) ; investigation d’IOC et suivi de KPI pour améliorer la supervision et le reporting.',
            'Création et optimisation de règles de détection Sigma ; mise en place de workflows d’enrichissement et de pipelines de reporting automatisés avec n8n.',
            'Développement d’une interface MCP (Model Context Protocol) pour le tableau de bord de supervision SEKOIA, intégrant les données SOC aux workflows assistés par IA.',
          ],
        },
        {
          title: 'Réponse à incident et forensic',
          highlights: [
            'Conduite d’investigations forensic après incident : analyse de l’origine des attaques, collecte et préservation des preuves, rapports détaillés.',
            'Définition des procédures, politiques et bonnes pratiques du département : réponse à incident, gestion de crise cyber, malwares et compromissions de comptes.',
          ],
        },
        {
          title: 'Encadrement et sensibilisation',
          highlights: [
            'Mentorat d’apprentis : ateliers pratiques, accompagnement technique et suivi de projets cybersécurité.',
            'Conception et animation de campagnes de sensibilisation : fiches réflexes, newsletters et CTF internes.',
            'Contribution à la structuration des offres de services cybersécurité selon les besoins clients, les tendances du marché et les avancées technologiques.',
          ],
        },
      ],
    },
    education: [
      { title: 'Année d’échange en école d’ingénieurs', school: 'EPF — École d’ingénieurs', location: 'Paris, France', dates: '2022 – 2023' },
      { title: 'Diplôme d’ingénieur en informatique', detail: 'Spécialisation cybersécurité', school: 'Esprit — École d’ingénieurs', location: 'Tunisie', dates: '2018 – 2023' },
    ],
    technologyLabels: ['Active Directory', 'Tests d’applications web', 'Reconnaissance, exploitation et C2', 'SIEM et EDR', 'Détection et automatisation', 'Investigation numérique', 'Langages de programmation', 'Frameworks web'],
    technologies,
    languages: ['Anglais — Bilingue', 'Français — Bilingue'],
    switchLabel: 'English',
    switchDescription: 'Read the CV in English',
    nextLanguage: 'en',
    announcement: 'CV affiché en français.',
  },
};
