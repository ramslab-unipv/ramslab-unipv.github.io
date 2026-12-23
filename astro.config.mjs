import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ramslab.unipv.it',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Pages that only redirect, or that sit behind a password.
      filter: (page) => !['/login/', '/activities/demetra/', '/privacy/', '/accessibility-statement/'].includes(new URL(page).pathname),
    }),
  ],
  redirects: {
    '/activities/demetra/': '/activities/lidia/',
    '/privacy/': 'https://privacy.unipv.it/informativa-sul-trattamento-dati-del-sito-web-dellateneo/',
    '/accessibility-statement/': 'https://portale.unipv.it/it/accessibilita',
  },
  vite: {
    optimizeDeps: {
      include: [
        'three',
        'three/examples/jsm/loaders/GLTFLoader.js',
        'three/examples/jsm/controls/OrbitControls.js',
        'three/examples/jsm/environments/RoomEnvironment.js',
        'gsap',
      ],
    },
  },
});
