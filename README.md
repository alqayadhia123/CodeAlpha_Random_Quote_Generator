# QuoteFlow — Random Quote Generator

A responsive, bilingual (English/Arabic) Random Quote Generator built with semantic HTML5, CSS3 and vanilla ES6+ JavaScript for **CodeAlpha App Development — Task 2**.

## Live Demo

https://quoteflow-random-quote-generator.vercel.app/

## Features

- Random quote selection without immediate repetition.
- English and Arabic interface and quote text.
- Copy quote with localized success/failure feedback and Clipboard API fallback.
- Native sharing with clipboard fallback.
- Favorites and recent history persisted in localStorage.
- Responsive glassmorphism UI, keyboard-visible focus states, live announcements and reduced-motion support.
- No external frameworks, APIs, fonts or runtime dependencies.

## Run locally

Open `index.html` in a modern browser. Clipboard and native sharing work best on HTTPS or localhost; the app provides a graceful fallback when clipboard access is unavailable.

## Tests

Requires Node.js 18 or later. Run:

```bash
npm test
```

The tests execute the inline application script in a small mocked browser environment and cover quote data, initialization, non-repetition, bilingual text, favorites, Clipboard API success, legacy fallback success and clipboard failure handling. They are logic-level tests, not a substitute for manual browser/device testing.

## Project structure

```text
.
├── index.html
├── package.json
├── README.md
├── vercel.json
└── tests/
    └── app.test.cjs
```

## Internship submission checklist

- [x] Public GitHub repository created.
- [x] Project deployed to Vercel.
- [ ] Record a 30–60 second demo showing quote generation and core interactions.
- [ ] Publish the demo on LinkedIn, tag `@CodeAlpha`, and include the repository and live demo URLs.
- [ ] Submit the required URLs using the official CodeAlpha submission form.

## Attribution note

Quote wording and attributions are included as commonly circulated examples. Verify attribution and any reuse requirements before publishing in a commercial context.
