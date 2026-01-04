import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, ShoppingCart, Upload, Type, Image as ImageIcon, Check, Zap, Flame, FileDown, CheckCircle2, Lock } from 'lucide-react';
import { useNavigate, Link } from '../App';
import { Product, ProductType } from '../types';
import { APP_CONFIG } from '../config';

interface CustomizeProps {
  onAddToCart?: (product: Product, type: ProductType, baseModel: string) => void;
}

export const Customize: React.FC<CustomizeProps> = ({ onAddToCart }) => {
  const navigate = useNavigate();
  const { CUSTOM_SERVICE_PRICE, CUSTOM_SERVICE_MSRP, PDF_UNIT } = APP_CONFIG.PRICING;
  const { FEATURES } = APP_CONFIG;

  const [purchaseType, setPurchaseType] = useState<ProductType>('PHYSICAL');
  const [selectedBaseModel, setSelectedBaseModel] = useState<string>('Disposable Standard');

  const CUSTOM_PRODUCT: Product = {
    id: 'CUSTOM-001',
    name: 'Custom Wrap Lighter',
    price: CUSTOM_SERVICE_PRICE,
    category: 'Artistic',
    description: 'Premium Vinyl Wrap of your photo, logo, or custom text. High definition finish.',
    image: 'https://images.unsplash.com/photo-1595304620023-44eb1c6bc763?q=80&w=2072&auto=format&fit=crop'
  };

  // --- Base Model Configuration (Same as ProductDetail) ---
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

  const handleDirectOrder = () => {
    const phoneNumber = "919981173786";
    const typeLabel = purchaseType === 'DIGITAL' ? `PDF Pattern [${selectedBaseModel}]` : selectedBaseModel;
    const priceDisplay = purchaseType === 'PHYSICAL' ? `₹${CUSTOM_SERVICE_PRICE}` : `₹${PDF_UNIT}`;
    
    const message = `*NEW CUSTOM ORDER*\n\nI want to order a *Custom ${purchaseType === 'PHYSICAL' ? 'Lighter' : 'PDF Design'}* (ID: CUSTOM-001).\nBase: ${typeLabel}\nEst. Price: ${priceDisplay}\n\nPlease let me know how to send my photo/design.`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(CUSTOM_PRODUCT, purchaseType, selectedBaseModel);
      navigate('/cart');
    }
  };

  const savedPercent = Math.round(((CUSTOM_SERVICE_MSRP - CUSTOM_SERVICE_PRICE) / CUSTOM_SERVICE_MSRP) * 100);

  return (
    <div className="min-h-screen bg-brand-beige pb-20 pt-20">
      {/* Floating Back Button */}
      <div className="fixed top-20 left-4 z-40">
        <Link 
           to="/explore"
           className="bg-white/90 backdrop-blur shadow-lg border border-gray-100 text-brand-black p-3 rounded-full hover:scale-105 transition-transform flex items-center justify-center"
           title="Back to Shop"
        >
           <ArrowLeft size={20} />
        </Link>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
            {/* Details & Actions - Centered Layout */}
            <div className="flex flex-col pt-4">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="bg-brand-black text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Custom Service
                    </span>
                    <span className="bg-brand-orange/20 text-brand-orange px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                        <Zap size={10} fill="currentColor" /> Fast Production
                    </span>
                </div>

                <h1 className="text-4xl md:text-6xl font-heading font-black text-brand-black mb-4 text-center uppercase italic">
                    CUSTOM WRAP
                </h1>
                
                <p className="text-xl font-medium text-gray-500 mb-8 leading-relaxed text-center max-w-2xl mx-auto">
                    Turn your favorite photo, artwork, or logo into a permanent masterpiece. We use industrial-grade Vinyl Wraps for a durable, stylish finish.
                </p>

                {/* Visual Steps */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-xl text-center border border-gray-100 flex flex-col items-center gap-2 shadow-sm">
                        <Upload size={24} className="text-brand-orange"/>
                        <span className="text-[10px] md:text-xs font-bold text-gray-500">1. Send Photo</span>
                    </div>
                    <div className="bg-white p-4 rounded-xl text-center border border-gray-100 flex flex-col items-center gap-2 shadow-sm">
                        <Type size={24} className="text-brand-orange"/>
                        <span className="text-[10px] md:text-xs font-bold text-gray-500">2. Add Text</span>
                    </div>
                    <div className="bg-white p-4 rounded-xl text-center border border-gray-100 flex flex-col items-center gap-2 shadow-sm">
                        <Check size={24} className="text-brand-orange"/>
                        <span className="text-[10px] md:text-xs font-bold text-gray-500">3. Approval</span>
                    </div>
                </div>

                {/* --- SELECTION CONTROLS --- */}
                <div className="max-w-lg mx-auto w-full mb-8 space-y-6">
                    
                    {/* 1. Purchase Type Toggle */}
                    {FEATURES.ENABLE_PDF_PURCHASE && (
                      <div className="flex bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
                          <button 
                            onClick={() => setPurchaseType('PHYSICAL')}
                            className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${purchaseType === 'PHYSICAL' ? 'bg-brand-black text-white shadow-md' : 'text-gray-500 hover:text-brand-black'}`}
                          >
                            <Flame size={14} /> Buy Lighter
                          </button>
                          <button 
                            onClick={() => setPurchaseType('DIGITAL')}
                            className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${purchaseType === 'DIGITAL' ? 'bg-brand-black text-white shadow-md' : 'text-gray-500 hover:text-brand-black'}`}
                          >
                            <FileDown size={14} /> Buy PDF Pattern
                          </button>
                      </div>
                    )}

                    {/* 2. Base Model Selector */}
                    <div>
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 text-center">
                            {purchaseType === 'PHYSICAL' ? 'Select Lighter Base' : 'Select PDF Template Size'}
                        </h4>
                        <div className="space-y-2">
                          {BASE_MODELS.map((model) => (
                            <div 
                              key={model.id}
                              onClick={() => model.enabled && setSelectedBaseModel(model.id)}
                              className={`border-2 p-3 rounded-xl flex justify-between items-center transition-all ${
                                  !model.enabled ? 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed' :
                                  selectedBaseModel === model.id ? 'border-brand-black bg-white shadow-md cursor-pointer' : 'border-transparent bg-white shadow-sm hover:border-gray-200 cursor-pointer'
                              }`}
                            >
                                <div className="flex items-center gap-3">
                                  {model.enabled ? (
                                    selectedBaseModel === model.id ? <CheckCircle2 size={20} className="text-brand-black" /> : <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                                  ) : (
                                    <Lock size={18} className="text-gray-400" />
                                  )}
                                  <div className="text-left">
                                      <p className={`font-black text-xs uppercase ${!model.enabled ? 'text-gray-400' : 'text-brand-black'}`}>{model.name}</p>
                                  </div>
                                </div>
                            </div>
                          ))}
                        </div>
                    </div>

                </div>

                {/* Price Display */}
                <div className="flex items-end justify-center gap-4 mb-8 pb-8 border-b border-gray-100">
                    {purchaseType === 'PHYSICAL' ? (
                        <>
                            <div className="text-5xl font-black text-brand-black">₹{CUSTOM_SERVICE_PRICE}</div>
                            <div className="text-gray-400 font-bold mb-1 line-through text-xl">₹{CUSTOM_SERVICE_MSRP}</div>
                            <div className="text-green-600 font-bold mb-2 text-sm bg-green-50 px-2 py-0.5 rounded">Save {savedPercent}%</div>
                        </>
                    ) : (
                        <div className="text-center">
                            <div className="text-5xl font-black text-brand-black">₹{PDF_UNIT}</div>
                            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Digital PDF Pattern</p>
                        </div>
                    )}
                </div>

                {/* Info List */}
                <div className="space-y-4 mb-12 max-w-lg mx-auto">
                    <div className="flex gap-4 items-start bg-white p-4 rounded-2xl border border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                            <ImageIcon size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-black">Any Image or Text</h4>
                            <p className="text-sm text-gray-500">High-resolution wrapping for photos, logos, or complex art.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start bg-white p-4 rounded-2xl border border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                            <MessageCircle size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-brand-black">Design via WhatsApp</h4>
                            <p className="text-sm text-gray-500">Chat directly with our design team after placing your request.</p>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="space-y-4 max-w-lg mx-auto w-full mb-16">
                    <button 
                        onClick={handleAddToCart}
                        className="w-full py-5 bg-brand-black text-white font-black uppercase tracking-widest rounded-2xl hover:bg-gray-900 transition-all shadow-xl flex items-center justify-center gap-3 text-lg"
                    >
                        <ShoppingCart size={24} /> {purchaseType === 'PHYSICAL' ? 'Add to Cart' : 'Add Pattern'}
                    </button>
                    
                    <button 
                        onClick={handleDirectOrder}
                        className="w-full py-5 bg-[#25D366] text-white font-black uppercase tracking-widest rounded-2xl hover:bg-[#20bd5a] transition-all shadow-lg flex items-center justify-center gap-3 text-lg"
                    >
                        Order on WhatsApp <MessageCircle size={24} />
                    </button>
                    
                    <p className="text-xs text-center text-gray-400 font-medium mt-2">
                        *No payment required yet. We will finalize design first.
                    </p>
                </div>

                {/* Past Examples Gallery */}
                <div className="border-t border-gray-200 pt-12">
                   <h3 className="text-2xl font-black font-heading text-center mb-2 uppercase">Past Examples</h3>
                   <p className="text-center text-gray-500 mb-8 font-bold text-sm">See what others have created</p>
                   
                   <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {['EX01', 'EX02', 'EX03', 'EX04', 'EX05'].map((ex, i) => (
                          <div key={i} className="group relative rounded-xl overflow-hidden border border-gray-100 shadow-sm aspect-[3/4] bg-white cursor-pointer">
                              <img 
                                src={`/${ex}.png`} 
                                alt={`Example ${i+1}`} 
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595304620023-44eb1c6bc763?q=80&w=2072&auto=format&fit=crop';
                                }}
                              />
                              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                              <span className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded text-[10px] font-black uppercase text-brand-black">{ex}</span>
                          </div>
                      ))}
                   </div>
                </div>

            </div>
      </div>
    </div>
  );
};