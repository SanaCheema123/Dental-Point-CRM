# Dental Point CRM

A deploy-ready dental clinic website + CRM prototype.

## What is included
- Public dental website
- Appointment lead form
- CRM login/logout
- Dashboard overview
- Leads management
- Patient registry
- Appointment desk
- Billing summary
- Deals & packages module
- Staff workflow panel
- Settings panel
- Future database schema for Supabase/PostgreSQL

## Demo Login
- Email: `admin@dentalpoint.pk`
- Password: `Admin123!`

## Files
- `index.html` -> public clinic website
- `login.html` -> CRM login page
- `dashboard.html` -> protected dashboard
- `assets/css` -> frontend styles
- `assets/js` -> logic and seeded demo data
- `database/schema.sql` -> future production database schema
- `docs/DEPLOYMENT.md` -> how to deploy free

## Important
This version uses `localStorage` so it works instantly as a functional demo on any free static host.
For production, replace localStorage with Supabase/Firebase and add secure password hashing, role-based access, real appointment syncing, and protected APIs.


## Free live deployment
This package now includes:
- GitHub Pages workflow (`.github/workflows/pages.yml`)
- Netlify config (`netlify.toml`)
- Vercel config (`vercel.json`)
- `.nojekyll` for GitHub Pages
- `docs/FREE-LIVE-DEPLOY.md` for exact steps
"# Dental-Point-CRM" 
