import React, { type JSX, useEffect } from 'react';
import * as FEAAS from '@sitecore-feaas/clientside/react';
import * as Events from '@sitecore-cloudsdk/events/browser';
import '@sitecore/components/context';
import config from 'sitecore.config';
import { LayoutServicePageState } from '@sitecore-content-sdk/tanstack';
import { useSitecore } from '@sitecore-content-sdk/tanstack';
/**
 * This is an out-of-box bundler for External components (BYOC) (see Sitecore documentation for more details)
 * It enables registering components in client-only or SSR/hybrid contexts
 * It's recommended to not modify this file - please add BYOC imports in corresponding index.*.ts files instead
 */

// Simple client-side component loader for BYOC components
const ClientBundle = () => {
  useEffect(() => {
    // Import client-side components only on the client
    if (typeof window !== 'undefined') {
      import('./index.client');
    }
  }, []);

  return null; // This component doesn't render anything visible
};

// Register client-side BYOC components
FEAAS.enableNextClientsideComponents(() => ClientBundle, ClientBundle);

// Import your hybrid (server rendering with client hydration) components via index.hybrid.ts
import './index.hybrid';

const BYOCInit = (): JSX.Element | null => {
  const { page } = useSitecore();
  const { pageState } = page.layout.sitecore.context;

  // Set context properties to be available within BYOC components
  FEAAS.setContextProperties({
    sitecoreEdgeUrl: config.api.edge?.edgeUrl,
    sitecoreEdgeContextId: config.api.edge?.contextId,
    pageState: pageState || LayoutServicePageState.Normal,
    siteName: page.siteName || config.defaultSite,
    eventsSDK: Events,
  });

  return <FEAAS.ExternalComponentBundle />;
};

export default BYOCInit;
