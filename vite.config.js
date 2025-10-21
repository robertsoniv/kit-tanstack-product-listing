import { resolve } from 'path';
import { defineConfig } from 'vite';
import tsConfigPaths from 'vite-tsconfig-paths'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

/**
 * @type {import('vite').UserConfig}
 */
export default defineConfig({  
  // Environment variables prefix (equivalent to NEXT_PUBLIC_)
  envPrefix: 'VITE_',

  // React plugin with strict mode equivalent
  plugins: [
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
    // Custom rollup options (equivalent to webpack customization)
    rollupOptions: {
      // Note: The webpack component-props-loader functionality would need to be
      // handled differently in Vite - this might require a custom plugin
      external: (id) => {
        // Handle externals similar to Next.js webpack externals
        return id.includes('node_modules');
      },
    },
  },

  // Define global constants
  define: {
    // Make process.env available in client code (for compatibility)
    'process.env': 'import.meta.env',
  },
});
