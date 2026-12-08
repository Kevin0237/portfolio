// Parcours, compétences et présentation — tirés du questionnaire et des CV de décembre 2026.
import type { L } from './projects';

export interface Experience {
  id: string;
  date: L;
  role: L;
  org: string;
  missions: L[];
  tools: string[];
  learned?: L;
}

export const experiences: Experience[] = [
  {
    id: 'jg-dev',
    date: { fr: '2026', en: '2026' },
    role: { fr: 'Développeur Fullstack', en: 'Full-Stack Developer' },
    org: 'J&G Consulting, Douala',
    missions: [
      { fr: "Réalisation de l'écosystème HarvestCash : l'application de paiement des membres et le Toolkit de gestion des associations (plus de 1 350 tests serveur).", en: 'Built the HarvestCash ecosystem: the members’ payment app and the associations’ management Toolkit (1,350+ server tests).' },
      { fr: 'Système de gestion du linge pour un client hôtelier : 35 livraisons, 110 règles métier, 128 scénarios testés.', en: 'Linen management system for a hotel client: 35 releases, 110 business rules, 128 tested scenarios.' },
      { fr: "Site bilingue de 16 pages de l'entreprise, avec CMS et assistant IA.", en: 'The company’s 16-page bilingual website, with CMS and AI assistant.' },
      { fr: 'Seul sur le développement, en équipe sur le projet avec le gérant, les clients et les responsables.', en: 'Sole developer, working as a team on each project with the manager, clients and stakeholders.' },
    ],
    tools: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Astro', 'Gemini', 'Vercel', 'Render'],
  },
  {
    id: 'saveur',
    date: { fr: 'Déc. 2025 – Juin 2026', en: 'Dec 2025 – Jun 2026' },
    role: { fr: 'Gérant opérationnel', en: 'Operations Manager' },
    org: "Saveur d'Afrique Beedi, Douala",
    missions: [
      { fr: 'Gestion des ventes et des mouvements de stock (entrées et sorties) sur logiciel de caisse.', en: 'Managed sales and stock movements (in and out) on a point-of-sale system.' },
      { fr: "Conception d'une fiche Excel pour simplifier l'enregistrement des ventes.", en: 'Designed an Excel sheet to simplify sales recording.' },
      { fr: 'Équipe de deux personnes en moyenne selon les jours.', en: 'Team of about two people depending on the day.' },
    ],
    tools: ['POS', 'Excel'],
  },
  {
    id: 'jg-stage',
    date: { fr: 'Juil. – Août 2024', en: 'Jul – Aug 2024' },
    role: { fr: 'Stagiaire', en: 'Intern' },
    org: 'J&G Consulting, Douala',
    missions: [
      { fr: 'Assistance aux participants lors de séminaires universitaires.', en: 'Assisted participants at university seminars.' },
      { fr: "Début de la conception du site de l'entreprise : collecte d'informations, structure et maquettes.", en: 'Started the company website: information gathering, structure and mock-ups.' },
    ],
    tools: [],
    learned: { fr: "Gestion de projet, travail d'équipe et intégration en milieu professionnel.", en: 'Project management, teamwork and adapting to a professional environment.' },
  },
];

export interface Education {
  id: string;
  date: L;
  title: L;
  school: string;
  details: L[];
  subjects?: string[];
}

export const education: Education[] = [
  {
    id: 'master',
    date: { fr: 'Nov. 2026 – aujourd’hui', en: 'Nov 2026 – present' },
    title: { fr: 'Master 1, Science des Données et Intelligence Artificielle (MPSDIA)', en: 'Master 1, Data Science and Artificial Intelligence (MPSDIA)' },
    school: 'ENSPD, Université de Douala',
    details: [
      { fr: 'Cours du soir : disponible en journée, du lundi au vendredi.', en: 'Evening classes: available during the day, Monday to Friday.' },
      { fr: 'Enseigné en français.', en: 'Taught in French.' },
    ],
  },
  {
    id: 'btech',
    date: { fr: '2026', en: '2026' },
    title: { fr: 'Bachelor of Technology (BTech), Informatique – Développement Fullstack', en: 'Bachelor of Technology (BTech), Computer Science – Full-Stack Development' },
    school: 'IUC Logbessou, Douala',
    details: [
      { fr: 'GPA 3,49 / 4.', en: 'GPA 3.49 / 4.' },
      { fr: "Projet de fin d'études : Hypertension Hero (en binôme).", en: 'Final project: Hypertension Hero (team of two).' },
      { fr: 'Enseigné en anglais.', en: 'Taught in English.' },
    ],
    subjects: ['API integration', 'Compiler design', 'Rich Internet Applications', 'Networks', 'Software development tools', 'Web security', 'Formal languages', 'Mathematics'],
  },
  {
    id: 'hnd',
    date: { fr: '2025', en: '2025' },
    title: { fr: 'Higher National Diploma (HND), Génie Logiciel', en: 'Higher National Diploma (HND), Software Engineering' },
    school: 'JFN High-Tech University',
    details: [
      { fr: "Projet de fin d'études : Sezame, prototype de plateforme d'insertion professionnelle pour jeunes diplômés.", en: 'Final project: Sezame, a prototype career platform for new graduates.' },
      { fr: 'Enseigné en anglais.', en: 'Taught in English.' },
    ],
    subjects: ['Information systems', 'OOP', 'Database management', 'Computer technology', 'Mobile development', 'Mathematics'],
  },
  {
    id: 'gce',
    date: { fr: '2023', en: '2023' },
    title: { fr: 'General Certificate of Education (GCE), A & O Level, série scientifique', en: 'General Certificate of Education (GCE), A & O Level, Science' },
    school: 'British Isles International College, Douala',
    details: [],
    subjects: ['Maths', 'Physics', 'ICT', 'Biology', 'Chemistry'],
  },
];

export const certifications: { title: string; status: L; via: L }[] = [
  { title: 'HCIA Datacom (Huawei)', status: { fr: 'En cours', en: 'In progress' }, via: { fr: 'Cours en ligne, plateforme Huawei Talent', en: 'Online course, Huawei Talent platform' } },
];

export interface SkillGroup { group: L; items: { n: string | L; used: string[] }[] }

/** Chaque compétence renvoie aux projets (slugs) où elle a servi. */
export const skills: SkillGroup[] = [
  {
    group: { fr: 'Backend et API', en: 'Backend and APIs' },
    items: [
      { n: 'TypeScript', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'Node.js · Express', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'hypertension-hero'] },
      { n: 'API REST', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'hypertension-hero'] },
      { n: { fr: 'Architecture en couches, monolithe modulaire', en: 'Layered architecture, modular monolith' }, used: ['gestion-buanderie'] },
      { n: 'Microservices', used: ['hypertension-hero'] },
      { n: 'Python · Flask', used: ['hypertension-hero'] },
    ],
  },
  {
    group: { fr: 'Frontend et mobile', en: 'Frontend and mobile' },
    items: [
      { n: 'React', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'Astro', used: ['site-jg-consulting'] },
      { n: { fr: 'Application installable hors ligne (PWA)', en: 'Installable offline app (PWA)' }, used: ['harvestcash-toolkit'] },
      { n: 'React Native (Expo)', used: ['hypertension-hero'] },
      { n: 'HTML · CSS · JavaScript', used: ['site-jg-consulting'] },
    ],
  },
  {
    group: { fr: 'Données', en: 'Data' },
    items: [
      { n: 'PostgreSQL', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'hypertension-hero'] },
      { n: 'Supabase', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: { fr: "Règles d'accès dans la base", en: 'Database-level access rules' }, used: ['harvestcash-toolkit'] },
      { n: 'MySQL · SQL Server', used: [] },
    ],
  },
  {
    group: { fr: 'IA et intégrations', en: 'AI and integrations' },
    items: [
      { n: 'Gemini API', used: ['harvestcash', 'site-jg-consulting'] },
      { n: 'Scikit-learn', used: ['hypertension-hero'] },
      { n: { fr: 'CinetPay · Stripe · Didit · SMS Orange', en: 'CinetPay · Stripe · Didit · Orange SMS' }, used: ['harvestcash'] },
      { n: 'Decap CMS', used: ['site-jg-consulting'] },
    ],
  },
  {
    group: { fr: 'Qualité et outils', en: 'Quality and tools' },
    items: [
      { n: { fr: 'Tests automatisés', en: 'Automated testing' }, used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'Git · GitHub', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'site-jg-consulting', 'hypertension-hero'] },
      { n: 'Vercel · Render', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'site-jg-consulting'] },
      { n: { fr: 'Claude Code (agent de codage IA)', en: 'Claude Code (AI coding agent)' }, used: ['gestion-buanderie'] },
    ],
  },
];

export const about: L = {
  fr: "J'observe mon entourage, je collecte des données, je les traite et j'en tire les vrais problèmes. Puis je propose des solutions informatiques, et écologiques quand c'est possible, et je les automatise.",
  en: 'I observe the people around me, collect data, process it and find the real problems. Then I propose software solutions, green ones whenever possible, and automate them.',
};

export const principles: { t: L; d: L }[] = [
  { t: { fr: 'Observer et collecter', en: 'Observe and collect' }, d: { fr: 'Je pars du terrain : je regarde comment les gens travaillent vraiment et je rassemble les données.', en: 'I start in the field: I look at how people really work and gather the data.' } },
  { t: { fr: 'Comprendre le vrai problème', en: 'Find the real problem' }, d: { fr: "J'analyse ces données et je rédige un cahier des charges validé avec les utilisateurs.", en: 'I analyse that data and write a specification approved with the users.' } },
  { t: { fr: 'Concevoir et livrer', en: 'Design and deliver' }, d: { fr: 'Des données solides, une API claire, des tests automatisés et une mise en ligne réelle.', en: 'Solid data, a clear API, automated tests and a real release.' } },
  { t: { fr: "Automatiser, avec l'IA quand elle sert", en: 'Automate, with AI when it helps' }, d: { fr: "Je pilote des agents de codage IA : spécifications écrites, plans validés, chaque livraison relue et testée.", en: 'I direct AI coding agents: written specifications, approved plans, every delivery reviewed and tested.' } },
];
