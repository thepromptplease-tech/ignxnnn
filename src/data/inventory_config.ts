/**
 * --- INVENTORY CONTROL PANEL ---
 * 
 * HOW TO ADD A NEW CATEGORY:
 * 1. Copy the "TEMPLATE" block below.
 * 2. Paste it inside the INVENTORY_CONFIG object.
 * 3. Change the Key (e.g., GAMING), name, prefix, and counts.
 * 
 * EXAMPLE:
 * GAMING: {
 *   name: 'Gaming',
 *   prefix: 'GAME',      -> Generates GAMELIG001, GAMEDES001
 *   lighterCount: 20,    -> 20 Lighters
 *   designCount: 20,     -> 20 Designs
 *   description: '...'
 * },
 */

export const INVENTORY_CONFIG = {
  TYPOGRAPHY: {
    name: 'Typography',
    prefix: 'TYPO',
    lighterCount: 54, // Generates TYPOLIG001 to TYPOLIG050
    designCount: 50,  // Generates TYPODES001 to TYPODES050
    description: 'Bold and expressive typography design, perfect for making a statement.'
  },
  ANIME: {
    name: 'Anime',
    prefix: 'ANIM',
    lighterCount: 0,
    designCount: 50,
    description: 'Exclusive anime art collection featuring iconic character styles.'
  },
  PHOTOS: {
    name: 'Photos',
    prefix: 'PHOT',
    lighterCount: 00,
    designCount: 50,
    description: 'High-resolution cinematic photography captured in stunning detail.'
  },
  MINIMALIST: {
    name: 'Minimalist',
    prefix: 'MINI',
    lighterCount: 0,
    designCount: 50,
    description: 'Clean, simple, and elegant designs for the modern aesthetic.'
  },
  ABSTRACT: {
    name: 'Abstract',
    prefix: 'ABST',
    lighterCount: 0,
    designCount: 50,
    description: 'Unique abstract patterns and shapes for a distinct look.'
  },
  ARTISTIC: {
    name: 'Artistic',
    prefix: 'ARTI',
    lighterCount: 0,
    designCount: 50,
    description: 'Complex and beautiful artistic illustrations and patterns.'
  },
  POSTERS: {
    name: 'Posters',
    prefix: 'POST',
    lighterCount: 0,
    designCount: 50,
    description: 'Vintage and modern poster art styles adapted for your wrap.'
  },
  // --- PASTE NEW CATEGORIES BELOW THIS LINE ---

  /* 
  GAMING: {
    name: 'Gaming',
    prefix: 'GAME',
    lighterCount: 10,
    designCount: 10,
    description: 'Retro and modern gaming inspired wraps.'
  },
  */
};

export type CategoryKey = keyof typeof INVENTORY_CONFIG;