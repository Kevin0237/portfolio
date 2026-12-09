# Portfolio — Kevin Moukam

Site bilingue (FR / EN) construit avec Astro, hébergé sur Vercel.

## Lancer en local
```
npm install
npm run dev
```

## Où modifier le contenu
- `src/data/projects.ts` : les 5 projets et leurs études de cas (FR et EN)
- `src/data/profile.ts` : expériences, formations, certifications, compétences, à propos
- `src/i18n/ui.ts` : les textes de l'interface
- `public/cv/` : les CV téléchargeables

## Pages
- `/fr/` et `/en/` : accueil
- `/projets/` et `/projets/<projet>/` : liste filtrable et études de cas
- `/labo/` : simulateur de tontine
- `/competences/`, `/parcours/`, `/contact/`

## Assistant IA
Fonction serveur `src/pages/api/assistant.ts` (API Gemini). Elle répond uniquement à partir des données du site (`src/lib/knowledge.ts`). Variable d'environnement à définir sur Vercel : `GEMINI_API_KEY`.

## À venir
- Envoi du formulaire de contact (pour l'instant : ouvre la messagerie)
- Captures d'écran des démos
