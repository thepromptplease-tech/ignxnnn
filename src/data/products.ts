import { Product } from '../types';
import { INVENTORY_CONFIG } from './inventory_config';
import { APP_CONFIG } from '../config';

/**
 * LIGHTERS GENERATOR
 * 
 * This file automatically generates the list of Lighters based on the 
 * counts specified in 'data/inventory_config.ts'.
 * 
 * LOGIC UPDATE: Interleaves products (Cat1-001, Cat2-001, Cat3-001...) 
 * so the Explore page has variety by default.
 * 
 * ID FORMAT: [PREFIX]LIG[NUMBER] -> e.g. TYPOLIG001
 * IMAGE PATH: /[PREFIX]LIG[NUMBER].png
 */

const generateLighters = (): Product[] => {
  let allProducts: Product[] = [];
  const categories = Object.values(INVENTORY_CONFIG);
  
  // Find the maximum number of items in any single category to determine loop length
  const maxCount = Math.max(...categories.map(c => c.lighterCount));

  // Loop through indices 1 to max
  for (let i = 1; i <= maxCount; i++) {
    // For each index, pick one item from EACH category (if it exists)
    categories.forEach(config => {
      if (i <= config.lighterCount) {
        // Format number to 001, 002, etc.
        const num = i.toString().padStart(3, '0');
        
        // Construct ID: TYPOLIG001
        const id = `${config.prefix}LIG${num}`;
        
        // Construct Image Path: /TYPOLIG001.png
        const image = `/${id}.png`;

        allProducts.push({
          id: id,
          name: `${config.name} Lighter #${num}`, // Generic name
          image: image,
          price: APP_CONFIG.PRICING.SINGLE_UNIT,
          category: config.name,
          description: config.description
        });
      }
    });
  }

  return allProducts;
};

export const products: Product[] = generateLighters();