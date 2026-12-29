# My Smart Home

A responsive, installable web dashboard for managing a personal smart home.

## Current status

This is the initial UI foundation. It currently uses **demo device states** only. Buttons on device cards change local demo state and do not send commands to your TV, robot vacuum, or speaker.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- Lucide icons
- GitHub Actions + GitHub Pages
- PWA manifest

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and deploys the app.
4. The site will be available at https://ravivenkateshs1994.github.io/my-smart-home/.

## Planned integration

Home Assistant will be the integration layer for supported devices. Before enabling real controls, validate each device's supported entities and commands. Do not put Home Assistant access tokens in frontend source code or commit secrets to this repository.

## Privacy

GitHub Pages serves a public website. A private source repository does not make the deployed website private. Avoid displaying personal or sensitive information in the dashboard.