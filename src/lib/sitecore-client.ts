import {
  SitecoreTanstackClient,
  SitecorePageProps,
  StaticPath,
  SiteInfo,
  ComponentPropsCollection,
} from '@sitecore-content-sdk/tanstack';
import { isDesignLibraryPreviewData } from '@sitecore-content-sdk/tanstack/editing';
import scConfig from 'sitecore.config';
import sites from '.sitecore/sites.json';

const sitecoreClient = new SitecoreTanstackClient(scConfig);

/**
 * Get static paths for SSG (TanStack equivalent of getStaticPaths)
 */
export async function getStaticPaths(
  locales: string[] = []
): Promise<{ paths: StaticPath[]; fallback: boolean | 'blocking' }> {
  let paths: StaticPath[] = [];
  let fallback: boolean | 'blocking' = 'blocking';

  if (process.env.NODE_ENV !== 'development' && scConfig.generateStaticPaths) {
    try {
      paths = await sitecoreClient.getPagePaths(
        sites.map((site: SiteInfo) => site.name),
        locales
      );
    } catch (error) {
      console.log('Error occurred while fetching static paths');
      console.log(error);
    }

    fallback = process.env.EXPORT_MODE ? false : fallback;
  }

  return { paths, fallback };
}

/**
 * Get Sitecore page props for a given path (TanStack equivalent of getStaticProps)
 */
export async function getSitecorePageProps(
  path: string,
  options: {
    locale?: string;
    preview?: boolean;
    previewData?: any;
    componentProps?: ComponentPropsCollection;
  } = {}
): Promise<SitecorePageProps | null> {
  try {
    const { locale, preview, previewData, componentProps } = options;
    let page;

    if (preview && isDesignLibraryPreviewData(previewData)) {
      page = await sitecoreClient.getDesignLibraryData(previewData);
    } else {
      page = preview
        ? await sitecoreClient.getPreview(previewData)
        : await sitecoreClient.getPage(path, { locale });
    }

    if (!page) {
      return null;
    }

    const dictionary = await sitecoreClient.getDictionary({
      site: page.siteName,
      locale: page.locale,
    });

    const componentPropsData = componentProps || {};

    return {
      page,
      dictionary: dictionary,
      componentProps: componentPropsData,
      notFound: false,
    };
  } catch (error) {
    console.error('Error fetching Sitecore page props:', error);
    return null;
  }
}

/**
 * Get component data for a page
 */
export async function getComponentData(
  layout: unknown,
  context: unknown,
  componentMap: unknown
): Promise<ComponentPropsCollection> {
  try {
    // For now, return empty object as component data fetching needs proper TanStack context
    return {};
  } catch (error) {
    console.error('Error fetching component data:', error);
    return {};
  }
}

/**
 * Get preview data
 */
export async function getPreviewData(previewData: unknown) {
  try {
    // For now, return null as preview data fetching needs proper implementation
    return null;
  } catch (error) {
    console.error('Error fetching preview data:', error);
    return null;
  }
}

/**
 * Get design library data
 */
export async function getDesignLibraryData(previewData: unknown) {
  try {
    // For now, return null as design library data fetching needs proper implementation
    return null;
  } catch (error) {
    console.error('Error fetching design library data:', error);
    return null;
  }
}
