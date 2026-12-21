// Projets et études de cas — contenu tiré du questionnaire rempli par Kevin (décembre 2026).
// Chaque texte existe en français (fr) et en anglais (en).

export type L = { fr: string; en: string };
export type Cat = 'fintech' | 'metier' | 'site' | 'mobile';

export interface Project {
  slug: string;
  name: string;
  nameEn?: string;
  cat: Cat;
  kind: L;
  summary: L;
  stack: string[];
  demo?: string;
  code?: string;
  /** Lien non public pour l'instant (raison affichée nulle part, sert de rappel). */
  pending?: string;
  /** Site public (pas une démo). */
  site?: string;
  figures: { value: string | L; label: L }[];
  problem?: L;
  audience?: L;
  role?: L;
  features?: L[];
  architecture?: L;
  choices?: { t: L; d: L }[];
  challenge?: L;
  result?: L;
  next?: L;
}

export const catLabels: Record<Cat | 'all', L> = {
  all: { fr: 'Tous', en: 'All' },
  fintech: { fr: 'Fintech', en: 'Fintech' },
  metier: { fr: 'Outil métier', en: 'Business tool' },
  site: { fr: 'Site web', en: 'Website' },
  mobile: { fr: 'Mobile', en: 'Mobile' },
};

export const projects: Project[] = [
  {
    slug: 'harvestcash',
    name: 'HarvestCash',
    cat: 'fintech',
    kind: { fr: 'Fintech · application des membres · réalisé chez J&G Consulting', en: "Fintech · members' app · built at J&G Consulting" },
    summary: {
      fr: "L'application des membres : payer ses cotisations, épargner, demander un prêt et suivre ses associations, en francs CFA ou en euros.",
      en: 'The members’ app: pay contributions, save, request a loan and follow your associations, in CFA francs or euros.',
    },
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Supabase', 'CinetPay', 'Stripe', 'Didit', 'Gemini'],
    demo: 'https://harvest-cash-frontend.vercel.app/demo',
    figures: [
      { value: 'FCFA · EUR', label: { fr: 'deux devises dans le même portefeuille', en: 'two currencies in one wallet' } },
      { value: { fr: 'Démo', en: 'Demo' }, label: { fr: 'en ligne, paiements testés en mode sandbox', en: 'online, payments tested in sandbox mode' } },
      { value: { fr: 'Présentée', en: 'Presented' }, label: { fr: 'à une association partenaire', en: 'to a partner association' } },
    ],
    problem: {
      fr: "Les membres, surtout dans la diaspora, épargnent, cotisent et soutiennent leurs proches à distance. L'argent passe de main en main ou par des transferts, le suivi reste informel et chacun voit mal ce qu'il a payé et ce qu'il doit.",
      en: 'Members, especially in the diaspora, save, contribute and support relatives from afar. Money changes hands or goes through transfers, tracking stays informal, and nobody clearly sees what they have paid or still owe.',
    },
    audience: {
      fr: 'Les membres de la diaspora et ceux restés au Cameroun, ainsi que les gestionnaires et administrateurs de la plateforme.',
      en: 'Members in the diaspora and in Cameroon, plus the platform’s managers and administrators.',
    },
    role: {
      fr: "J'ai assuré l'ensemble du développement : conception, spécifications, serveur, interface, base de données, intégrations, tests et déploiement. Je travaillais avec le promoteur du projet, dont je transformais les besoins en fonctionnalités, avec une association et son bureau, qui ont aidé à structurer le produit selon leurs réalités, et avec des experts qui évaluaient mon travail.",
      en: 'I handled the whole development: design, specifications, server, interface, database, integrations, testing and deployment. I worked with the project sponsor, turning needs into features, with an association and its board, who helped shape the product around their reality, and with experts who reviewed my work.',
    },
    features: [
      { fr: 'Portefeuille en francs CFA et en euros, avec recharge et retrait', en: 'Wallet in CFA francs and euros, with top-up and withdrawal' },
      { fr: 'Épargne selon un calendrier, avec des rappels', en: 'Scheduled savings with reminders' },
      { fr: 'Demande et remboursement de petits prêts', en: 'Request and repay small loans' },
      { fr: "Voir ses associations, payer ce qu'on doit, recevoir une aide ou un prêt", en: 'See your associations, pay what you owe, receive support or a loan' },
      { fr: 'Historique, reçus et notifications', en: 'History, receipts and notifications' },
      { fr: "Vérification d'identité et assistant en français ou en anglais", en: 'Identity verification and an assistant in French or English' },
    ],
    architecture: {
      fr: "L'interface React (sur Vercel) parle à une API Express (sur Render), qui lit et écrit dans PostgreSQL via Supabase. Seule l'API contacte les services externes : CinetPay (mobile money), Stripe (euros), Didit (identité), Orange (SMS) et Gemini (assistant).",
      en: 'The React interface (on Vercel) talks to an Express API (on Render), which reads and writes PostgreSQL through Supabase. Only the API contacts external services: CinetPay (mobile money), Stripe (euros), Didit (identity), Orange (SMS) and Gemini (assistant).',
    },
    choices: [
      { t: { fr: 'Supabase', en: 'Supabase' }, d: { fr: "PostgreSQL et la connexion des utilisateurs dans un seul service, avec les garanties nécessaires pour manipuler de l'argent.", en: 'PostgreSQL and user sign-in in one service, with the guarantees needed to handle money.' } },
      { t: { fr: 'TypeScript partout', en: 'TypeScript everywhere' }, d: { fr: "Le serveur et l'interface partagent les mêmes définitions de données.", en: 'Server and interface share the same data definitions.' } },
      { t: { fr: 'Pas de Redis', en: 'No Redis' }, d: { fr: "À cette taille, PostgreSQL suffit, y compris pour empêcher qu'une tâche planifiée s'exécute deux fois.", en: 'At this size PostgreSQL is enough, including to stop a scheduled job from running twice.' } },
    ],
    challenge: {
      fr: "Ne jamais perdre d'argent ni payer deux fois. Chaque paiement est réservé avant d'être exécuté, le portefeuille n'a qu'une seule porte d'écriture, et je revérifie auprès du prestataire au lieu de croire la notification reçue. J'ai aussi découvert que le verrou de mes tâches planifiées ne bloquait rien, et je l'ai refait dans la base de données.",
      en: 'Never lose money or pay twice. Every payment is reserved before it runs, the wallet has a single write path, and I re-check with the provider instead of trusting the incoming notification. I also found that my scheduled-job lock blocked nothing, and rebuilt it in the database.',
    },
    result: {
      fr: 'Démo en ligne, parcours de paiement testés en mode sandbox et présentés à une association partenaire. Développement commencé fin juillet 2026, avec des tests automatisés côté serveur et côté interface.',
      en: 'Live demo online, payment flows tested in sandbox mode and presented to a partner association. Development started in late July 2026, with automated server and interface tests.',
    },
    next: {
      fr: 'Passer en production (hébergement payant, accès réel à CinetPay) et tester avec de vrais utilisateurs. Avec le recul, je séparerais dès le début la base de test de la base en ligne.',
      en: 'Move to production (paid hosting, live CinetPay access) and test with real users. In hindsight, I would separate the test and live databases from day one.',
    },
  },
  {
    slug: 'harvestcash-toolkit',
    name: 'HarvestCash Toolkit',
    cat: 'fintech',
    kind: { fr: "Fintech · espace de bureau des associations · réalisé chez J&G Consulting", en: 'Fintech · association back-office · built at J&G Consulting' },
    summary: {
      fr: "L'espace de bureau de l'association : le bureau gère membres, caisse, cotisations, tontines, prêts et procès-verbaux, de façon autonome.",
      en: 'The association’s office: the board runs members, cash book, contributions, tontines, loans and minutes on its own.',
    },
    stack: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Supabase', 'PWA'],
    demo: 'https://web-six-pi-hfpnc3zb7u.vercel.app/demo',
    figures: [
      { value: '0', label: { fr: 'sortie d’argent possible par une seule personne', en: 'ways for one person alone to take money out' } },
      { value: { fr: 'Démo', en: 'Demo' }, label: { fr: 'en ligne, présenté à une association partenaire', en: 'online, presented to a partner association' } },
    ],
    problem: {
      fr: "Les associations travaillent avec des cahiers, des tableurs et des groupes de discussion. Le problème est rarement le calcul, c'est la confiance : une seule personne tient la caisse et le cahier, ou un écrit est corrigé discrètement. J'ai précisé ces constats avec une association et son bureau.",
      en: 'Associations run on notebooks, spreadsheets and chat groups. The problem is rarely the arithmetic, it is trust: one person holds both the cash and the book, or an entry gets quietly corrected. I refined these findings with an association and its board.',
    },
    audience: {
      fr: "Les bureaux d'associations (président, trésorier, secrétaire, commissaires aux comptes) : tontines, caisses de solidarité, unions familiales ou villageoises.",
      en: 'Association boards (president, treasurer, secretary, auditors): tontines, solidarity funds, family and community unions.',
    },
    role: {
      fr: "J'ai assuré l'ensemble du développement, de la spécification à la mise en ligne. Le promoteur portait les besoins ; une association et son bureau ont aidé à formaliser les règles telles qu'elles se vivent (qui fait quoi, qui valide, comment l'argent circule) ; des experts évaluaient le travail.",
      en: 'I handled the whole development, from specification to release. The sponsor carried the needs; an association and its board helped formalise the rules as they really work (who does what, who approves, how money flows); experts reviewed the work.',
    },
    features: [
      { fr: 'Membres, réunions et procès-verbaux', en: 'Members, meetings and minutes' },
      { fr: 'Livre de caisse avec reçus', en: 'Cash book with receipts' },
      { fr: 'Cotisations, tontines, dépenses, aides, prêts et amendes', en: 'Contributions, tontines, expenses, support, loans and fines' },
      { fr: 'Rapports et journal des actions', en: 'Reports and action log' },
      { fr: 'Une courte liste de saisies fonctionne sans connexion', en: 'A short list of entries works offline' },
    ],
    architecture: {
      fr: "Un produit séparé, avec son site, son serveur et son espace dans la base de données. Il ne rejoint HarvestCash que par un seul point : le serveur de l'application l'appelle avec des requêtes signées. Le navigateur du membre ne lui parle jamais.",
      en: 'A separate product with its own site, server and database space. It connects to HarvestCash at a single point: the app’s server calls it with signed requests. The member’s browser never talks to it.',
    },
    choices: [
      { t: { fr: 'Règles dans la base de données', en: 'Rules in the database' }, d: { fr: 'Les validations à deux ou trois personnes tiennent même si le code serveur se trompe.', en: 'Two- or three-person approvals hold even if the server code is wrong.' } },
      { t: { fr: 'Écritures non modifiables', en: 'Append-only entries' }, d: { fr: 'Une erreur se corrige par une nouvelle écriture, et les deux restent visibles.', en: 'A mistake is fixed with a new entry, and both stay visible.' } },
      { t: { fr: 'Cloisonnement', en: 'Isolation' }, d: { fr: 'Chaque association ne voit que ses propres données.', en: 'Each association only sees its own data.' } },
      { t: { fr: 'Application installable', en: 'Installable app' }, d: { fr: 'Pour les réunions où le réseau est mauvais.', en: 'For meetings with poor network.' } },
    ],
    challenge: {
      fr: "Faire en sorte que personne ne puisse sortir de l'argent seul ni effacer une trace. Les droits appartiennent aux sièges du bureau et non aux personnes, et la base refuse ce que les règles interdisent. Hors connexion, chaque saisie envoyée plus tard n'est enregistrée qu'une fois.",
      en: 'Make sure nobody can take money out alone or erase a trace. Rights belong to board seats, not people, and the database refuses what the rules forbid. Offline, each entry sent later is recorded only once.',
    },
    result: {
      fr: "Démo en ligne, présentée à une association partenaire, avec des tests automatisés côté serveur et côté interface.",
      en: 'Live demo online, presented to a partner association, with automated server and interface tests.',
    },
    next: {
      fr: 'Un essai en conditions réelles sur le terrain, une seconde étape de connexion pour les responsables et une base de données séparée de celle de l’application.',
      en: 'A real-world field trial, two-step sign-in for officers, and a database separate from the app’s.',
    },
  },
  {
    slug: 'gestion-buanderie',
    name: 'Gestion de buanderie',
    nameEn: 'Laundry management',
    cat: 'metier',
    kind: { fr: 'Outil métier · hôtellerie · réalisé chez J&G Consulting', en: 'Business tool · hospitality · built at J&G Consulting' },
    summary: {
      fr: "Le suivi du linge d'un groupe hôtelier (deux hôtels et une buanderie centrale), demandé par le personnel de la buanderie, sur tablettes partagées avec un code PIN par personne.",
      en: 'Linen tracking for a hotel group (two hotels and a central laundry), requested by the laundry staff, on shared tablets with a personal PIN.',
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Vercel', 'Render'],
    pending: "L'adresse de la démo contient le nom du client : à renommer avant de la publier.",
    figures: [
      { value: '8', label: { fr: 'rôles, des buandiers à l’administrateur', en: 'roles, from laundry workers to admin' } },
      { value: '3', label: { fr: 'sites : deux hôtels et une buanderie centrale', en: 'sites: two hotels and a central laundry' } },
      { value: 'PIN', label: { fr: 'connexion sur tablettes partagées', en: 'sign-in on shared tablets' } },
    ],
    problem: {
      fr: "Le groupe suivait son linge sur des bordereaux papier, des fichiers Excel et un groupe WhatsApp. Personne ne connaissait le stock réel de chaque hôtel. Quand du linge manquait au retour, l'écart était corrigé « à la main » sans trace. Les pertes, les produits lessiviels et le travail des équipes n'étaient ni mesurés ni contrôlés.",
      en: 'The group tracked linen with paper slips, Excel files and a WhatsApp group. Nobody knew each hotel’s real stock. When linen went missing, the gap was fixed “by hand” with no trace. Losses, detergents and team work were neither measured nor controlled.',
    },
    audience: {
      fr: "Huit rôles sur trois sites : lingères et gouvernantes dans les hôtels ; buandiers (équipes du matin et du soir), couturière, chauffeur, comptable matières et responsable à la buanderie ; un administrateur.",
      en: 'Eight roles across three sites: linen keepers and housekeepers in the hotels; laundry workers (morning and evening shifts), seamstress, driver, stock accountant and manager at the laundry; an administrator.',
    },
    role: {
      fr: "Porteur du projet de bout en bout, à la demande du personnel de la buanderie. J'ai analysé le fonctionnement existant et rédigé le cahier des charges (règles métier, rôles, écrans). J'ai développé l'application étape par étape : plan validé, puis code, puis tests. J'ai testé chaque livraison, mis l'application en ligne, l'ai présentée au personnel et à la direction, puis l'ai fait évoluer selon leurs retours.",
      en: 'I owned the project end to end, at the laundry staff’s request. I analysed the existing process and wrote the specification (business rules, roles, screens). I built the app step by step: approved plan, then code, then tests. I tested every release, deployed the app, presented it to staff and management, and evolved it from their feedback.',
    },
    features: [
      { fr: 'Bordereaux numériques signés par PIN pour chaque mouvement de linge', en: 'PIN-signed digital slips for every linen movement' },
      { fr: "Stock en temps réel calculé à partir d'un historique non modifiable", en: 'Real-time stock computed from an unalterable history' },
      { fr: 'Non-conformités ouvertes automatiquement à chaque écart ; pertes validées par la direction', en: 'Non-conformities opened automatically on every gap; losses approved by management' },
      { fr: 'Inventaires, réparations, linge des clients avec tarifs, tenues du personnel', en: 'Inventories, repairs, guest laundry with pricing, staff uniforms' },
      { fr: 'Produits lessiviels : seuils d’alerte, bons de commande, livraisons', en: 'Detergents: alert thresholds, purchase orders, deliveries' },
      { fr: 'Production : journal des machines, planning, pointage, rapport de fin de poste', en: 'Production: machine log, rota, clock-in, end-of-shift report' },
      { fr: 'Tableau de bord, rapports, notifications, journal des actions, import Excel', en: 'Dashboard, reports, notifications, action log, Excel import' },
    ],
    architecture: {
      fr: "Un monolithe modulaire découpé en modules métier. Interface React sur Vercel, API Node/Express sur Render, données sur Supabase (PostgreSQL, authentification, stockage des photos). Couches strictes (contrôleur, service, accès aux données), modules qui communiquent par événements, navigateur qui ne parle qu'à l'API.",
      en: 'A modular monolith split into business modules. React interface on Vercel, Node/Express API on Render, data on Supabase (PostgreSQL, auth, photo storage). Strict layers (controller, service, data access), modules talking through events, browser talking only to the API.',
    },
    choices: [
      { t: { fr: 'Stock en registre immuable', en: 'Immutable stock ledger' }, d: { fr: 'On ne modifie jamais un chiffre : on ajoute un mouvement correctif. Tout reste traçable, comme en comptabilité.', en: 'A number is never edited: a corrective movement is added. Everything stays traceable, as in accounting.' } },
      { t: { fr: 'Monolithe modulaire', en: 'Modular monolith' }, d: { fr: 'Plus simple à faire tourner pour une petite structure ; chaque module peut être séparé plus tard.', en: 'Simpler to run for a small organisation; each module can be split out later.' } },
      { t: { fr: 'Schémas de validation partagés', en: 'Shared validation schemas' }, d: { fr: "Une seule définition des données pour l'interface et l'API : moins d'erreurs.", en: 'One data definition for interface and API: fewer errors.' } },
      { t: { fr: 'Tablettes partagées + PIN', en: 'Shared tablets + PIN' }, d: { fr: 'Chaque action reste attribuée à une personne, sans un compte par appareil.', en: 'Every action stays attributed to a person, without one account per device.' } },
    ],
    challenge: {
      fr: "Traduire la réalité du terrain en règles précises. Après chaque présentation, le personnel corrigeait le modèle : qui signe quoi, qui voit quoi, comment se passe un changement d'équipe. J'ai réorganisé les rôles et les droits en cours de route sans casser l'existant, chaque changement passant par un plan écrit, des tests automatisés et une base de test.",
      en: 'Turning field reality into precise rules. After each presentation, staff corrected the model: who signs what, who sees what, how a shift change works. I reorganised roles and rights along the way without breaking anything, every change going through a written plan, automated tests and a test database.',
    },
    result: {
      fr: "Application complète, en phase de test, présentée au personnel et à la direction des opérations. En attente de validation par l'administration : pas encore utilisée au quotidien, donc pas de chiffres réels de temps gagné. Elle empêche par conception : un écart de linge corrigé en silence, du linge mélangé entre hôtels, un document modifié après signature, une perte non validée.",
      en: 'A complete app in test phase, presented to staff and operations management. Awaiting management approval: not yet in daily use, so no real time-saving figures. By design it prevents: a silently corrected linen gap, linen mixed between hotels, a document edited after signing, an unapproved loss.',
    },
    next: {
      fr: 'Production sur un serveur interne du groupe, puis mesure des gains réels (pertes de linge, coût par kilo lavé). Plus tard : scanner QR/RFID et mode hors ligne.',
      en: 'Production on the group’s internal server, then measuring real gains (linen losses, cost per kilo washed). Later: QR/RFID scanning and offline mode.',
    },
  },
  {
    slug: 'site-jg-consulting',
    name: 'Site J&G Consulting Group',
    nameEn: 'J&G Consulting Group website',
    cat: 'site',
    kind: { fr: "Site web · bilingue · J&G Consulting", en: 'Website · bilingual · J&G Consulting' },
    summary: {
      fr: "Le site de l'entreprise : 16 pages en français et en anglais, un CMS pour le community manager et un assistant IA.",
      en: 'The company website: 16 pages in French and English, a CMS for the community manager and an AI assistant.',
    },
    stack: ['Astro', 'JavaScript', 'Decap CMS', 'Gemini', 'Vercel'],
    site: 'https://jg-website-kevin-m1.vercel.app/fr/',
    figures: [
      { value: '16', label: { fr: 'pages', en: 'pages' } },
      { value: '2', label: { fr: 'langues', en: 'languages' } },
      { value: '5', label: { fr: 'univers', en: 'sections' } },
    ],
    problem: {
      fr: "L'entreprise n'avait aucune vitrine en ligne à sa hauteur. Ses offres n'existaient que dans un PowerPoint et un document Word, et ses projets d'innovation n'avaient pas de place claire.",
      en: 'The company had no online presence matching its level. Its offers only existed in a PowerPoint and a Word document, and its innovation projects had no clear home.',
    },
    audience: {
      fr: "La direction, qui avait besoin d'un outil crédible pour présenter l'entreprise, et ses cibles : entreprises, institutions, partenaires, investisseurs et associations.",
      en: 'Management, who needed a credible tool to present the company, and its audiences: companies, institutions, partners, investors and associations.',
    },
    role: {
      fr: "Développeur du site de bout en bout. Contenu collecté pendant mon stage (2024), structure et maquettes conçues à temps partiel pendant mon HND, puis rédaction FR/EN, développement et mise en ligne en 2026, chaque étape validée par la direction.",
      en: 'Sole developer, end to end. Content gathered during my internship (2024), structure and mock-ups designed part-time during my HND, then FR/EN copywriting, development and release in 2026, each step approved by management.',
    },
    features: [
      { fr: 'Pages Expertise, Innovation Lab, Réalisations, À propos et équipe, Newsroom avec blog, Contact', en: 'Expertise, Innovation Lab, Case studies, About and team, Newsroom with blog, Contact' },
      { fr: 'Assistant IA, espace réseaux sociaux, éditeur d’articles pour le community manager', en: 'AI assistant, social media area, article editor for the community manager' },
      { fr: 'Statistiques de visite, SEO et accessibilité', en: 'Visit analytics, SEO and accessibility' },
    ],
    architecture: {
      fr: "16 pages organisées en 5 univers. Les pages produits gardent leur propre identité visuelle dans l'en-tête et le pied de page de l'entreprise. Les articles sont stockés comme fichiers dans le dépôt GitHub ; le site est hébergé sur Vercel.",
      en: '16 pages in 5 sections. Product pages keep their own visual identity within the company header and footer. Articles are stored as files in the GitHub repository; the site is hosted on Vercel.',
    },
    choices: [
      { t: { fr: 'Astro', en: 'Astro' }, d: { fr: 'Des pages déjà construites, très rapides même en connexion mobile lente, bonnes pour le référencement, avec deux langues faciles à gérer.', en: 'Pre-built pages, fast even on slow mobile connections, good for SEO, with two languages easy to manage.' } },
      { t: { fr: 'Decap CMS', en: 'Decap CMS' }, d: { fr: 'Le community manager publie depuis /admin avec son compte, sans base de données à payer ni à maintenir.', en: 'The community manager publishes from /admin with their own account, with no database to pay for or maintain.' } },
      { t: { fr: 'Gemini', en: 'Gemini' }, d: { fr: "Pour l'assistant IA, parce qu'il coûte peu.", en: 'For the AI assistant, because it is low-cost.' } },
    ],
    challenge: {
      fr: "Traduire la vision de la direction en une identité claire : séparer l'entreprise établie de son laboratoire d'innovation, et obtenir un design moderne sans tomber dans le générique.",
      en: 'Turning management’s vision into a clear identity: separating the established company from its innovation lab, and getting a modern design without looking generic.',
    },
    result: {
      fr: 'Un site complet de 16 pages en FR/EN, validé sur maquette par la direction, développé et vérifié avant lancement, avec statistiques et assistant IA actifs. Terminé et en ligne, en attente de son propre nom de domaine.',
      en: 'A complete 16-page FR/EN site, approved on mock-ups by management, built and checked before launch, with analytics and AI assistant running. Complete and online, awaiting its own domain name.',
    },
    next: {
      fr: 'Mise en ligne sur le nom de domaine de l’entreprise, vraies études de cas et photos, lancement des réseaux sociaux et du blog.',
      en: 'Launch on the company domain, real case studies and photos, social media and blog launch.',
    },
  },
  {
    slug: 'hypertension-hero',
    name: 'Hypertension Hero',
    cat: 'mobile',
    kind: { fr: 'Santé · mobile · projet de fin de BTech en binôme, soutenu et validé', en: 'Health · mobile · BTech final project, team of 2, defended and approved' },
    summary: {
      fr: "Une application mobile gamifiée pour mieux suivre une hypertension : mesures régulières, prise du traitement et motivation dans la durée.",
      en: 'A gamified mobile app for managing hypertension: regular readings, medication adherence and long-term motivation.',
    },
    stack: ['Python', 'Flask', 'Scikit-learn', 'Node.js', 'Express', 'MQTT', 'PostgreSQL', 'React Native'],
    code: 'https://github.com/Kevin0237/hypertension-hero',
    figures: [
      { value: '4', label: { fr: 'microservices', en: 'microservices' } },
      { value: '2 + 1', label: { fr: 'services réalisés par moi (ML, IoT) + la passerelle', en: 'services built by me (ML, IoT) + the gateway' } },
      { value: '2', label: { fr: 'développeurs', en: 'developers' } },
    ],
    problem: {
      fr: "L'hypertension se soigne dans la durée, mais beaucoup de patients oublient leurs mesures ou leur traitement. Le projet utilise le jeu et l'IA pour entretenir la motivation.",
      en: 'Hypertension is treated over the long term, but many patients skip readings or medication. The project uses game mechanics and AI to keep them engaged.',
    },
    role: {
      fr: "Projet de fin d'études de mon BTech, à deux. J'ai développé le service de Machine Learning (modèles, entraînement, API Flask, tests unitaires), le service IoT et données de santé (mesures, appairage des tensiomètres, MQTT, appels au service ML) et la passerelle API qui relie les services. Ma binôme a réalisé les services d'identité et de gamification.",
      en: 'Final project of my BTech, as a team of two. I built the Machine Learning service (models, training, Flask API, unit tests), the IoT and health-data service (readings, monitor pairing, MQTT, calls to the ML service) and the API gateway connecting the services. My teammate built the identity and gamification services.',
    },
    features: [
      { fr: 'Gamification : points, niveaux, séries, badges, quêtes hebdomadaires, classement', en: 'Gamification: points, levels, streaks, badges, weekly quests, leaderboard' },
      { fr: 'Machine learning : catégorisation de la tension selon les recommandations AHA, détection d’anomalies, estimation du risque', en: 'Machine learning: blood-pressure categorisation per AHA guidelines, anomaly detection, risk estimation' },
      { fr: 'Saisie des mesures hors connexion et appairage Bluetooth d’un tensiomètre', en: 'Offline reading entry and Bluetooth blood-pressure monitor pairing' },
      { fr: 'Back-office pour gérer les utilisateurs et réentraîner les modèles', en: 'Admin dashboard for users and model retraining' },
    ],
    architecture: {
      fr: "Quatre microservices indépendants (identité, données de santé, machine learning, gamification) derrière une passerelle, qui communiquent par API REST et par événements. Application mobile React Native (Expo) et back-office React.",
      en: 'Four independent microservices (identity, health data, machine learning, gamification) behind a gateway, communicating through REST APIs and events. React Native (Expo) mobile app and React admin dashboard.',
    },
    result: {
      fr: 'Projet soutenu et validé. Les quatre services et la passerelle fonctionnent ensemble en local, avec le back-office connecté (juin 2026). Modèles entraînés sur des données synthétiques. Code public sur GitHub, avec la répartition du travail.',
      en: 'Project defended and approved. All four services and the gateway run together locally, with the admin dashboard connected (June 2026). Models trained on synthetic data. Public code on GitHub, with the split of work.',
    },
  },
];

export const nameOf = (p: Project, lang: 'fr' | 'en') => (lang === 'en' && p.nameEn) || p.name;

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
