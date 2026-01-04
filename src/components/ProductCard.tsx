import React from 'react';
import { Product, StockStatus } from '../types';
import { ShoppingCart, Heart, Share2, Check } from 'lucide-react';
import { Link } from '../App';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onCustomize?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  stockStatus?: StockStatus;
  isSaved?: boolean;
  onToggleSaved?: (id: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  stockStatus = 'IN_STOCK',
  isSaved = false,
  onToggleSaved 
}) => {
  const isOutOfStock = stockStatus === 'OUT_OF_STOCK';
  const [justShared, setJustShared] = React.useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/#/product/${product.id}`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: `IGNXN - ${product.id}`,
          text: 'Check out this lighter design!',
          url: url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setJustShared(true);
        setTimeout(() => setJustShared(false), 2000);
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleSaved) {
      onToggleSaved(product.id);
    }
  };

  return (
    <div className={`bg-white rounded-3xl p-4 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200 group relative border border-transparent hover:border-gray-100 flex flex-col h-full ${isOutOfStock ? 'opacity-75 grayscale-[0.5]' : ''}`}>
      
      {/* Soft Background Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl group-hover:bg-brand-orange/10 transition-colors"></div>

      {/* Floating Actions */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
         <button 
           onClick={handleSave}
           className={`w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all duration-300 ${
             isSaved 
               ? 'bg-brand-red text-white' 
               : 'bg-white text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
           }`}
           title={isSaved ? "Remove from Saved" : "Save to Wishlist"}
         >
            <Heart size={14} fill={isSaved ? "currentColor" : "none"} />
         </button>
      </div>

      {/* Image Area */}
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] mb-4 rounded-2xl overflow-hidden bg-gray-50/50">
        <img 
          src={product.image} 
          alt={product.id} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 items-start z-10">
          {stockStatus === 'OUT_OF_STOCK' && (
            <span className="bg-red-600 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider shadow-lg">
              Out of Stock
            </span>
          )}
          {stockStatus === 'LOW_STOCK' && (
            <span className="bg-orange-500 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-wider shadow-lg">
              Low Stock
            </span>
          )}
        </div>
      </Link>

      {/* Info Area */}
      <div className="relative z-10 flex-grow flex flex-col justify-end">
        
        {/* Actions */}
        <div className="flex items-center gap-2 w-full mt-auto">
            <button 
              onClick={() => onAddToCart(product)}
              disabled={isOutOfStock}
              className={`flex-grow py-3 rounded-full flex items-center justify-center transition-all shadow-md gap-2 font-bold text-xs uppercase tracking-wider ${
                isOutOfStock 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-brand-black text-white hover:bg-brand-red shadow-brand-orange/20'
              }`}
              title={isOutOfStock ? "Out of Stock" : "Add to Cart"}
            >
              <ShoppingCart size={14} /> {isOutOfStock ? "Sold Out" : "Add to Cart"}
            </button>

            <button 
                onClick={handleShare}
                className={`w-10 h-10 rounded-full border transition-all flex items-center justify-center shadow-sm shrink-0 ${
                  justShared 
                    ? 'bg-green-50 border-green-200 text-green-600' 
                    : 'bg-white border-brand-red text-brand-red hover:bg-brand-red hover:text-white'
                }`}
                title="Share"
            >
                {justShared ? <Check size={16} /> : <Share2 size={16} />}
            </button>
        </div>
      </div>
    </div>
  );
};