#!/usr/bin/env tsx

/**
 * Script to generate .sitecore/sites.json for TanStack project
 * This script fetches site information from Sitecore and creates the sites.json file
 */

import { generateSites } from '@sitecore-content-sdk/tanstack';
import scConfig from '../sitecore.config';

async function main() {
  try {
    console.log('🚀 Generating sites.json...');
    
    const generate = generateSites({
      scConfig,
      destinationPath: '.sitecore/sites.json'
    });
    
    await generate();
    
    console.log('✅ Successfully generated .sitecore/sites.json');
  } catch (error) {
    console.error('❌ Failed to generate sites.json:', error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
}

main();
