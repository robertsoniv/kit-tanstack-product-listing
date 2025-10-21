import { QueryClient } from '@tanstack/react-query';
import { createRouter as createTanStackRouter } from '@tanstack/react-router';
import { routerWithQueryClient } from '@tanstack/react-router-with-query';
import { SitecoreTanstackClient } from '@sitecore-content-sdk/tanstack';
import { routeTree } from './routeTree.gen';
import { DefaultCatchBoundary } from './components/DefaultCatchBoundary';
import NotFound from './NotFound';
import scConfig from 'sitecore.config';

// NOTE: Most of the integration code found here is experimental and will
// definitely end up in a more streamlined API in the future. This is just
// to show what's possible with the current APIs.

export function createRouter() {
  const queryClient = new QueryClient();
  const sitecoreClient = new SitecoreTanstackClient(scConfig);

  return routerWithQueryClient(
    createTanStackRouter({
      routeTree,
      context: { queryClient, sitecoreClient },
      defaultPreload: 'intent',
      defaultErrorComponent: DefaultCatchBoundary,
      defaultNotFoundComponent: () => <NotFound />,
    }),
    queryClient
  );
}

let router: ReturnType<typeof createRouter> | undefined;

export function getRouter() {
  if (!router) {
    router = createRouter();
  }
  return router;
}