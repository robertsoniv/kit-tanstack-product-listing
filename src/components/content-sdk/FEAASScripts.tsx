import * as FEAAS from '@sitecore-feaas/clientside/react';
import { JSX } from 'react';
// Element implementations for Sitecore Component Builder can be overriden here

const FEAASScripts = (): JSX.Element => {
  // Register standard img element to be used in Component Builder.
  // For TanStack, we use standard img elements with proper attributes
  FEAAS.setElementImplementation('img', (attributes: Record<string, string>) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { children, src, alt, ...imgAttributes } = attributes;
    return <img src={src} alt={alt} loading="lazy" decoding="async" {...imgAttributes} />;
  });

  return <></>;
};

export default FEAASScripts;
