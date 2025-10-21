import { createFileRoute } from '@tanstack/react-router';
import {
  useSitecorePage,
  useSitecoreDictionary,
  extractPath,
} from '@sitecore-content-sdk/tanstack';
import { SitecoreProvider, ComponentPropsContext } from '@sitecore-content-sdk/tanstack';
import Layout from '@/Layout';
import NotFound from '@/NotFound';
import components from '.sitecore/component-map';
import scConfig from 'sitecore.config';

export const Route = createFileRoute('/$')({
  component: DynamicPathComponent,
  validateSearch: (search: Record<string, unknown>) => search,
});

function DynamicPathComponent() {
  const { path } = Route.useParams();

  // Extract the actual path from the route parameter
  const actualPath = extractPath(`/${path}`);

  // Use React Query hooks for data fetching
  const { data: page, isLoading: pageLoading, error: pageError } = useSitecorePage(actualPath);
  const { isLoading: dictLoading } = useSitecoreDictionary(
    page?.siteName || 'default',
    page?.locale || 'en'
  );

  // Show loading state
  if (pageLoading || dictLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Show error state
  if (pageError) {
    console.error('Error loading page:', pageError);
    return <NotFound />;
  }

  // Show not found if no page data
  if (!page) {
    return <NotFound />;
  }

  return (
    <ComponentPropsContext value={{}}>
      <SitecoreProvider componentMap={components} page={page} api={scConfig.api}>
        <Layout page={page} />
      </SitecoreProvider>
    </ComponentPropsContext>
  );
}
