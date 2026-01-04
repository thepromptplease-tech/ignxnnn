import { Product } from '../types';
import { INVENTORY_CONFIG } from './inventory_config';
import { APP_CONFIG } from '../config';

/**
 * DESIGNS GENERATOR
 * 
 * This file automatically generates the list of Designs based on the 
 * counts specified in 'data/inventory_config.ts'.
 * 
 * LOGIC UPDATE: Interleaves designs (Cat1-001, Cat2-001...) 
 * so the gallery has variety by default.
 * 
 * ID FORMAT: [PREFIX]DES[NUMBER] -> e.g. TYPODES001
 * IMAGE PATH: /[PREFIX]DES[NUMBER].png
 */

const generateDesigns = (): Product[] => {
  let allDesigns: Product[] = [];
  const categories = Object.values(INVENTORY_CONFIG);

  // Find the maximum number of items in any single category
  const maxCount = Math.max(...categories.map(c => c.designCount));

  // Loop through indices 1 to max
  for (let i = 1; i <= maxCount; i++) {
    // For each index, pick one item from EACH category
    categories.forEach(config => {
      if (i <= config.designCount) {
        // Format number to 001, 002, etc.
        const num = i.toString().padStart(3, '0');
        
        // Construct ID: TYPODES001
        const id = `${config.prefix}DES${num}`;
        
        // Construct Image Path: /TYPODES001.png
        const image = `/${id}.png`;

        allDesigns.push({
          id: id,
          name: `${config.name} Design #${num}`,
          image: image,
          price: APP_CONFIG.PRICING.SINGLE_UNIT,
          category: config.name,
          description: config.description
        });
      }
    });
  }

  return allDesigns;
};

export const designs: Product[] = generateDesigns();