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
    date: { fr: 'Juil. 2026 – aujourd’hui', en: 'Jul 2026 – present' },
    role: { fr: 'Développeur Fullstack', en: 'Full-Stack Developer' },
    org: 'J&G Consulting, Douala',
    missions: [
      { fr: "Système de gestion du linge pour un groupe hôtelier (2 hôtels et une buanderie centrale), à la demande du personnel de buanderie : 8 rôles, des buandiers à l'administrateur, PIN sur tablettes partagées. Présenté au personnel et à la direction des opérations ; en attente de validation.", en: 'Linen management system for a hotel group (2 hotels and a central laundry), built at the laundry staff’s request: 8 roles from laundry workers to admin, PIN sign-in on shared tablets. Presented to staff and operations management; awaiting management approval.' },
      { fr: "HarvestCash : plateforme de paiement et de gestion d'associations (application des membres et Toolkit du bureau) ; présentée à une association partenaire, en test.", en: 'HarvestCash: payment and association management platform (members’ app and board Toolkit); presented to a partner association, in testing.' },
      { fr: "Site de l'entreprise : 16 pages bilingues avec CMS et assistant IA ; terminé, en attente de son nom de domaine.", en: 'Company website: 16 bilingual pages with CMS and AI assistant; complete, awaiting its domain name.' },
      { fr: 'Seul sur le développement, en équipe sur chaque projet avec le gérant, les utilisateurs et les responsables.', en: 'Sole developer, working on each project with the manager, users and stakeholders.' },
    ],
    tools: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Astro', 'Vercel', 'Render'],
  },
  {
    id: 'saveur',
    date: { fr: 'Déc. 2025 – Juin 2026 (pendant le BTech)', en: 'Dec 2025 – Jun 2026 (alongside BTech)' },
    role: { fr: 'Gérant opérationnel', en: 'Operations Manager' },
    org: "Saveur d'Afrique Beedi, Douala",
    missions: [
      { fr: 'Gestion des ventes et des mouvements de stock (entrées et sorties) sur logiciel de caisse.', en: 'Managed sales and stock movements (in and out) on a point-of-sale system.' },
      { fr: "Conception d'une fiche Excel pour simplifier l'enregistrement des ventes.", en: 'Designed an Excel sheet to simplify sales recording.' },
    ],
    tools: ['POS', 'Excel'],
  },
  {
    id: 'jg-stage',
    date: { fr: 'Juin 2024 – Nov. 2025 (pendant le HND)', en: 'Jun 2024 – Nov 2025 (alongside HND)' },
    role: { fr: 'Stagiaire, puis conception à temps partiel', en: 'Intern, then part-time designer' },
    org: 'J&G Consulting, Douala',
    missions: [
      { fr: "Stage (juin – août 2024) : assistance aux participants lors de séminaires universitaires ; collecte du contenu du site de l'entreprise.", en: 'Internship (Jun – Aug 2024): assisted participants at university seminars; gathered content for the company website.' },
      { fr: "Temps partiel : conception du site de l'entreprise (structure, maquettes) et de l'architecture de logiciels de gestion (besoins, modèles de données) ; conception uniquement, sans développement.", en: 'Part-time: designed the company website (structure, mock-ups) and the architecture of management software (requirements, data models); design work only, no coding.' },
    ],
    tools: [],
    learned: { fr: "Gestion de projet, travail d'équipe, analyse des besoins et intégration en milieu professionnel.", en: 'Project management, teamwork, requirements analysis and adapting to a professional environment.' },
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
      { fr: "Projet de fin d'études : Hypertension Hero (en binôme), soutenu et validé.", en: 'Final project: Hypertension Hero (team of two), defended and approved.' },
      { fr: 'Enseigné en anglais.', en: 'Taught in English.' },
    ],
    subjects: ['API integration', 'Compiler design', 'Rich Internet Applications', 'Networks', 'Software development tools', 'Web security', 'Formal languages', 'Mathematics'],
  },
  {
    id: 'hnd',
    date: { fr: '2025', en: '2025' },
    title: { fr: 'Higher National Diploma (HND), Génie Logiciel', en: 'Higher National Diploma (HND), Software Engineering' },
    school: 'JFN High-Tech University Institute',
    details: [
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
  { title: 'HCIA Datacom (Huawei)', status: { fr: 'En cours', en: 'In progress' }, via: { fr: 'Commutation et routage (couches 2 et 3), automatisation réseau avec Python et iMaster NCE · plateforme Huawei Talent', en: 'Switching and routing (layers 2 and 3), network automation with Python and iMaster NCE · Huawei Talent platform' } },
];

export interface SkillGroup { group: L; items: { n: string | L; used: string[] }[] }

/** Chaque compétence renvoie aux projets (slugs) où elle a servi. */
export const skills: SkillGroup[] = [
  {
    group: { fr: 'Stack principale', en: 'Main stack' },
    items: [
      { n: 'TypeScript', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'JavaScript', used: ['site-jg-consulting'] },
      { n: 'Python', used: ['hypertension-hero'] },
      { n: 'Node.js · Express', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'hypertension-hero'] },
      { n: 'React', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'Astro', used: ['site-jg-consulting'] },
      { n: 'PostgreSQL · Supabase', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: 'HTML · CSS', used: ['site-jg-consulting'] },
    ],
  },
  {
    group: { fr: 'Pratiques', en: 'Engineering practice' },
    items: [
      { n: { fr: 'Modélisation des données', en: 'Data modelling' }, used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie'] },
      { n: { fr: "Contrôle d'accès par rôles (RBAC)", en: 'Role-based access control (RBAC)' }, used: ['harvestcash-toolkit', 'gestion-buanderie'] },
      { n: { fr: 'Architecture applicative : monolithe modulaire', en: 'Application architecture: modular monolith' }, used: ['gestion-buanderie'] },
      { n: { fr: 'Architecture applicative : microservices', en: 'Application architecture: microservices' }, used: ['hypertension-hero'] },
      { n: { fr: 'Programmation orientée objet (POO)', en: 'Object-oriented programming (OOP)' }, used: [] },
      { n: { fr: 'Structures de données et algorithmes', en: 'Data structures and algorithms' }, used: [] },
    ],
  },
  {
    group: { fr: 'Intégrations', en: 'Integrations' },
    items: [
      { n: 'CinetPay (mobile money)', used: ['harvestcash'] },
      { n: { fr: "Didit (vérification d'identité)", en: 'Didit (identity verification)' }, used: ['harvestcash'] },
      { n: 'Gemini API', used: ['harvestcash', 'site-jg-consulting'] },
      { n: 'Decap CMS', used: ['site-jg-consulting'] },
    ],
  },
  {
    group: { fr: 'Outils', en: 'Tools' },
    items: [
      { n: 'Git · GitHub', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'site-jg-consulting', 'hypertension-hero'] },
      { n: 'Vercel · Render', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'site-jg-consulting'] },
      { n: 'VS Code', used: ['harvestcash', 'harvestcash-toolkit', 'gestion-buanderie', 'site-jg-consulting', 'hypertension-hero'] },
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
  { t: { fr: 'Concevoir et livrer', en: 'Design and deliver' }, d: { fr: 'Des données bien modélisées, une API claire, des tests automatisés et un déploiement en ligne.', en: 'Well-modelled data, a clear API, automated tests and an online deployment.' } },
  { t: { fr: 'Présenter et améliorer', en: 'Present and improve' }, d: { fr: "Je présente chaque version aux utilisateurs et je l'améliore selon leurs retours.", en: 'I present each version to its users and improve it from their feedback.' } },
];
