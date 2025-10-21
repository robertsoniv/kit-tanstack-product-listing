import { SiteMetadataProps } from '@/components/site-metadata/site-metadata.props';
import { NoDataFallback } from '@/utils/NoDataFallback';

export const Default: React.FC<SiteMetadataProps> = (props) => {
  const { fields } = props;
  const title = fields.metadataTitle?.value || fields.title?.value;
  const keywords = fields.metadataKeywords?.value || '';
  const description = fields.metadataDescription?.value || '';
  
  if (fields) {
    // Return head data instead of JSX with Helmet
    return {
      title,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        ...(keywords.length ? [{ name: 'keywords', content: fields.metadataKeywords?.value }] : []),
        ...(description.length ? [{ name: 'description', content: fields.metadataDescription?.value }] : []),
      ],
      links: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      ],
    };
  }
  return <NoDataFallback componentName="Site Metadata" />;
};
