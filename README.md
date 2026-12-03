# Elon Bytyqi — Portfolio V3

React 17 / React Router 6 / Create React App, with a redesigned responsive, accessible interface. CV and content updated from Elon_Bytyqi_CV.pdf (November 2026 upload).

## Run on Windows

Open this directory in VS Code and run `npm ci`, then `npm start`. Open http://localhost:3000. For production run `npm run build`; GitHub Pages deploy: `npm run deploy`. The existing CNAME and 404 fallback are preserved. Keep the previous site as a backup before deployment.

## Current architecture

- `src/App.js`: navigation, pages, reusable cards, case study dialog, theme, contact.
- `src/data.js`: CV-based projects, experience, skills and social links.
- `src/style.css`: responsive design tokens and component styles.
- `public/Elon_Bytyqi_CV.pdf`: latest downloadable CV.
- Legacy components and assets are retained for reference but no longer used by the new application entry point.

Project diagrams are explicitly conceptual, not product screenshots. Links match the CV; repository visibility and LinkedIn profile availability are controlled by external services. Phone number is not displayed in website UI, but remains in the supplied downloadable CV. The theme selection persists locally. No contact form backend is required; email uses mailto. No dependencies were added.

## Validation

Source syntax and internal data/link structure checked locally. Full npm build and React tests require installed dependencies. Run `npm ci` and `npm run build` before deployment. For test suite: `npx react-scripts test --watchAll=false`.

## V4: Engineering portfolio
- New editorial dashboard-inspired homepage and teal/graphite design system.
- Global quick navigation (Ctrl/Cmd + K), with keyboard selection.
- Interactive SmartFleet architecture explorer (illustrative, not a live integration).
- Technical capability explorer and two-project comparison on the Projects page.
- Retains V3 data, résumé, routes, links, search, project case studies and theme preference.
- Syntax checked; full npm build and browser integration testing still required.

## V4.1 update
Compact 80px portrait (60px on small phones), expanded CV-based introduction, and professional overview panel. Existing V4 features preserved.

## V5 additions
- Local rule-based portfolio assistant (not an LLM; no API key or external calls).
- Timed SmartFleet mission simulation; no real aircraft integration.
- GitHub public REST API, fetched when the section approaches the viewport. Rate limits and errors handled.
- Current focus, expanded case studies, sitemap, structured data and social card.
- Contact form uses the preconfigured public Formspree endpoint (https://formspree.io/f/mbgyrdqw). No .env is required. Override via REACT_APP_CONTACT_ENDPOINT if needed. Open Gmail works in a browser; Email app uses mailto and requires a configured mail handler. Copy email is also available. Gmail opens a draft, not an automatically sent message. Verify the recipient and submit a real test after deployment. Do not put secrets in React environment variables.
- Run `npm ci`, `npm start`, `npm run build` to verify locally. No new npm packages.

## V5.2 — Local portfolio assistant

The assistant uses a deterministic intent/entity and context engine, not an LLM. It supports English and common Albanian questions (some detailed CV fields remain in English), project comparisons, role follow-ups, local history, clear/copy, an expanded chat panel and public source links. No API key or additional dependencies are needed. History stays in localStorage; Clear removes it. Unrecognized questions return a documented-information fallback.

Run the nine regression checks with Node 22+:

```sh
node --experimental-default-type=module tests/assistant.mjs
```

The checks validate expected response content and context, not all possible language inputs. Browser rendering and production build require the installed npm dependencies.

To update an existing V5.1 installation without overwriting personal edits, copy `src/assistant/` and replace the old assistant block in `src/V5.js` with `export {default as Assistant} from './assistant/PortfolioAssistant';`. Remove unused `projects`, `experience`, and `skills` imports in that file if they are no longer needed. Alternatively use the full ZIP in a separate folder.

## V5.3 — Interactive project previews
All seven project cards and case studies use `src/ProjectVisuals.jsx` and `src/project-visuals.css`. The previews use illustrative data, not connected services or real payments. The existing assistant and project data remain unchanged.
