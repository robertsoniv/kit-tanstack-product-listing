/**
 * This Layout is needed for Starter Kit.
 */
import React, { type JSX } from 'react';
import {
  Placeholder,
  Field,
  DesignLibrary,
  ImageField,
  Page,
} from '@sitecore-content-sdk/tanstack';
import Scripts from 'src/Scripts';
// SpeedInsights removed for TanStack compatibility
// Can be replaced with TanStack-compatible analytics if needed
import { ThemeProvider } from '@/components/theme-provider/theme-provider.dev';
import { VideoProvider } from './contexts/VideoContext';
import './assets/fonts/fonts.css';

// Font configuration for TanStack
// Fonts are loaded via CSS imports in fonts.css and applied through CSS variables

// tailwindcss-safelist
// !py-4
// !pt-0
// !py-0
// bg-muted
// bg-black
// bg-gradient
// bg-gradient-secondary
// text-primary
// multipromo-1_1
// multipromo-2_3
// multipromo-3_2

interface LayoutProps {
  page: Page;
}

interface RouteFields {
  [key: string]: unknown;
  metadataTitle?: Field;
  metadataKeywords?: Field;
  pageTitle?: Field;
  metadataDescription?: Field;
  pageSummary?: Field;
  ogTitle?: Field;
  ogDescription?: Field;
  ogImage?: ImageField;
  thumbnailImage?: ImageField;
}

/**
 * Helper function to generate head data from page fields
 */
export const getPageHeadData = (page: Page) => {
  const { route } = page.layout.sitecore;
  const fields = route?.fields as RouteFields;

  const metaTitle =
    fields?.metadataTitle?.value?.toString() || fields?.pageTitle?.value?.toString() || 'Page';
  const metaDescription =
    fields?.metadataDescription?.value?.toString() || fields?.pageSummary?.value?.toString() || '';
  const metaKeywords = fields?.metadataKeywords?.value?.toString() || '';
  const ogTitle =
    fields?.ogTitle?.value?.toString() ||
    fields?.metadataTitle?.value?.toString() ||
    fields?.pageTitle?.value?.toString() ||
    'Page';
  const ogImage = fields?.ogImage?.value?.src || fields?.thumbnailImage?.value?.src;
  const ogDescription =
    fields?.ogDescription?.value?.toString() ||
    fields?.metadataDescription?.value?.toString() ||
    fields?.pageSummary?.value?.toString() ||
    '';

  return {
    title: metaTitle,
    meta: [
      ...(metaDescription ? [{ name: 'description', content: metaDescription }] : []),
      ...(metaKeywords ? [{ name: 'keywords', content: metaKeywords }] : []),
      ...(ogTitle ? [{ property: 'og:title', content: ogTitle }] : []),
      ...(ogDescription ? [{ property: 'og:description', content: ogDescription }] : []),
      ...(ogImage ? [{ property: 'og:image', content: ogImage }] : []),
    ],
    links: [
      { rel: 'preconnect', href: 'https://edge-platform.sitecorecloud.io' },
      { rel: 'icon', href: '/favicon.ico' },
    ],
  };
};

const Layout = ({ page }: LayoutProps): JSX.Element => {
  const { layout } = page;
  const { route } = layout.sitecore;
  const { isEditing } = page.mode;
  const isPartialDesignEditing = route?.templateName === 'Partial Design';
  const mainClassPartialDesignEditing = isPartialDesignEditing ? 'partial-editing-mode' : '';
  const mainClassPageEditing = isEditing ? 'editing-mode' : 'prod-mode';
  const classNamesMain = `${mainClassPageEditing} ${mainClassPartialDesignEditing} main-layout`;

  return (
    <>
      <Scripts />
      <VideoProvider>
        {/* root placeholder for the app, which we add components to using route data */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className={`min-h-screen flex flex-col ${classNamesMain}`}>
            {page.mode.isDesignLibrary ? (
              <DesignLibrary />
            ) : (
              <>
                <header
                  className={`sticky ${isEditing ? 'lg:relative' : 'lg:fixed'} top-0 left-0 right-0 -mb-[38px] lg:mb-0 z-50`}
                >
                  <div id="header">
                    {route && <Placeholder name="headless-header" rendering={route} />}
                  </div>
                </header>
                <main>
                  <div id="content">
                    {route && <Placeholder name="headless-main" rendering={route} />}
                  </div>
                </main>
                <footer>
                  <div id="footer">
                    {route && <Placeholder name="headless-footer" rendering={route} />}
                  </div>
                </footer>
              </>
            )}
          </div>
        </ThemeProvider>
      </VideoProvider>
    </>
  );
};

export default Layout;
