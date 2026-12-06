# QuoteFlow — Random Quote Generator

🌐 **Live Website:** https://quoteflow-random-quote-generator.vercel.app/

A bilingual, responsive quote application built with semantic HTML5, CSS3 and vanilla JavaScript for **CodeAlpha App Development Internship — Task 2**.

[![CI](https://github.com/alqayadhia123/CodeAlpha_Random_Quote_Generator/actions/workflows/ci.yml/badge.svg)](https://github.com/alqayadhia123/CodeAlpha_Random_Quote_Generator/actions/workflows/ci.yml)
[![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel&logoColor=white)](https://quoteflow-random-quote-generator.vercel.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=111827)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-Not_specified-lightgrey)

## Live application

**[Open QuoteFlow](https://quoteflow-random-quote-generator.vercel.app/)**

The production deployment is connected to the GitHub repository. Pushes to `main` trigger Vercel's Git integration; pull requests can receive preview deployments when enabled in the Vercel project settings.

## Product capabilities

- **Bilingual experience:** English and Arabic interface and quote content, with RTL/LTR document direction.
- **Randomized selection:** chooses from the local quote catalogue and avoids immediate repetition when alternatives exist.
- **Category filtering:** filter the local quote catalogue by topic; the New quote action respects the selected category, with an all-categories option.
- **Clipboard workflow:** uses the Clipboard API in secure contexts, with a legacy copy fallback and visible success/failure feedback.
- **Sharing:** uses the Web Share API where supported and falls back to copying the quote.
- **Personal collections:** favorites and recent quote history, persisted locally in the browser.
- **Responsive interface:** mobile-aware layout, keyboard-visible focus styles, live status announcements and reduced-motion support.
- **Dependency-light delivery:** no framework, backend, external API, remote font or runtime package dependency.

## Technology and architecture

| Layer | Implementation |
|---|---|
| Structure | Semantic HTML5 in `index.html` |
| Presentation | Embedded CSS, responsive layout and CSS custom properties |
| Application logic | Vanilla JavaScript (ES6+) |
| Quote catalogue | Local bilingual JavaScript data |
| Persistence | Browser `localStorage` |
| Automated tests | Node.js built-in test runner and mocked browser environment |
| Hosting | Vercel static deployment from GitHub |

The application is intentionally client-side. Favorites, language preference and history belong to the current browser profile; they are not synchronized between devices and are not stored on a server.

## Repository layout

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── index.html
├── package.json
├── README.md
├── vercel.json
└── tests/
    └── app.test.cjs
```

## Run locally

Requirements: Node.js 18 or later.

1. Clone the repository.
2. Open `index.html` directly in a modern browser, or serve the repository with any static HTTP server.
3. Run the automated test suite:

```bash
npm test
```

No `npm install` step is required because the project has no third-party runtime or test dependencies.

## Automated quality checks

GitHub Actions runs the test suite on Node.js 20 and 22 for pushes to `main`, pull requests targeting `main`, and manual workflow dispatch.

The current test suite covers:
- Bilingual quote records and attribution fields.
- Initial quote selection and history recording.
- Avoidance of immediate repeat selections.
- Category filtering and selection constrained to the active category.
- English/Arabic text selection.
- Favorite add/remove behavior.
- Clipboard API success.
- Legacy clipboard fallback success.
- Clipboard failure feedback.

**Test boundary:** these are automated logic-level tests using a mocked browser environment. They do not replace real-browser testing of layout, accessibility, native sharing, clipboard permissions or mobile behavior.

## Vercel deployment configuration

This is a static HTML/CSS/JavaScript site. The repository includes a minimal `vercel.json` with clean URLs enabled; no framework build is required.

Recommended Vercel project settings:

| Setting | Value |
|---|---|
| Git repository | `alqayadhia123/CodeAlpha_Random_Quote_Generator` |
| Production branch | `main` |
| Framework Preset | Other |
| Root Directory | `./` (repository root) |
| Build Command | Leave empty |
| Output Directory | Leave at the platform default for a root static site |
| Install Command | Not required |

### Deployment workflow

1. Commit and push changes to `main`.
2. GitHub Actions runs the automated tests.
3. Vercel detects the repository update and starts a deployment.
4. Confirm the deployment reaches **Ready** in Vercel.
5. Open the production URL and manually smoke-test quote generation, language switching, copy, share and favorites.

A green CI badge means the configured automated test job passed; it does **not** independently prove that the production site is healthy. Likewise, a Vercel deployment marked Ready confirms deployment completion, not full functional or accessibility validation.

## Troubleshooting

- **404 or directory listing:** confirm `index.html` is at the configured Root Directory and that the production branch is `main`.
- **Deployment does not start:** verify the Vercel Git integration still has access to this repository and inspect the project's deployment settings.
- **Clipboard does not work:** test on HTTPS or localhost and grant browser clipboard permission. The application includes a fallback, but browser policies can restrict legacy copy behavior.
- **Share action is unavailable:** Web Share support depends on browser and device; use the copy action as the alternative.
- **Favorites or history appear empty on another device:** this is expected because data is stored in that browser's localStorage, not synchronized remotely.
- **CI badge is pending or missing:** open the Actions workflow link and inspect the latest run. The badge becomes meaningful after GitHub Actions has completed a run.

## Privacy and security notes

- The application does not require account creation or transmit favorites/history to a project backend.
- User preferences and collections are stored in browser localStorage.
- Do not store secrets or sensitive personal information in localStorage.
- Clipboard and native share operations are initiated by explicit user interaction and remain subject to browser permission policies.

## Internship submission checklist

- [x] Public GitHub repository.
- [x] Production deployment on Vercel.
- [x] Live demo URL documented here.
- [x] Automated CI workflow configured.
- [ ] Record a 30–60 second demonstration of the core interactions.
- [ ] Publish the demonstration on LinkedIn, tag `@CodeAlpha`, and include the repository and live demo URLs.
- [ ] Submit the required links through the official CodeAlpha submission process.

## Content attribution

The included quote texts and author attributions are presented as commonly circulated examples. Attribution accuracy and reuse rights have not been independently established for every entry. Verify quotations and licensing before commercial redistribution.
