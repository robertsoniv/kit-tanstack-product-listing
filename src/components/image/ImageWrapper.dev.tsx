import { useContext } from 'react';
import { cn } from '@/lib/utils';
import {
  ImageField,
  Image as ContentSdkImage,
  TanstackImage,
  useSitecore,
} from '@sitecore-content-sdk/tanstack';
import { ImageOptimizationContext } from '@/components/image/image-optimization.context';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

type ImageWrapperProps = {
  image?: ImageField;
  className?: string;
  priority?: boolean;
  sizes?: string;
  blurDataURL?: string;
  alt?: string;
  wrapperClass?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export const Default: React.FC<ImageWrapperProps> = (props) => {
  const { image, className, wrapperClass, sizes, ...rest } = props;
  const { page } = useSitecore();
  const { isEditing, isPreview } = page.mode;

  const { unoptimized } = useContext(ImageOptimizationContext);
  const ref = useRef(null);
  const inView = useInView(ref);

  if (!isEditing && !image?.value?.src) {
    console.debug('image not found', image);
    return <></>;
  }

  const imageSrc = image?.value?.src ? image?.value?.src : '';
  const isSvg = imageSrc.includes('.svg');
  // if  unoptimized || svg || external
  const isUnoptimized =
    unoptimized ||
    isSvg ||
    (imageSrc.startsWith('https://') &&
      (typeof window !== 'undefined' ? !imageSrc.includes(window.location.hostname) : false));

  const isPicsumImage = imageSrc.includes('picsum.photos');

  return (
    <div className={cn('image-container', wrapperClass)}>
      {isEditing || isPreview || isSvg ? (
        <ContentSdkImage field={image} className={className} />
      ) : (
        <TanstackImage
          key={image?.value?.src}
          field={image}
          className={className}
          loading={inView ? 'eager' : 'lazy'}
          {...rest}
        />
      )}
    </div>
  );
};
