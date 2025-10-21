// Below are built-in components that are available in the app, it's recommended to keep them as is
import { BYOCWrapper, TanstackContentSdkComponent, FEaaSWrapper } from '@sitecore-content-sdk/tanstack';
import { Form } from '@sitecore-content-sdk/tanstack';
// end of built-in components

import * as PreviewIndicator from 'src/components/PreviewIndicator';
import * as Video from 'src/components/video/Video';
import * as VerticalImageAccordion from 'src/components/vertical-image-accordion/VerticalImageAccordion';
import * as TopicListing from 'src/components/topic-listing/TopicListing';
import * as TextBanner from 'src/components/text-banner/TextBanner';
import * as TestimonialCarouselItem from 'src/components/testimonial-carousel/TestimonialCarouselItem';
import * as TestimonialCarousel from 'src/components/testimonial-carousel/TestimonialCarousel';
import * as Title from 'src/components/sxa/Title';
import * as RowSplitter from 'src/components/sxa/RowSplitter';
import * as RichText from 'src/components/sxa/RichText';
import * as Promo from 'src/components/sxa/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/sxa/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/sxa/PageContent';
import * as Navigation from 'src/components/sxa/Navigation';
import * as LinkList from 'src/components/sxa/LinkList';
import * as Image from 'src/components/sxa/Image';
import * as ContentBlock from 'src/components/sxa/ContentBlock';
import * as Container from 'src/components/sxa/Container';
import * as ColumnSplitter from 'src/components/sxa/ColumnSplitter';
import * as SubscriptionBanner from 'src/components/subscription-banner/SubscriptionBanner';
import * as SubmissionForm from 'src/components/submission-form/SubmissionForm';
import * as SiteMetadata from 'src/components/site-metadata/SiteMetadata';
import * as SecondaryNavigation from 'src/components/secondary-navigation/SecondaryNavigation';
import * as RichTextBlock from 'src/components/rich-text-block/RichTextBlock';
import * as PromoImage from 'src/components/promo-image/PromoImage';
import * as PromoBlock from 'src/components/promo-block/PromoBlock';
import * as PromoAnimated from 'src/components/promo-animated/PromoAnimated';
import * as ProductListing from 'src/components/product-listing/ProductListing';
import * as PageHeader from 'src/components/page-header/PageHeader';
import * as MultiPromoTabs from 'src/components/multi-promo-tabs/MultiPromoTabs';
import * as MultiPromo from 'src/components/multi-promo/MultiPromo';
import * as meteors from 'src/components/magicui/meteors';
import * as LogoTabs from 'src/components/logo-tabs/LogoTabs';
import * as LogoItem from 'src/components/logo-tabs/LogoItem';
import * as LocationSearch from 'src/components/location-search/LocationSearch';
import * as ImageGallery from 'src/components/image-gallery/ImageGallery';
import * as ImageCarousel from 'src/components/image-carousel/ImageCarousel';
import * as ImageBlock from 'src/components/image/ImageBlock';
import * as Icon from 'src/components/icon/Icon';
import * as Hero from 'src/components/hero/Hero';
import * as GlobalHeader from 'src/components/global-header/GlobalHeader';
import * as GlobalFooter from 'src/components/global-footer/GlobalFooter';
import * as CtaBanner from 'src/components/cta-banner/CtaBanner';
import * as ContentSdkRichText from 'src/components/content-sdk-rich-text/ContentSdkRichText';
import * as ContainerFullWidth from 'src/components/container/container-full-width/ContainerFullWidth';
import * as ContainerFullBleed from 'src/components/container/container-full-bleed/ContainerFullBleed';
import * as Container7030 from 'src/components/container/container-7030/Container7030';
import * as Container70 from 'src/components/container/container-70/Container70';
import * as Container6321 from 'src/components/container/container-6321/Container6321';
import * as Container6040 from 'src/components/container/container-6040/Container6040';
import * as Container5050 from 'src/components/container/container-5050/Container5050';
import * as Container4060 from 'src/components/container/container-4060/Container4060';
import * as Container3070 from 'src/components/container/container-3070/Container3070';
import * as Container303030 from 'src/components/container/container-303030/Container303030';
import * as Container25252525 from 'src/components/container/container-25252525/Container25252525';
import * as Testimonials from 'src/components/component-library/Testimonials';
import * as TeamSection from 'src/components/component-library/TeamSection';
import * as StatsSection from 'src/components/component-library/StatsSection';
import * as ProductsSection from 'src/components/component-library/ProductsSection';
import * as PlaceholderTabs from 'src/components/component-library/PlaceholderTabs';
import * as NewsletterSection from 'src/components/component-library/NewsletterSection';
import * as logocloud from 'src/components/component-library/logo-cloud';
import * as Header from 'src/components/component-library/Header';
import * as FeaturesSection from 'src/components/component-library/FeaturesSection';
import * as FAQ from 'src/components/component-library/FAQ';
import * as ContactSection from 'src/components/component-library/ContactSection';
import * as CallToAction from 'src/components/component-library/CallToAction';
import * as Carousel from 'src/components/carousel/Carousel';
import * as ButtonComponent from 'src/components/button-component/ButtonComponent';
import * as Breadcrumbs from 'src/components/breadcrumbs/Breadcrumbs';
import * as ArticleHeader from 'src/components/article-header/ArticleHeader';
import * as AccordionBlock from 'src/components/accordion-block/AccordionBlock';


export const componentMap = new Map<string, TanstackContentSdkComponent>([
  ['BYOCWrapper', BYOCWrapper],
  ['FEaaSWrapper', FEaaSWrapper],
  ['Form', Form],
  ['PreviewIndicator', PreviewIndicator],
  ['Video', Video],
  ['VerticalImageAccordion', VerticalImageAccordion],
  ['TopicListing', TopicListing],
  ['TextBanner', TextBanner],
  ['TestimonialCarouselItem', TestimonialCarouselItem],
  ['TestimonialCarousel', TestimonialCarousel],
  ['Title', Title],
  ['RowSplitter', RowSplitter],
  ['RichText', RichText],
  ['Promo', Promo],
  ['PartialDesignDynamicPlaceholder', PartialDesignDynamicPlaceholder],
  ['PageContent', PageContent],
  ['Navigation', Navigation],
  ['LinkList', LinkList],
  ['Image', Image],
  ['ContentBlock', ContentBlock],
  ['Container', Container],
  ['ColumnSplitter', ColumnSplitter],
  ['SubscriptionBanner', SubscriptionBanner],
  ['SubmissionForm', SubmissionForm],
  ['SiteMetadata', SiteMetadata],
  ['SecondaryNavigation', SecondaryNavigation],
  ['RichTextBlock', RichTextBlock],
  ['PromoImage', PromoImage],
  ['PromoBlock', PromoBlock],
  ['PromoAnimated', PromoAnimated],
  ['ProductListing', ProductListing],
  ['PageHeader', PageHeader],
  ['MultiPromoTabs', MultiPromoTabs],
  ['MultiPromo', MultiPromo],
  ['meteors', meteors],
  ['LogoTabs', LogoTabs],
  ['LogoItem', LogoItem],
  ['LocationSearch', LocationSearch],
  ['ImageGallery', ImageGallery],
  ['ImageCarousel', ImageCarousel],
  ['ImageBlock', ImageBlock],
  ['Icon', Icon],
  ['Hero', Hero],
  ['GlobalHeader', GlobalHeader],
  ['GlobalFooter', GlobalFooter],
  ['CtaBanner', CtaBanner],
  ['ContentSdkRichText', ContentSdkRichText],
  ['ContainerFullWidth', ContainerFullWidth],
  ['ContainerFullBleed', ContainerFullBleed],
  ['Container7030', Container7030],
  ['Container70', Container70],
  ['Container6321', Container6321],
  ['Container6040', Container6040],
  ['Container5050', Container5050],
  ['Container4060', Container4060],
  ['Container3070', Container3070],
  ['Container303030', Container303030],
  ['Container25252525', Container25252525],
  ['Testimonials', Testimonials],
  ['TeamSection', TeamSection],
  ['StatsSection', StatsSection],
  ['ProductsSection', ProductsSection],
  ['PlaceholderTabs', PlaceholderTabs],
  ['NewsletterSection', NewsletterSection],
  ['logocloud', logocloud],
  ['Header', Header],
  ['FeaturesSection', FeaturesSection],
  ['FAQ', FAQ],
  ['ContactSection', ContactSection],
  ['CallToAction', CallToAction],
  ['Carousel', Carousel],
  ['ButtonComponent', ButtonComponent],
  ['Breadcrumbs', Breadcrumbs],
  ['ArticleHeader', ArticleHeader],
  ['AccordionBlock', AccordionBlock],
]);

export default componentMap;
