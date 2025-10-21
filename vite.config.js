import { resolve } from 'path';
import { defineConfig } from 'vite';
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * @type {import('vite').UserConfig}
 */
export default defineConfig({  
  // Environment variables prefix (equivalent to NEXT_PUBLIC_)
  envPrefix: 'VITE_',

  // React plugin with strict mode equivalent
  plugins: [
    tailwindcss(),
    tsConfigPaths(),
    tanstackStart(),
    // react's vite plugin must come after start's vite plugin
    viteReact(),
  ],

  // Path resolution and aliases
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      // SASS aliases (equivalent to sassOptions.importer)
      '@sass': resolve(__dirname, './src/assets/sass'),
      '@fontawesome': resolve(__dirname, './node_modules/font-awesome'),
    },
    dedupe: ['react', 'react-dom', '@sitecore-feaas/clientside', '@sitecore-cloudsdk/core', '@sitecore-cloudsdk/events'],
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
  },

  // Optimize dependencies for proper CommonJS handling
  optimizeDeps: {
    include: [
      '@sitecore-content-sdk/core',
      '@sitecore-content-sdk/react',
      '@sitecore-content-sdk/tanstack',
    ],
  },

  // SSR configuration for linked packages
  ssr: {
    noExternal: [
      '@sitecore-content-sdk/tanstack',
      '@sitecore-content-sdk/core',
      '@sitecore-content-sdk/react',
      '@sitecore-cloudsdk/core',
      '@sitecore-cloudsdk/events',
      '@sitecore-cloudsdk/utils',
      '@sitecore-cloudsdk/personalize',
      '@sitecore-cloudsdk/core/layout',
      '@sitecore-cloudsdk/core/client',
      '@sitecore-cloudsdk/core/server',
      '@sitecore-cloudsdk/core/browser',
      '@sitecore-cloudsdk/core/utils',
      '@sitecore-cloudsdk/core/personalize',
      '@sitecore-cloudsdk/core/lazy',
    ],
  },

  // CSS preprocessing (equivalent to sassOptions)
  css: {
    preprocessorOptions: {
      sass: {
        // temporary measure until new versions of bootstrap and font-awesome released
        quietDeps: true,
        silenceDeprecations: ['import', 'legacy-js-api'],
      },
    },
  },

  // Development server configuration
  server: {
    port: 3000,
    // Headers (equivalent to Next.js headers() function)
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
    // Proxy routes (equivalent to Next.js rewrites() function)
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },

  // Build configuration (merged from both build sections)
  build: {
    outDir: process.env.VITE_DIST_DIR || 'dist',
  },

  // Define global constants
  define: {
    // Make process.env available in client code (for compatibility)
    'process.env': 'import.meta.env',
  },
});
