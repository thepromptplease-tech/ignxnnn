import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { products } from '../data/products';
import { designs } from '../data/designs';
import { ArrowLeft, Heart } from 'lucide-react';
import { Link, useNavigate } from '../App';

interface SavedProps {
  savedItems: string[];
  onToggleSaved: (id: string) => void;
  onAddToCart: (product: Product) => void;
  inventory: any;
}

export const Saved: React.FC<SavedProps> = ({ savedItems, onToggleSaved, onAddToCart, inventory }) => {
  const navigate = useNavigate();
  const allItems = [...products, ...designs];
  // Filter out products that might have been removed from data but are still in local storage
  const savedProducts = allItems.filter(p => savedItems.includes(p.id));

  return (
    <div className="min-h-screen bg-brand-beige pt-24 px-4 pb-20">
      <div className="container mx-auto max-w-7xl">
        <div className="flex items-center gap-4 mb-8">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
                <ArrowLeft size={24} />
            </button>
            <h1 className="text-4xl font-heading font-black text-brand-black uppercase">Saved Items</h1>
            <span className="bg-brand-red text-white text-lg font-bold px-3 py-1 rounded-full">{savedProducts.length}</span>
        </div>

        {savedProducts.length === 0 ? (
          <div className="text-center py-20">
             <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                <Heart size={48} />
             </div>
             <p className="text-2xl font-black text-gray-400 uppercase tracking-tight">Your wishlist is empty</p>
             <p className="text-gray-500 font-medium mt-2">Save items you want to check out later.</p>
             <Link to="/explore" className="inline-block mt-8 bg-brand-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-brand-red transition-all">Start Exploring</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            {savedProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                isSaved={true}
                onToggleSaved={onToggleSaved}
                stockStatus={inventory[product.id] || 'IN_STOCK'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};