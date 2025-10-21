import config from './sitecore.config';
import { defineCliConfig } from '@sitecore-content-sdk/tanstack/config-cli';
import { generateSites, generateMetadata } from '@sitecore-content-sdk/tanstack/tools';

export default defineCliConfig({
  build: {
    commands: [
      generateMetadata(),
      generateSites({
        scConfig: config,
      }),
    ],
  },
  componentMap: {
    paths: ['src/components'],
    // Exclude content-sdk auxillary components, dev files, props files, and utility files
    exclude: [
      'src/components/content-sdk/*',
      'src/components/ui/*',
      'src/components/lib/*',
      '**/*.dev.tsx',
      '**/*.props.tsx',
      '**/*.props.ts',
      '**/*-props.tsx',
      '**/*-props.ts',
      '**/*.util.ts',
      '**/*.util.tsx',
      '**/*.dictionary.ts',
      '**/*.dictionary.tsx',
      '**/*.context.ts',
      '**/*.context.tsx',
      '**/utils.ts',
      '**/utils.tsx',
      '**/nextImageSrc.dev.tsx',
      '**/nextImageSrc.dev.ts',
    ],
  },
});
