# Deploying to Vercel

1. Push this folder to a GitHub repository (zip it, upload, or `git init && git push`).
2. On vercel.com: **Add New → Project → Import** that repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: leave unset.
4. Node.js version: **22**.
5. No environment variables are needed — the site has no login or database.
6. Click **Deploy**.

Your resume is served from `public/downloads/sheldon-bishop-resume.pdf` and the UniVerse
pitch deck from `public/downloads/universe-pitch-ruby-red.pdf`. The deck page at
`/projects/universe-pitch` shows the same ten slides as images from
`public/images/universe-pitch/`. Keep all three paths in place.
