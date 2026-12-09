import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Local dev: BASE_PATH=/  →  http://localhost:4321/
// Production: default /CollegePortfolio  →  github.io/CollegePortfolio/
const base = process.env.BASE_PATH || '/CollegePortfolio';

export default defineConfig({
  site: 'https://ashwinunnikrishnan.github.io',
  base,
  trailingSlash: 'always',
  output: 'static',
  redirects: {
    '/internship': `${base.replace(/\/$/, '')}/internship/personal-bio/`,
  },
  integrations: [tailwind(), react()],
});
