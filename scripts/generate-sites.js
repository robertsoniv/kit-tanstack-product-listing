#!/usr/bin/env node

/**
 * Script to generate .sitecore/sites.json for TanStack project
 * This script fetches site information from Sitecore and creates the sites.json file
 */

const { generateSites } = require('@sitecore-content-sdk/tanstack');
const scConfig = require('../sitecore.config.ts').default;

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
    console.error('❌ Failed to generate sites.json:', error.message);
    process.exit(1);
  }
}

main();
