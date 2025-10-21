import { defineConfig } from '@sitecore-content-sdk/tanstack/config';
/**
 * @type {import('@sitecore-content-sdk/tanstack/config').SitecoreConfig}
 * See the documentation for `defineConfig`:
 * https://doc.sitecore.com/xmc/en/developers/content-sdk/the-sitecore-configuration-file.html
 */
export default defineConfig({
  api: {
    edge: {
      contextId:
        process.env.SITECORE_EDGE_CONTEXT_ID || process.env.VITE_SITECORE_EDGE_CONTEXT_ID || '',
      clientContextId: process.env.VITE_SITECORE_EDGE_CONTEXT_ID,
      edgeUrl: process.env.SITECORE_EDGE_URL || process.env.VITE_SITECORE_EDGE_URL,
    },
    local: {
      apiKey: process.env.VITE_SITECORE_API_KEY || '',
      apiHost: process.env.VITE_SITECORE_API_HOST || '',
    },
  },
  defaultSite: process.env.VITE_DEFAULT_SITE_NAME,
  defaultLanguage: process.env.VITE_DEFAULT_LANGUAGE || 'en',
  editingSecret: process.env.SITECORE_EDITING_SECRET,
  redirects: {
    enabled: true,
    locales: ['en'],
  },
  multisite: {
    enabled: true,
    useCookieResolution: () => process.env.VERCEL_ENV === 'preview',
  },
  personalize: {
    scope: process.env.VITE_PERSONALIZE_SCOPE,
    edgeTimeout: parseInt(process.env.PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT!, 10),
    cdpTimeout: parseInt(process.env.PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT!, 10),
  },
});
