# Deployment Guide

## Fastest static deployment
Because this project is HTML/CSS/JS based, you can deploy it free on:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## Vercel
1. Create a GitHub repository.
2. Upload all files from this folder.
3. Import the repository in Vercel.
4. Framework preset: `Other` or static site.
5. Build command: leave empty.
6. Output directory: `.`
7. Deploy.

## Netlify
1. Zip this folder or push it to GitHub.
2. Drag and drop the folder in Netlify or connect the repo.
3. Publish directory: `.`
4. No build command required.

## Real backend upgrade
For real multi-user CRM use:
- Supabase Auth for login
- Supabase Postgres for data
- Supabase Storage for documents and treatment files

Use the `database/schema.sql` file as the starting database structure.
