import React from 'react';
import { Trash2, ArrowRight, ShoppingBag, ArrowLeft, MessageCircle, Plus, Minus, Zap, FileDown, Flame } from 'lucide-react';
import { CartItem } from '../types';
import { Link, useNavigate } from '../App';
import { APP_CONFIG } from '../config';

interface CartProps {
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateItem: (index: number, updates: Partial<CartItem>) => void;
}

export const Cart: React.FC<CartProps> = ({ cartItems, onRemoveItem, onUpdateItem }) => {
  const navigate = useNavigate();
  const { SINGLE_UNIT, BUNDLE_2, BUNDLE_3, BULK_UNIT, DELIVERY, CUSTOMIZATION_ADDON, PDF_UNIT, PDF_BUNDLE_2_PERCENT, PDF_BUNDLE_3_PERCENT } = APP_CONFIG.PRICING;
  
  // Split items into Physical and Digital
  const physicalItems = cartItems.filter(item => item.productType !== 'DIGITAL');
  const digitalItems = cartItems.filter(item => item.productType === 'DIGITAL');

  // Counts
  const physicalCount = physicalItems.reduce((acc, item) => acc + item.quantity, 0);
  const digitalCount = digitalItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCount = physicalCount + digitalCount;
  
  // --- PHYSICAL PRICING LOGIC ---
  let physicalSubtotal = 0;
  if (physicalCount === 1) physicalSubtotal = SINGLE_UNIT;
  else if (physicalCount === 2) physicalSubtotal = BUNDLE_2;
  else if (physicalCount === 3) physicalSubtotal = BUNDLE_3;
  else if (physicalCount >= 4) physicalSubtotal = physicalCount * BULK_UNIT;

  // --- DIGITAL PRICING LOGIC (Percentage based) ---
  const pdfRawTotal = digitalCount * PDF_UNIT;
  let pdfDiscountPercent = 0;
  
  if (digitalCount === 2) {
      pdfDiscountPercent = PDF_BUNDLE_2_PERCENT; // 10%
  } else if (digitalCount >= 3) {
      pdfDiscountPercent = PDF_BUNDLE_3_PERCENT; // 25%
  }

  // Calculate digital subtotal after discount
  const digitalSubtotal = pdfRawTotal * ((100 - pdfDiscountPercent) / 100);
  const pdfSavedAmount = pdfRawTotal - digitalSubtotal;

  // Customization Fee Calculation (Only applies to physical customized items)
  const totalCustomizedUnits = physicalItems.reduce((acc, item) => item.isCustomized ? acc + item.quantity : acc, 0);
  const totalCustomizationFee = totalCustomizedUnits * CUSTOMIZATION_ADDON;

  // Delivery Logic: Only apply if Physical items exist
  const effectiveDelivery = physicalCount > 0 ? DELIVERY : 0;

  const finalTotal = physicalSubtotal + digitalSubtotal + totalCustomizationFee + effectiveDelivery;
  
  // Savings Calculation (against standard unit price for physical)
  const standardPhysicalTotal = physicalCount * SINGLE_UNIT;
  const physicalSavedAmount = standardPhysicalTotal - physicalSubtotal;
  const physicalSavedPercentage = standardPhysicalTotal > 0 ? Math.round((physicalSavedAmount / standardPhysicalTotal) * 100) : 0;

  const handleCheckout = () => {
    // 1. Gather details
    const orderDetails = cartItems.map(item => {
      const typeLabel = item.productType === 'DIGITAL' ? `PDF [${item.baseModel}]` : item.baseModel;
      const customLabel = item.isCustomized ? " (CUSTOMIZED)" : "";
      return `• ${item.id} - ${typeLabel}${customLabel} - Qty: ${item.quantity}`;
    }).join('\n');

    // 2. WhatsApp Message Configuration
    const phoneNumber = "+919981173786";
    const header = totalCustomizedUnits > 0 ? "NEW CUSTOM ORDER REQUEST" : "NEW ORDER REQUEST";
    
    const message = `*${header}*\n\nI want to order the following:\n\n${orderDetails}\n\n*Summary:*\nPhysical Items: ${physicalCount}\nPDF Patterns: ${digitalCount}\nTotal Price: ₹${finalTotal.toFixed(2)}`;
    
    // 3. Generate WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // 4. Open in a new tab
    window.open(whatsappUrl, '_blank');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-brand-beige flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center max-w-lg w-full">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6">
                <ShoppingBag size={48} />
            </div>
            <h1 className="text-3xl font-heading font-black text-brand-black mb-4">Your Cart is Empty</h1>
            <p className="text-gray-600 mb-8 font-medium">Looks like you haven't found your spark yet.</p>
            <div className="flex gap-4">
                <button onClick={() => navigate(-1)} className="text-gray-500 font-bold hover:text-black transition-colors">Go Back</button>
                <Link to="/explore" className="bg-brand-red text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-brand-black transition-all shadow-lg hover:-translate-y-1 flex items-center gap-2">
                    Start Shopping <ArrowRight size={20} />
                </Link>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-beige py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors" title="Back">
                <ArrowLeft size={24} />
            </button>
            <h1 className="text-4xl font-heading font-black text-brand-black uppercase">Your Cart</h1>
            <span className="bg-brand-red text-white text-lg font-bold px-3 py-1 rounded-full">{totalCount}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-6">
                {cartItems.map((item, index) => (
                    <div key={`${item.id}-${index}-${item.isCustomized}-${item.productType}`} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center group hover:border-brand-orange/30 transition-all relative">
                        {/* Remove Button (Top Right Mobile) */}
                        <button 
                            onClick={() => onRemoveItem(index)}
                            className="absolute top-4 right-4 sm:hidden p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                            <Trash2 size={20} />
                        </button>

                        <div className="w-24 h-32 bg-gray-50 rounded-2xl flex-shrink-0 p-2 border border-gray-100 self-center sm:self-auto relative">
                            <img 
                                src={item.image} 
                                alt={item.name} 
                                loading="lazy"
                                className="w-full h-full object-contain mix-blend-multiply" 
                            />
                            {item.productType === 'DIGITAL' && (
                                <div className="absolute top-0 right-0 bg-blue-100 text-blue-600 p-1 rounded-bl-lg">
                                    <FileDown size={14} />
                                </div>
                            )}
                        </div>
                        
                        <div className="flex-grow w-full sm:w-auto">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-bold text-brand-black">{item.name}</h3>
                                    <div className="flex flex-col gap-1 mt-1">
                                        <span className="inline-block text-xs font-mono font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded w-fit">
                                            ID: {item.id}
                                        </span>
                                        <span className={`text-[10px] font-black uppercase tracking-wider ${item.productType === 'DIGITAL' ? 'text-blue-600' : 'text-brand-orange'}`}>
                                            {item.productType === 'DIGITAL' ? `PDF (${item.baseModel})` : item.baseModel}
                                        </span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => onRemoveItem(index)}
                                    className="hidden sm:block p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                    title="Remove Item"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                            
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                                {/* Quantity Controls */}
                                <div className="flex items-center bg-gray-100 rounded-full p-1">
                                    <button 
                                        onClick={() => onUpdateItem(index, { quantity: Math.max(1, item.quantity - 1) })}
                                        className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-600 hover:text-brand-black font-bold disabled:opacity-50"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="w-8 text-center font-bold text-brand-black">{item.quantity}</span>
                                    <button 
                                        onClick={() => onUpdateItem(index, { quantity: item.quantity + 1 })}
                                        className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-600 hover:text-brand-black font-bold"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>

                                {/* Customization Toggle - Only for Physical items */}
                                {item.productType === 'PHYSICAL' && (
                                    <label className="flex items-center gap-3 cursor-pointer select-none bg-brand-orange/5 p-2 rounded-lg border border-transparent hover:border-brand-orange/20 transition-all">
                                        <div className="relative">
                                            <input 
                                                type="checkbox" 
                                                className="sr-only peer"
                                                checked={item.isCustomized}
                                                onChange={() => onUpdateItem(index, { isCustomized: !item.isCustomized })}
                                            />
                                            <div className="w-10 h-6 bg-gray-300 rounded-full peer peer-checked:bg-brand-orange transition-colors"></div>
                                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-4"></div>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className={`text-sm font-bold ${item.isCustomized ? 'text-brand-orange' : 'text-gray-500'}`}>
                                                Customized
                                            </span>
                                            <span className="text-[10px] font-bold text-gray-400">+₹{CUSTOMIZATION_ADDON} per unit</span>
                                        </div>
                                    </label>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 sticky top-24">
                    <h2 className="text-2xl font-heading font-black mb-6">ORDER SUMMARY</h2>
                    
                    {/* Discount Banner - Physical */}
                    {physicalCount > 0 && (
                        <div className="bg-brand-orange/10 border border-brand-orange/20 rounded-xl p-4 mb-4 text-center">
                            {physicalCount === 1 && <p className="text-xs font-bold text-brand-orange">Buy Any 1 more (Physical) to save!</p>}
                            {physicalCount === 2 && <p className="text-xs font-bold text-brand-orange">Add 1 more for the ₹{BUNDLE_3} deal!</p>}
                            {physicalCount === 3 && <p className="text-xs font-bold text-brand-orange">Bundle Active: 3 for ₹{BUNDLE_3}!</p>}
                            {physicalCount >= 4 && <p className="text-xs font-bold text-brand-orange">Mega Bulk: ₹{BULK_UNIT} each applied!</p>}
                        </div>
                    )}
                    
                    {/* Discount Banner - Digital */}
                    {digitalCount > 0 && (
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 text-center">
                            {digitalCount === 1 && <p className="text-xs font-bold text-blue-600">Add 1 more PDF for 10% OFF!</p>}
                            {digitalCount === 2 && <p className="text-xs font-bold text-blue-600">Discount: 10% OFF applied!</p>}
                            {digitalCount >= 3 && <p className="text-xs font-bold text-blue-600">Max Discount: 25% OFF applied!</p>}
                        </div>
                    )}

                    <div className="space-y-4 mb-8">
                        {physicalCount > 0 && (
                            <div className="flex justify-between text-gray-600 font-medium text-lg">
                                <span className="flex items-center gap-2"><Flame size={16}/> Lighters ({physicalCount})</span>
                                <span className="font-bold text-brand-black">₹{physicalSubtotal.toFixed(2)}</span>
                            </div>
                        )}

                        {digitalCount > 0 && (
                            <div className="flex justify-between text-gray-600 font-medium text-lg">
                                <span className="flex items-center gap-2"><FileDown size={16}/> PDF Patterns ({digitalCount})</span>
                                <span className="font-bold text-brand-black">₹{digitalSubtotal.toFixed(2)}</span>
                            </div>
                        )}
                        
                        {totalCustomizedUnits > 0 && (
                            <div className="flex justify-between text-gray-600 font-medium text-lg">
                                <span className="flex items-center gap-2">
                                    <Zap size={16} className="text-brand-orange fill-current" />
                                    Customization ({totalCustomizedUnits})
                                </span>
                                <span className="font-bold text-brand-black">+₹{totalCustomizationFee.toFixed(2)}</span>
                            </div>
                        )}

                        {/* Physical Savings */}
                        {physicalSavedAmount > 0 && (
                            <div className="flex justify-between text-green-600 font-medium text-lg bg-green-50 p-2 rounded-lg">
                                <span>Lighter Bundle</span>
                                <span className="font-bold">-₹{physicalSavedAmount.toFixed(2)} ({physicalSavedPercentage}%)</span>
                            </div>
                        )}
                        
                        {/* Digital Savings */}
                        {pdfSavedAmount > 0 && (
                            <div className="flex justify-between text-green-600 font-medium text-lg bg-green-50 p-2 rounded-lg">
                                <span>PDF Savings</span>
                                <span className="font-bold">-₹{pdfSavedAmount.toFixed(2)} ({pdfDiscountPercent}%)</span>
                            </div>
                        )}

                        <div className="flex justify-between text-gray-600 font-medium text-lg">
                            <span>Delivery Fee</span>
                            <span className="font-bold text-brand-black">
                                {effectiveDelivery === 0 ? <span className="text-green-600">FREE</span> : `₹${effectiveDelivery.toFixed(2)}`}
                            </span>
                        </div>
                        
                        <div className="border-t border-gray-200 my-4"></div>
                        <div className="flex justify-between items-center">
                            <span className="text-xl font-black text-brand-black">TOTAL</span>
                            <span className="text-3xl font-black text-brand-red">₹{finalTotal.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-gray-400 text-center font-medium">*Prices inclusive of taxes.</p>
                        
                        {/* WhatsApp Disclaimer */}
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                             <p className="text-xs text-blue-800 font-medium text-center">
                                Order details will be pre-filled on WhatsApp after clicking below.
                             </p>
                        </div>
                    </div>

                    <button 
                        onClick={handleCheckout}
                        className="w-full py-5 bg-[#25D366] text-white font-black uppercase tracking-widest rounded-2xl hover:bg-[#20bd5a] transition-all shadow-lg hover:shadow-green-500/30 hover:-translate-y-1 flex items-center justify-center gap-3 text-lg"
                    >
                        {totalCustomizedUnits > 0 ? 'Order Customized' : 'Order on WhatsApp'} <MessageCircle size={24} />
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};