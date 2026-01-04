export const APP_CONFIG = {
  // --- SETTINGS ---
  
  // Set this to 'false' to hide the Designs page (shows "Under Construction").
  // Set this to 'true' to show the designs.
  ENABLE_DESIGNS_PAGE: true, 

  // --- FEATURE FLAGS (NEW) ---
  // Toggle these to 'true' to enable the new features on the Product Page & Customize Page.
  FEATURES: {
    ENABLE_PDF_PURCHASE: true,          // Allow users to buy the wrap pattern as PDF
    ENABLE_PREMIUM_Z_STYLE: false,      // Enable Metal Z-Style Lighter Base
    ENABLE_ELECTRIC_ARC: false,         // Enable Electric Arc Lighter Base
    ENABLE_CLIPPER_STYLE: false,        // Enable Clipper Style Lighter Base
  },

  // --- PRICING CONTROL PANEL ---
  // Change these numbers to update prices throughout the app instantly.
  PRICING: {
    SINGLE_UNIT: 69,        // Price for 1 Lighter
    BUNDLE_2: 126,          // Total price for 2 Lighters
    BUNDLE_3: 153,          // Total price for 3 Lighters
    BULK_UNIT: 49,          // Price per lighter if buying 4 or more
    
    PDF_UNIT: 39,           // Price for PDF Pattern (Digital)
    PDF_BUNDLE_2_PERCENT: 10, // 10% off for 2 PDFs
    PDF_BUNDLE_3_PERCENT: 25, // 25% off for 3+ PDFs
    
    DELIVERY: 49,           // Flat shipping fee
    CUSTOMIZATION_ADDON: 20, // Extra cost per unit for customization toggle in cart
    CUSTOM_SERVICE_PRICE: 89, // Price for "Design Your Own" service (Customize page)
    CUSTOM_SERVICE_MSRP: 139  // Crossed out price for "Design Your Own" service
  }
};