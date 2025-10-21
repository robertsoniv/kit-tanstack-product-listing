import { LayoutServiceData, HTMLLink } from '@sitecore-content-sdk/tanstack';
import { SitecoreClient } from '@sitecore-content-sdk/core/client';
import scConfig from 'sitecore.config';

/**
 * Function to return head links data for Sitecore styles
 */
const SitecoreStyles = ({
  layoutData,
  enableStyles,
  enableThemes,
}: {
  layoutData: LayoutServiceData;
  enableStyles?: boolean;
  enableThemes?: boolean;
}) => {
  const client = new SitecoreClient(scConfig);
  const headLinks = client.getHeadLinks(layoutData, { enableStyles, enableThemes });

  if (headLinks.length === 0) {
    return null;
  }

  // Return links data instead of JSX with Helmet
  return {
    links: headLinks.map(({ rel, href }: HTMLLink) => ({
      rel,
      href,
    })),
  };
};

export default SitecoreStyles;
