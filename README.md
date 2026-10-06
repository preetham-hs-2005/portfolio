# Preetham H S — portfolio

A single-page portfolio for Preetham H S, an AI/ML engineer. Built with React, TypeScript, Vite, and custom CSS. Project, experience, skills, and credential content lives in `src/lib/data.ts`; the current resume is at `public/Preetham_HS_Resume.pdf`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The theme starts from the operating system preference and saves a visitor's light/dark choice in local storage.

## Check and build

```bash
npm run lint:types
npm run build
npm run preview
```

The build output is in `dist/`. This project is a static Vite site; no API keys or backend service are required.

## Content updates

- Update the resume file without changing its filename to preserve download links.
- Keep project claims and experience dates aligned with the resume. Additional site-only projects are included in the project data.
- Add a source or demo link only when it points to that exact project and works publicly.
