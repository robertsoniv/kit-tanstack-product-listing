/**
 * Preview mode utilities for TanStack application
 */
import {
  detectPreviewContext,
  createPreviewUrl,
  type PreviewContext,
} from '@sitecore-content-sdk/tanstack';

/**
 * Detects preview mode from the current request
 * @param request - The incoming request (or current URL if in browser)
 * @returns PreviewContext object
 */
export function getPreviewContext(request?: Request): PreviewContext {
  if (typeof window !== 'undefined' && !request) {
    // Browser environment - create a mock request from current URL
    const mockRequest = new Request(window.location.href);
    return detectPreviewContext(mockRequest);
  }

  if (request) {
    return detectPreviewContext(request);
  }

  return { isPreview: false };
}

/**
 * Creates a preview URL for a given path
 * @param path - The path to create preview URL for
 * @param previewContext - Preview context parameters
 * @returns URL string with preview parameters
 */
export function createPreviewUrlForPath(
  path: string,
  previewContext: Partial<PreviewContext> = {}
): string {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${path}`
      : `https://localhost:3000${path}`;

  return createPreviewUrl(baseUrl, {
    isPreview: true,
    ...previewContext,
  });
}

/**
 * Creates a Sitecore item preview URL
 * @param path - The path to preview
 * @param itemId - Sitecore item ID
 * @param site - Site name (optional)
 * @param language - Language (optional)
 * @returns URL string with Sitecore preview parameters
 */
export function createSitecorePreviewUrl(
  path: string,
  itemId: string,
  site?: string,
  language?: string
): string {
  return createPreviewUrlForPath(path, {
    previewItemId: itemId,
    previewSite: site,
    previewLanguage: language,
  });
}

/**
 * Checks if the current page is in preview mode
 * @returns boolean indicating if in preview mode
 */
export function isPreviewMode(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const url = new URL(window.location.href);
  return !!(
    url.searchParams.get('preview') === 'true' ||
    url.searchParams.get('sc_preview') === 'true' ||
    url.searchParams.get('sc_itemid') ||
    url.searchParams.get('__prerender_bypass') ||
    url.searchParams.get('__next_preview_data')
  );
}

/**
 * Gets preview parameters from the current URL
 * @returns object with preview parameters
 */
export function getPreviewParams(): {
  isPreview: boolean;
  itemId?: string;
  site?: string;
  language?: string;
  token?: string;
} {
  if (typeof window === 'undefined') {
    return { isPreview: false };
  }

  const url = new URL(window.location.href);
  const searchParams = url.searchParams;

  return {
    isPreview: isPreviewMode(),
    itemId: searchParams.get('sc_itemid') || undefined,
    site: searchParams.get('sc_site') || undefined,
    language: searchParams.get('sc_lang') || undefined,
    token: searchParams.get('preview_token') || undefined,
  };
}
