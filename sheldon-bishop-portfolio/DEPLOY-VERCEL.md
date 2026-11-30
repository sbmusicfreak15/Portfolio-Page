# Deploying this portfolio to Vercel

1. Push this folder to a GitHub repository (or use Lovable's Git sync: Project settings -> Git -> connect GitHub).
2. On vercel.com, choose "Add New... -> Project" and import that repository.
3. Build settings:
   - Build command: `npm run build`
   - Output directory: leave unset
   - Node.js version: 22
4. No environment variables are needed - this site has no backend or login.
5. Deploy. Every future push to the deployment branch creates a new deployment.

The resume file is served from `public/downloads/sheldon-bishop-resume.pdf`, so the
"Download resume" button works without any extra configuration.
