# Free Live Deployment Guide

## Option 1 — GitHub Pages (recommended for fully free public demo)
1. Create a GitHub repository.
2. Upload all files from this folder.
3. Make sure the workflow file exists at `.github/workflows/pages.yml`.
4. In GitHub, open **Settings > Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. Push to the `main` branch.
7. Wait for the workflow to finish.
8. Your website will appear at:
   `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

## Important links on GitHub Pages
- Home page: `/index.html`
- Login page: `/login.html`
- Dashboard: `/dashboard.html`

## Option 2 — Netlify manual upload
1. Create a free Netlify account.
2. Click **Add new site**.
3. Choose **Deploy manually**.
4. Drag this folder into Netlify.
5. Netlify will generate a live URL.

## Option 3 — Vercel import
1. Create a free Vercel account.
2. Import the project from GitHub.
3. Deploy without a build command.
4. Keep output directory as the project root.

## Demo login
- `admin@dentalpoint.pk`
- `Admin123!`

## Limitation
This is a free static demo. Data is stored in browser localStorage, so it is not a shared production CRM yet.
