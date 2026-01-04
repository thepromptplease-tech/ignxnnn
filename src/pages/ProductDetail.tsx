import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from '../App';
import { Product, InventoryData, ProductType } from '../types';
import { products } from '../data/products';
import { designs } from '../data/designs'; // Import designs
import { Truck, ShoppingCart, ArrowLeft, ArrowRight, Zap, CheckCircle2, Share2, Heart, Check, FileDown, Flame, Lock } from 'lucide-react';
import { Carousel3D } from '../components/Carousel3D';
import { APP_CONFIG } from '../config';

interface ProductDetailProps {
  onAddToCart: (product: Product, type: ProductType, baseModel: string) => void;
  inventory: InventoryData;
  savedItems: string[];
  onToggleSaved: (id: string) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart, inventory, savedItems, onToggleSaved }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { SINGLE_UNIT, BUNDLE_2, BUNDLE_3, BULK_UNIT, DELIVERY, PDF_UNIT } = APP_CONFIG.PRICING;
  const { FEATURES } = APP_CONFIG;
  const [justShared, setJustShared] = useState(false);
  
  // State for purchase type (Physical vs PDF)
  const [purchaseType, setPurchaseType] = useState<ProductType>('PHYSICAL');
  
  // State for Selected Base Model
  // Default is 'Disposable Standard'. Others can be selected if enabled in config.
  const [selectedBaseModel, setSelectedBaseModel] = useState<string>('Disposable Standard');

  // Combine databases for lookup
  const allItems = [...products, ...designs];
  const product = allItems.find(p => p.id === id);
  
  // Use state for main image, defaulting to product image if found
  const [mainImage, setMainImage] = useState(product?.image || '');
  
  // Update main image when product changes (e.g. clicking a suggestion)
  React.useEffect(() => {
    if (product) {
      setMainImage(product.image);
    }
  }, [product]);

  // Handle case where product is not found
  if (!product) {
    return (
        <div className="min-h-screen bg-brand-beige flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Link to="/explore" className="text-brand-red underline">Return to Shop</Link>
        </div>
    );
  }

  const stockStatus = inventory[product.id] || inventory['GLOBAL'] || 'IN_STOCK';
  const isOutOfStock = stockStatus === 'OUT_OF_STOCK';
  const isSaved = savedItems.includes(product.id);

  // Determine source list for suggestions
  const sourceList = product.id.startsWith('DES') ? designs : products;

  // Get the next 8 products sequentially
  const suggestedProducts = useMemo(() => {
    const currentIndex = sourceList.findIndex(p => p.id === product.id);
    const nextProducts = [];
    if (currentIndex !== -1) {
       for (let i = 1; i <= 8; i++) {
          nextProducts.push(sourceList[(currentIndex + i) % sourceList.length]);
       }
    }
    return nextProducts;
  }, [product.id, sourceList]);

  // Gallery Logic - Just the product image now
  const galleryImages = [product.image];

  const handleShare = async () => {
    const url = window.location.href;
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
      console.error(err);
    }
  };

  const backLink = product.id.startsWith('DES') ? '/designs' : '/explore';

  // --- Base Model Configuration ---
  const BASE_MODELS = [
    {
      id: 'Disposable Standard',
      name: 'Disposable Standard',
      desc: 'Reliable flint ignition. High-Quality Vinyl Wrap.',
      enabled: true, // Always enabled
    },
    {
      id: 'Premium Metal',
      name: 'Premium Z-Style (Metal)',
      desc: 'Refillable. Lifetime build.',
      enabled: FEATURES.ENABLE_PREMIUM_Z_STYLE
    },
    {
      id: 'Electric Arc',
      name: 'Electric Arc (USB)',
      desc: 'Windproof plasma beam. Rechargeable.',
      enabled: FEATURES.ENABLE_ELECTRIC_ARC
    },
    {
      id: 'Clipper Style',
      name: 'Clipper Style',
      desc: 'Refillable gas. Round ergonomic shape.',
      enabled: FEATURES.ENABLE_CLIPPER_STYLE
    }
  ];

  return (
    <div className="bg-brand-beige min-h-screen pt-24 pb-12 overflow-x-hidden">
      <div className="w-full px-4 md:px-8">
        
        {/* Top Banner - Customization Alert */}
        <div className="mb-6 bg-gradient-to-r from-brand-black to-gray-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between text-white shadow-lg">
             <div className="flex items-center gap-3 mb-2 sm:mb-0">
                <div className="bg-brand-orange p-2 rounded-full text-brand-black">
                   <Zap size={20} fill="currentColor" />
                </div>
                <div>
                   <h3 className="font-bold text-lg leading-none">Personalize this design?</h3>
                   <p className="text-gray-400 text-xs font-bold">Add your name or custom text to this lighter via WhatsApp.</p>
                </div>
             </div>
             <div className="bg-white/10 text-white border border-white/20 px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest cursor-default">
                Chat to Customize
             </div>
        </div>

        {/* Back Button */}
        <div className="mb-6">
            <Link 
                to={backLink}
                className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm text-gray-600 hover:text-brand-black hover:bg-gray-50 px-4 py-2 rounded-full font-bold uppercase tracking-widest text-xs transition-colors"
            >
                <ArrowLeft size={14} /> Back to Collection
            </Link>
        </div>

        {/* Main Product Section */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 mb-16 items-start">
          {/* Gallery */}
          <div className="space-y-4">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 aspect-[4/5] flex items-center justify-center overflow-hidden relative">
                {isOutOfStock && (
                   <div className="absolute top-4 right-4 bg-red-600 text-white font-black px-3 py-1 rounded-lg z-20 shadow-lg uppercase tracking-widest text-xs">
                       Out of Stock
                   </div>
                )}
                <img src={mainImage} alt={product.name} className={`w-full h-full object-contain ${isOutOfStock ? 'grayscale-[0.5] opacity-75' : ''}`} />
             </div>
             {galleryImages.length > 1 && (
                 <div className="grid grid-cols-2 gap-2">
                    {galleryImages.map((img, i) => (
                    <button 
                        key={i} 
                        onClick={() => setMainImage(img)}
                        className={`bg-white rounded-lg p-4 border-2 transition-all aspect-square ${mainImage === img ? 'border-brand-orange' : 'border-transparent'}`}
                    >
                        <img src={img} className="w-full h-full object-contain" />
                    </button>
                    ))}
                 </div>
             )}
          </div>

          {/* Info */}
          <div className="flex flex-col pt-4">
            <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-2">{product.category} Series</span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black text-brand-black mb-6 leading-tight uppercase italic">{product.name}</h1>
            
            {/* --- PURCHASE TYPE TOGGLE --- */}
            {FEATURES.ENABLE_PDF_PURCHASE && (
              <div className="flex bg-gray-200 p-1 rounded-xl mb-6 self-start">
                  <button 
                    onClick={() => setPurchaseType('PHYSICAL')}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${purchaseType === 'PHYSICAL' ? 'bg-brand-black text-white shadow-md' : 'text-gray-500 hover:text-brand-black'}`}
                  >
                    <Flame size={14} /> Buy Lighter
                  </button>
                  <button 
                    onClick={() => setPurchaseType('DIGITAL')}
                    className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${purchaseType === 'DIGITAL' ? 'bg-brand-black text-white shadow-md' : 'text-gray-500 hover:text-brand-black'}`}
                  >
                    <FileDown size={14} /> Buy PDF Pattern
                  </button>
              </div>
            )}

            {/* Pricing Display */}
            <div className="mb-6">
                {purchaseType === 'PHYSICAL' ? (
                  <div className="bg-white rounded-2xl border border-gray-100 p-0 overflow-hidden shadow-sm">
                      <table className="w-full text-center">
                          <thead>
                              <tr className="bg-gray-50 text-[10px] text-gray-500 uppercase tracking-widest">
                                  <th className="py-4 font-black border-r border-gray-100 w-1/4">Any 1</th>
                                  <th className="py-4 font-black border-r border-gray-100 w-1/4">Any 2</th>
                                  <th className="py-4 font-black border-r border-gray-100 w-1/4">Any 3</th>
                                  <th className="py-4 font-black w-1/4 text-brand-red">Any 4+</th>
                              </tr>
                          </thead>
                          <tbody>
                              <tr className="text-brand-black">
                                  <td className="py-4 font-black text-xl border-r border-gray-100">₹{SINGLE_UNIT}</td>
                                  <td className="py-4 font-black text-xl border-r border-gray-100">₹{BUNDLE_2}</td>
                                  <td className="py-4 font-black text-xl border-r border-gray-100">₹{BUNDLE_3}</td>
                                  <td className="py-4 font-black text-xl text-brand-red">₹{BULK_UNIT}<span className="text-[10px] text-gray-500 block leading-none">/ea</span></td>
                              </tr>
                          </tbody>
                      </table>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-brand-black text-lg">Digital PDF Pattern</h3>
                        <p className="text-gray-500 text-xs">High-res vector file. Select model below.</p>
                      </div>
                      <div className="text-right">
                         <div className="text-3xl font-black text-brand-black">₹{PDF_UNIT}</div>
                         <p className="text-[10px] font-bold text-green-600">Buy 2 Get 10% Off</p>
                         <p className="text-[10px] font-bold text-green-600">Buy 3+ Get 25% Off</p>
                      </div>
                  </div>
                )}
            </div>

            {/* Model Selection - VISIBLE FOR BOTH PHYSICAL AND DIGITAL */}
            <div className="mb-8">
                <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-4">
                  {purchaseType === 'PHYSICAL' ? 'Select Lighter Base' : 'Select PDF Template Size'}
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {BASE_MODELS.map((model) => (
                    <div 
                      key={model.id}
                      onClick={() => model.enabled && setSelectedBaseModel(model.id)}
                      className={`border-2 p-4 rounded-xl flex justify-between items-center transition-all shadow-sm ${
                          !model.enabled ? 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed' :
                          selectedBaseModel === model.id ? 'border-brand-black bg-brand-orange/5 cursor-pointer' : 'border-gray-200 bg-white hover:border-brand-orange cursor-pointer'
                      }`}
                    >
                        <div className="flex items-center gap-3">
                          {model.enabled ? (
                            selectedBaseModel === model.id ? <CheckCircle2 size={24} className="text-brand-black" /> : <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>
                          ) : (
                            <Lock size={20} className="text-gray-400" />
                          )}
                          <div>
                              <p className={`font-black text-sm ${!model.enabled ? 'text-gray-400' : 'text-brand-black'}`}>{model.name}</p>
                              <p className={`text-[10px] font-bold ${!model.enabled ? 'text-gray-400' : 'text-gray-500'}`}>{model.desc}</p>
                          </div>
                        </div>
                        <span className={`text-[10px] font-black uppercase ${!model.enabled ? 'text-gray-400' : selectedBaseModel === model.id ? 'text-brand-orange' : 'text-transparent'}`}>
                          {!model.enabled ? 'Coming Soon' : 'Selected'}
                        </span>
                    </div>
                  ))}
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 mb-8">
                 <button 
                   onClick={() => onAddToCart(product, purchaseType, selectedBaseModel)}
                   disabled={isOutOfStock && purchaseType === 'PHYSICAL'}
                   className={`flex-grow py-5 font-black uppercase tracking-widest rounded-full shadow-lg transition-all flex items-center justify-center gap-3 text-xl ${
                       (isOutOfStock && purchaseType === 'PHYSICAL') 
                       ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                       : 'bg-brand-black text-white hover:bg-brand-red'
                   }`}
                 >
                   {isOutOfStock && purchaseType === 'PHYSICAL' ? (
                       <>Out of Stock</>
                   ) : (
                       <><ShoppingCart size={24} /> {purchaseType === 'PHYSICAL' ? 'Add to Cart' : 'Buy Pattern'}</>
                   )}
                 </button>

                 <button 
                   onClick={() => onToggleSaved(product.id)}
                   className={`w-16 h-full py-5 rounded-full border-2 transition-colors flex items-center justify-center ${
                     isSaved 
                       ? 'bg-brand-red border-brand-red text-white' 
                       : 'border-gray-200 text-gray-500 hover:border-brand-red hover:text-brand-red'
                   }`}
                   title={isSaved ? "Remove from Saved" : "Save Item"}
                 >
                    <Heart size={24} fill={isSaved ? "currentColor" : "none"} />
                 </button>
                 
                 <button 
                   onClick={handleShare}
                   className={`w-16 h-full py-5 rounded-full border-2 transition-colors flex items-center justify-center ${
                     justShared 
                       ? 'bg-green-50 border-green-200 text-green-600' 
                       : 'border-brand-black text-brand-black hover:bg-brand-black hover:text-white'
                   }`}
                   title="Share Product"
                 >
                    {justShared ? <Check size={24} /> : <Share2 size={24} />}
                 </button>
            </div>

            <div className="flex items-center gap-3 text-sm font-bold text-gray-500 mb-8 border-t border-gray-100 pt-6">
                 {purchaseType === 'PHYSICAL' ? (
                   <div className="flex items-center gap-2"><Truck size={18} /> Flat Rate Shipping: ₹{DELIVERY}</div>
                 ) : (
                   <div className="flex items-center gap-2"><FileDown size={18} /> Instant Digital Download (No Shipping)</div>
                 )}
            </div>

          </div>
        </div>
      </div>

      {/* Suggested Products Section */}
      <div className="border-t border-gray-200 bg-white py-16 w-full">
         <div className="w-full px-4">
            <div className="text-center mb-10">
               <h2 className="text-2xl md:text-4xl font-heading font-black text-brand-black mb-2 uppercase">You Might Also Like</h2>
               <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
            </div>
            
            <div className="overflow-visible">
               <Carousel3D products={suggestedProducts} />
            </div>

            <div className="text-center mt-8">
               <button 
                 onClick={() => navigate(backLink)}
                 className="inline-flex items-center gap-2 border-b-2 border-brand-black pb-1 text-sm font-black uppercase tracking-widest hover:text-brand-red hover:border-brand-red transition-all"
               >
                 View All Products <ArrowRight size={16} />
               </button>
            </div>
         </div>
      </div>

    </div>
  );
};