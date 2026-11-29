import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://getonlinetools.github.io',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
