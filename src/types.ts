export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string; // Changed to string to allow dynamic categories from config
  description: string;
}

export type ProductType = 'PHYSICAL' | 'DIGITAL';

export interface CartItem extends Product {
  quantity: number;
  isCustomized: boolean;
  productType: ProductType; // New: Distinguish between Lighter and PDF
  baseModel: string;        // New: Which hardware model (e.g., 'Disposable', 'Z-Style')
  customization?: {
    text?: string;
    image?: string; // base64 or url
  };
}

export enum CustomizationMode {
  TEXT = 'TEXT',
  UPLOAD = 'UPLOAD',
}

export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';

export interface InventoryData {
  [productId: string]: StockStatus;
}