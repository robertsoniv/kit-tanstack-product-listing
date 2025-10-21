import React, { JSX } from 'react';
import { usePreview, PreviewOnly, NormalOnly } from '@sitecore-content-sdk/tanstack';
import { isPreviewMode, getPreviewParams } from '../utils/preview';

/**
 * Component that shows preview mode indicator
 */
export const PreviewIndicator: React.FC = (): JSX.Element => {
  const { isPreview, previewContext } = usePreview();
  const previewParams = getPreviewParams();

  if (!isPreview) {
    return <></>;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-yellow-500 text-black p-2 text-center text-sm font-medium z-50">
      <div className="flex items-center justify-center gap-4">
        <span>🔍 Preview Mode Active</span>
        {previewContext.previewItemId && (
          <span>Item: {previewContext.previewItemId}</span>
        )}
        {previewContext.previewSite && (
          <span>Site: {previewContext.previewSite}</span>
        )}
        {previewContext.previewLanguage && (
          <span>Language: {previewContext.previewLanguage}</span>
        )}
      </div>
    </div>
  );
};

/**
 * Component that shows content only in preview mode
 */
export const PreviewContent: React.FC<{ children: React.ReactNode }> = ({ children }): JSX.Element => {
  return (
    <PreviewOnly fallback={null}>
      <div className="border-2 border-dashed border-yellow-500 p-4 m-4 bg-yellow-50">
        <div className="text-yellow-700 font-medium mb-2">Preview Content</div>
        {children}
      </div>
    </PreviewOnly>
  );
};

/**
 * Component that shows content only in normal mode
 */
export const NormalContent: React.FC<{ children: React.ReactNode }> = ({ children }): JSX.Element => {
  return (
    <NormalOnly fallback={null}>
      {children}
    </NormalOnly>
  );
};

/**
 * Component that shows different content based on preview mode
 */
export const ConditionalContent: React.FC<{
  previewContent: React.ReactNode;
  normalContent: React.ReactNode;
}> = ({ previewContent, normalContent }): JSX.Element => {
  const isPreview = isPreviewMode();
  
  return (
    <>
      {isPreview ? previewContent : normalContent}
    </>
  );
};
