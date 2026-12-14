# Kaanuka — Marriage Events & Wedding Celebrations

An Angular 20 showcase website for **Kaanuka Marriage & Wedding Events**, featuring stored completed wedding photography, full ceremony-by-ceremony service details, packages, and contact/consultation tools.

## Local Development

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Production Build & GitHub Pages

Standard production build:

```bash
npm run build
```

GitHub Pages subpath build (adjust `--base-href` if your repository name differs from `kaanuka-ui`):

```bash
npm run build:gh-pages
```

### Automated Deployment

This repository includes `.github/workflows/deploy.yml`, which automatically builds and deploys the site to GitHub Pages whenever you push to `main`:

1. Create a GitHub repository (e.g., `kaanuka-ui`).
2. Add it as `origin` and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions**.
