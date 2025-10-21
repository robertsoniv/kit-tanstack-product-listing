import {
  createSitecoreMiddleware,
  MultisiteMiddleware,
  PersonalizeMiddleware,
  RedirectsMiddleware,
} from '@sitecore-content-sdk/tanstack';
import { GraphQLRequestClient } from '@sitecore-content-sdk/core/client';
import sites from '.sitecore/sites.json';
import scConfig from 'sitecore.config';

export async function middleware(req: Request): Promise<Response> {
  // If no Edge server contextId, skip Edge middlewares entirely.
  // (SSR/API can still use Local creds; no crash in Edge runtime.)
  if (!scConfig.api?.edge?.contextId) {
    return new Response(null, { status: 200 });
  }

  // Create a proper GraphQL client factory
  const clientFactory = (config: Record<string, unknown> = {}) => {
    const { api } = scConfig;
    const { edge, local } = api ?? {};

    let endpoint: string;
    let apiKey: string | undefined;

    if (edge?.contextId) {
      // Use Edge API for server-side requests
      endpoint = `https://edge.sitecorecloud.io/api/graphql/v1?sc_apikey=${edge.contextId}`;
    } else if (local?.apiKey && local?.apiHost) {
      // Fallback to local API
      endpoint = `${local.apiHost}${local.path || '/api/graphql'}`;
      apiKey = local.apiKey;
    } else {
      throw new Error('No valid API configuration found');
    }

    return new GraphQLRequestClient(endpoint, { ...config, apiKey });
  };

  // Instantiate TanStack middlewares
  const multisite = new MultisiteMiddleware({
    /**
     * List of sites for site resolver to work with
     */
    sites,
    ...scConfig.api.edge,
    ...scConfig.multisite,
    // This function determines if the middleware should be turned off on per-request basis.
    // Certain paths are ignored by default (e.g. files and API routes), but you may wish to disable more.
    // This is an important performance consideration since TanStack middleware runs on every request.
    skip: () => false,
  });

  const redirects = new RedirectsMiddleware({
    /**
     * List of sites for site resolver to work with
     */
    sites,
    ...scConfig.api.edge,
    ...scConfig.redirects,
    // This function determines if the middleware should be turned off on per-request basis.
    // Certain paths are ignored by default (e.g. API routes), but you may wish to disable more.
    // By default it is disabled while in development mode.
    // This is an important performance consideration since TanStack middleware runs on every request.
    skip: () => false,
  });

  const personalize = new PersonalizeMiddleware({
    /**
     * List of sites for site resolver to work with
     */
    sites,
    ...scConfig.api.edge,
    ...scConfig.personalize,
    // This function determines if the middleware should be turned off on per-request basis.
    // Certain paths are ignored by default (e.g. API routes), but you may wish to disable more.
    // By default it is disabled while in development mode.
    // This is an important performance consideration since TanStack middleware runs on every request
    skip: () => false,
    // Proper clientFactory implementation
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    clientFactory: clientFactory as any,
  });

  // Create and execute Sitecore middleware using the helper function
  const sitecoreMiddleware = createSitecoreMiddleware({
    multisite,
    redirects,
    personalize,
    matcher: ['/', '/((?!api/|_next/|healthz|sitecore/api/|-/|favicon.ico|sc_logo.svg).*)'],
    skip: (req) => {
      // Skip middleware for certain paths
      const url = new URL(req.url);
      const pathname = url.pathname;

      // Skip API routes, static files, and health checks
      return (
        pathname.startsWith('/api/') ||
        pathname.startsWith('/_next/') ||
        pathname.startsWith('/healthz') ||
        pathname.startsWith('/sitecore/api/') ||
        pathname.startsWith('/-/') ||
        pathname === '/favicon.ico' ||
        pathname === '/sc_logo.svg'
      );
    },
  });

  return sitecoreMiddleware(req);
}

// TanStack middleware route matching is handled by the matcher configuration
// in the createSitecoreMiddleware call above, not by a separate config export
