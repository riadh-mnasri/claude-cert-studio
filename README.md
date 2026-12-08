# Claude Cert Studio

![FR / EN](https://img.shields.io/badge/langues-FR%20%2F%20EN-304b3a)
![Web](https://img.shields.io/badge/web-HTML%20%2F%20CSS%20%2F%20JS-304b3a)

Préparez les certifications Claude Associate, Developer et Architect avec des cas concrets, des examens blancs en anglais et des ateliers à réaliser dans votre environnement de test.

Prepare for Claude Associate, Developer, and Architect certifications with realistic scenarios, timed English mock exams, and labs for your own test environment.

[Ouvrir le site / Open the site](https://certclaude.vercel.app) · [Français](#français) · [English](#english)

## Français

### Parcours

| Certification | Code | Compétences travaillées |
| --- | --- | --- |
| Associate – Foundations | CCAO-F | Prompts, vérification des sorties, choix des capacités et du modèle, workflows, Projects, usage responsable |
| Developer – Foundations | CCDV-F | API Messages, intégration, Claude Code, agents et MCP |
| Architect – Foundations | CCAR-F | Orchestration, outils, sorties structurées et fiabilité |
| Developer – Professional | CCDV-P | Exploitation, observabilité, qualité, incidents et équipes d’agents |
| Architect – Professional | CCAR-P | Architecture d’entreprise, intégration, gouvernance et déploiement |

Le programme renvoie aux guides officiels. Pour Associate Foundations, Developer Foundations et Architect Professional, les pondérations affichées suivent les guides applicables à partir du 7 décembre 2026 (guide Associate v1.1 : 70 questions dont 60 notées, 120 minutes, score de 720 sur 1 000). Les guides précédents sont accessibles depuis le programme.

### Réviser avec Studio

1. Ouvrez votre parcours, puis lisez les fiches et les cas des 150 objectifs de révision, puis consultez la documentation.
2. Travaillez les **702 questions et variantes** de la banque de révision. Les séries filtrent les questions par parcours et domaine et affichent le corrigé après validation.
3. Réalisez les **13 ateliers**, dont 4 dossiers Professional avec données et solutions de référence et utilisez les grilles d’autoévaluation pour vérifier vos solutions.
4. Lancez une simulation chronométrée de 20 questions ou un sujet A/B de 60 à 70 questions, pondéré par domaine. Les énoncés et choix des simulations sont en anglais. Le bilan présente un score brut et les résultats par domaine. Les 10 questions pilotes des sujets à 70 items sont corrigées après l’examen et exclues du score.
5. Retrouvez les questions ratées dans **Entraînement** et l’historique dans **Progression**. Les réponses, sessions en cours et brouillons restent dans le stockage de votre navigateur.

### Ouvrir en local

Ouvrez `dist/index.html` dans un navigateur ou lancez un serveur statique.

```sh
python3 -m http.server 8000 --directory dist
```

L’application fonctionne sans installation, compte, serveur applicatif ou clé API. Les polices distantes disposent de polices de secours locales.

## English

### Study workflow

1. Select **Associate**, **Developer** or **Architect**, then **Foundations** or **Professional**. Review the weighted curriculum with 150 study objectives, worked examples, and official documentation.
2. Practice with **702 questions and variants** across the practice bank. Filter by track and topic and get feedback after submitting.
3. Complete **13 hands-on labs**, including 4 Professional case studies with fixtures and reference solutions, and use their rubrics to self-assess.
4. Take a timed **20-question mock** or choose a weighted, full-length 60-to-70-question Form A or B. Mock questions and choices are in English. Results show raw accuracy and a domain breakdown. The 10 pilot items in 70-item forms are reviewed after the exam and excluded from the score. Forms share some case contexts across different questions.
5. Revisit missed questions and track recent attempts. Progress, draft solutions, and active sessions are stored in the current browser.

The curriculum links to the official guides, including the December 7, 2026 blueprints for Associate Foundations, Developer Foundations, and Architect Professional and their earlier versions.

### Run locally

Open `dist/index.html` directly or run `python3 -m http.server 8000 --directory dist`. No install, backend, account, or API key is required.

## Project layout / Organisation

| Path | Purpose |
| --- | --- |
| `dist/index.html` | Document shell |
| `dist/style.css` | Responsive layout, typography and interaction states |
| `dist/content.js` | Bilingual curriculum, questions, explanations and labs |
| `dist/objectives.js` | Study notes, cases and verification criteria by exam objective |
| `dist/scenarios.js` | Additional original scenario questions |
| `dist/associate.js` | Associate Foundations track (guide v1.1): domains, objectives and questions |
| `dist/mock-exams.js` | Question variants, form selection and exam weighting |
| `dist/pro-labs.js` | Professional case studies and reference solutions |
| `dist/app.js` | Navigation, practice, mock exam timer, grading and browser storage |
| `vercel.json` | Static Vercel deployment from `dist/` |

```sh
node --check dist/content.js
node --check dist/app.js
```

Independent study material with original scenarios and question variants. Anthropic administers certification and defines exam scope and scoring. [Anthropic Partner Academy](https://anthropic-partners.skilljar.com/page/partner-certifications)

Copyright © Riadh MNASRI
