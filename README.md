# Scentora Perfume Store

Persian RTL perfume-store frontend built with React + Vite.

## Local development

```bash
npm install
npm run dev
```

## Production test

```bash
npm run build
npm run preview
```

## GitHub Pages

The project is configured for GitHub Pages with GitHub Actions.

1. Push the repository to the `main` branch.
2. In GitHub open **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys `dist` automatically.

Routing uses `HashRouter`, so refreshing nested pages works on static GitHub Pages hosting.
The Vite `base` is relative (`./`), so the site can be hosted under any repository name.
