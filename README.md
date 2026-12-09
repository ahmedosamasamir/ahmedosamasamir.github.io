# Ahmed Osama Samir — CodeLightEG Portfolio

Updated React portfolio based on the existing `mee-main` application. This is an incremental visual refresh, not a rebuild. The existing React Router pages, portfolio content, CV asset, language context, theme context, and original CodeLightEG logo image are retained.

## Run locally

```bash
npm install
npm start
```

Production build:

```bash
npm run build
```

## Visual update

- Dark navy background with electric blue and violet gradients and restrained glassmorphism.
- CodeLightEG original logo retained in the responsive glass header.
- Desktop navigation with a compact mobile menu.
- Arabic/English language switch and RTL/LTR direction support retained.
- Dark/Light theme toggle retained; dark theme is the initial appearance unless a saved preference exists.
- Hero section, dimensional portrait frame, floating technology chips, code panel and quick-stat strip.
- Existing floating section navigation, skills, project cards, certificates, timeline, services and contact sections restyled.
- Project and certificate detail pages restyled to match the landing page.
- Existing responsive breakpoints and reduced-motion rules retained, with additional mobile adjustments.

## Routes

- `/` — portfolio
- `/projects/:id` — project details
- `/certificates/:id` — certificate details

## Content integrity

Project and training information comes from the CV supplied for this update and the existing project data. No unsupported project URLs or certificate verification links have been invented.

## Validation

The source files and archive were checked. Dependency installation (`npm ci --legacy-peer-deps`) timed out in the execution environment, so a successful local `npm run build` could not be confirmed here. Run the commands above on a machine with npm registry access to complete the runtime check.
