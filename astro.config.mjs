// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Preview GitHub Pages actuelle : servie sous /lgrs-site/. À la bascule sur
// le domaine racine lesgrandsraidsaski.com, construire avec BASE_PATH=/
// (ex. `BASE_PATH=/ npm run build`) au lieu de modifier cette valeur par
// défaut — la preview /lgrs-site/ continue de fonctionner sans ce réglage.
const base = process.env.BASE_PATH || '/lgrs-site/';

// Astro ne préfixe pas automatiquement les cibles de `redirects` avec
// `base` (contrairement aux assets qu'il gère lui-même) : on le fait à la
// main pour que ces redirections restent correctes tant que la preview
// tourne sous /lgrs-site/, et deviennent des chemins racine à la bascule
// (base devient alors "/").
const prefixBase = (path) => `${base}${path.replace(/^\//, '')}`.replace(/\/{2,}/g, '/');

// Voies ouvertes parties sur lesgrandesparois.com (déc. 2026) : les anciennes
// adresses, dans les trois langues, renvoient vers la page de la voie.
const voies = {
  'oltre-l-invisibile-sass-maor': 'oltre-l-invisibile',
  'sogno-d-eternita-sass-maor': 'sogno-d-eternita',
  'last-chance-tourism-pointe-de-la-noire': 'last-chance-tourism',
};
const redirectionsVoies = Object.fromEntries(
  Object.entries(voies).flatMap(([ancien, nouveau]) =>
    ['', '/en', '/it'].map((l) => [`${l}/topos/${ancien}/`, `https://lesgrandesparois.com/voies-ouvertes/${nouveau}/`]),
  ),
);

// https://astro.build/config
export default defineConfig({
  site: 'https://lesgrandsraidsaski.com',
  base,
  trailingSlash: 'always',
  // Multilingue : français par défaut sans préfixe, anglais et italien sous
  // /en/ et /it/ avec les mêmes slugs. Pas de fallback automatique : une
  // page n'existe dans une langue que si son fichier src/pages/<lang>/…
  // existe (voir docs/i18n/brief-traduction-chatgpt.md).
  i18n: {
    locales: ['fr', 'en', 'it'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // Pages de service, en noindex : elles n'ont rien à faire dans le plan du site.
      filter: (page) => !/\/(annulation|inscription|renseignements)\/$/.test(page),
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-GB', it: 'it-IT' },
      },
    }),
  ],
  // Les 3 seules redirections internes validées (voir
  // docs/migration-seo/legacy-url-inventory.csv, categorie
  // "redirection_301_confirmee"). Toute autre ancienne URL WordPress non
  // reconstruite doit rester en 404 — jamais un catch-all vers l'accueil.
  redirects: {
    '/accueil/': prefixBase('/'),
    '/montenegro-2026/': prefixBase('/traversee-prokletije-ski-montenegro/'),
    '/grece-2026/': prefixBase('/raid-ski-grece-tzoumerka-pinde/'),
    ...redirectionsVoies,
  },
});
