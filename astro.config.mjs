import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Local dev: BASE_PATH=/  →  http://localhost:4321/
// Production: default /CollegePortfolio  →  github.io/CollegePortfolio/
const base = process.env.BASE_PATH || '/CollegePortfolio';
const internshipPath = `${base.replace(/\/$/, '')}/internship`;

export default defineConfig({
  site: 'https://ashwinunnikrishnan.github.io',
  base,
  trailingSlash: 'always',
  output: 'static',
  // Keep page styles available when GitHub Pages replaces a deployment.
  build: { inlineStylesheets: 'always' },
  redirects: {
    '/internship': `${internshipPath}/personal-bio/`,
    '/internship/professional-portfolio-development': `${internshipPath}/market-survey-development/`,
  },
  integrations: [tailwind(), react()],
});
