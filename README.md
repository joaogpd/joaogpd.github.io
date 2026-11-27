# João Gabriel Peixoto — Computer Engineering Portfolio (`joaogpd.github.io`)

Bilingual (EN / PT-BR) portfolio built with **Vite + React + TypeScript**, showcasing public embedded systems, low-power/intermittent computing, and systems programming repositories from [github.com/joaogpd](https://github.com/joaogpd).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customization Checklist

1. **Add your CV PDF:** Place your resume at `public/cv.pdf` to activate the download buttons.
2. **Add your LinkedIn URL:** Update `linkedinUrl` and set `linkedinConfigured: true` in `src/data/profile.ts`.
3. **Add future projects (e.g., CubeSat TCC when public):** Append an entry to `PROJECTS` in `src/data/projects.ts`.

## Deploying to `joaogpd.github.io`

1. Create a public GitHub repository named `joaogpd.github.io`.
2. Push this project to the `main` branch.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**. The included `.github/workflows/deploy.yml` workflow will build and publish automatically on every push to `main`.
