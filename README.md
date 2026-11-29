# Claude Cert Studio

![FR / EN](https://img.shields.io/badge/langues-FR%20%2F%20EN-304b3a)
![Web](https://img.shields.io/badge/web-HTML%20%2F%20CSS%20%2F%20JS-304b3a)

Préparez les certifications Claude Developer et Architect avec des cas concrets, des examens blancs en anglais et des ateliers à réaliser dans votre environnement de test.

Prepare for Claude Developer and Architect certifications with realistic scenarios, timed English mock exams, and labs for your own test environment.

[Ouvrir le site / Open the site](https://certclaude.vercel.app) · [Français](#français) · [English](#english)

## Français

### Parcours

| Certification | Code | Compétences travaillées |
| --- | --- | --- |
| Developer – Foundations | CCDV-F | API Messages, intégration, Claude Code, agents et MCP |
| Architect – Foundations | CCAR-F | Orchestration, outils, sorties structurées et fiabilité |
| Developer – Professional | CCDV-P | Exploitation, observabilité, qualité, incidents et équipes d’agents |
| Architect – Professional | CCAR-P | Architecture d’entreprise, intégration, gouvernance et déploiement |

Le programme renvoie aux guides officiels. Pour Developer Foundations et Architect Professional, les pondérations affichées suivent les guides applicables à partir du 7 décembre 2026. Les guides précédents sont accessibles depuis le programme.

### Réviser avec Studio

1. Ouvrez votre parcours, puis lisez les fiches, les cas commentés et la documentation.
2. Travaillez les **52 questions originales** de la banque commune. Les séries filtrent les questions par parcours et domaine et affichent le corrigé après validation.
3. Réalisez les **9 ateliers** et utilisez les grilles d’autoévaluation pour vérifier vos solutions.
4. Lancez une simulation chronométrée de 20 questions ou utilisez toute la banque du parcours. Les énoncés et choix des simulations sont en anglais. Le bilan présente un score brut et les résultats par domaine.
5. Retrouvez les questions ratées dans **Entraînement** et l’historique dans **Progression**. Les réponses, sessions en cours et brouillons restent dans le stockage de votre navigateur.

### Ouvrir en local

Ouvrez `dist/index.html` dans un navigateur ou lancez un serveur statique.

```sh
python3 -m http.server 8000 --directory dist
```

L’application fonctionne sans installation, compte, serveur applicatif ou clé API. Les polices distantes disposent de polices de secours locales.

## English

### Study workflow

1. Select **Developer** or **Architect**, then **Foundations** or **Professional**. Review the weighted curriculum, worked examples, and official documentation.
2. Practice with **52 original questions** across the shared bank. Filter by track and topic and get feedback after submitting.
3. Complete **9 hands-on labs** and use their rubrics to self-assess.
4. Take a timed **20-question mock** or use the entire track bank. Mock questions and choices are in English. Results show raw accuracy and a domain breakdown.
5. Revisit missed questions and track recent attempts. Progress, draft solutions, and active sessions are stored in the current browser.

The curriculum links to the official guides, including the December 7, 2026 blueprints for Developer Foundations and Architect Professional and their earlier versions.

### Run locally

Open `dist/index.html` directly or run `python3 -m http.server 8000 --directory dist`. No install, backend, account, or API key is required.

## Project layout / Organisation

| Path | Purpose |
| --- | --- |
| `dist/index.html` | Document shell |
| `dist/style.css` | Responsive layout, typography and interaction states |
| `dist/content.js` | Bilingual curriculum, questions, explanations and labs |
| `dist/app.js` | Navigation, practice, mock exam timer, grading and browser storage |
| `vercel.json` | Static Vercel deployment from `dist/` |

```sh
node --check dist/content.js
node --check dist/app.js
```

Independent study material with original questions. Anthropic administers certification and defines exam scope and scoring. [Anthropic Partner Academy](https://anthropic-partners.skilljar.com/page/partner-certifications)

Copyright © Riadh MNASRI
