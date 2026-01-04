import React from 'react';
import { Product } from '../types';
import { Link } from '../App';

interface Carousel3DProps {
  products: Product[];
}

export const Carousel3D: React.FC<Carousel3DProps> = ({ products }) => {
  const displayProducts = [...products];
  // Ensure we have at least 8 items for a good curve
  if (displayProducts.length > 0) {
      while (displayProducts.length < 8) {
        displayProducts.push(...products);
      }
  }
  
  // strict limit to 8 items
  const itemsToRender = displayProducts.slice(0, 8);
  
  const COUNT = itemsToRender.length;
  // Increased size for bigger impact
  const ITEM_WIDTH = 340; 
  const GAP = 40; 
  
  // Calculate radius
  const radius = Math.round((COUNT * (ITEM_WIDTH + GAP)) / (2 * Math.PI));

  return (
    <div className="w-full overflow-hidden py-10 flex justify-center">
      {/* Increased perspective to 2000px for a flatter, wider, more cinematic look */}
      <div 
        className="relative w-full h-[600px] flex justify-center items-center"
        style={{ perspective: '2000px' }}
      >
        {/* Rotating Container */}
        <div className="relative w-[340px] h-[500px] transform-style-3d animate-spin-y">
            {itemsToRender.map((product, i) => {
                const angle = i * (360 / COUNT);
                return (
                    <div
                        key={`${product.id}-${i}`}
                        className="absolute top-0 left-0 w-full h-full backface-hidden"
                        style={{
                            // rotateY(180deg) at the end keeps the 'Concave' (Inside) view
                            transform: `rotateY(${angle}deg) translateZ(${radius}px) rotateY(180deg)`,
                        }}
                    >
                        <Link 
                            to={`/product/${product.id}`}
                            // Added backface-hidden to the Link itself to prevent white background flash on the back
                            className="block w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 group hover:border-brand-orange transition-colors backface-hidden"
                        >
                            <div className="h-[75%] w-full bg-gray-50 p-6">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                                />
                            </div>
                            <div className="h-[25%] p-4 bg-white flex flex-col justify-center text-center relative z-10">
                                <h3 className="text-sm font-black text-brand-black uppercase tracking-wide truncate">{product.name}</h3>
                                <p className="text-lg font-bold text-brand-red mt-1">₹{product.price}</p>
                            </div>
                            
                            {/* Shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        </Link>
                    </div>
                );
            })}
        </div>
        
        {/* Floor Reflection Gradient - Widened */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[1200px] h-32 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/20 to-transparent blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
};