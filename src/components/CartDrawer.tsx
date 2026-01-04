import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { APP_CONFIG } from '../config';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemoveItem: (index: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  const count = cartItems.length;
  const { SINGLE_UNIT, BUNDLE_2, BUNDLE_3, BULK_UNIT, DELIVERY } = APP_CONFIG.PRICING;
  
  // Dynamic Pricing Logic
  let subtotal = 0;
  if (count === 1) subtotal = SINGLE_UNIT;
  else if (count === 2) subtotal = BUNDLE_2;
  else if (count === 3) subtotal = BUNDLE_3;
  else if (count >= 4) subtotal = count * BULK_UNIT;
  
  const total = count > 0 ? subtotal + DELIVERY : 0;

  const handleCheckout = () => {
    // 1. Gather all lighter IDs from the cart
    const combinedLighterIds = cartItems.map(item => item.id).join(', ');

    // 2. Google Form Configuration
    // User must replace these placeholders with actual Form ID and Field Code
    const FORM_ID = "FORM_ID"; 
    const FIELD_CODE = "FIELD_CODE"; 

    // 3. Generate the dynamic Google Form URL with prefilled IDs
    const googleFormUrl = `https://docs.google.com/forms/d/e/${FORM_ID}/viewform?usp=pp_url&entry.${FIELD_CODE}=${encodeURIComponent(combinedLighterIds)}`;

    // 4. Open in a new tab
    window.open(googleFormUrl, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-brand-beige">
            <h2 className="font-heading font-black text-2xl uppercase tracking-wide flex items-center gap-2">
              Your Cart <span className="bg-brand-red text-white text-xs py-1 px-2 rounded-full">{cartItems.length}</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Pricing Banner */}
          <div className="bg-brand-orange/10 p-3 text-center border-b border-brand-orange/20">
             <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
               {count < 3 ? `Add ${3 - count} more for the ₹${BUNDLE_3} deal!` : "Bulk Discount Applied!"}
             </span>
          </div>

          {/* Items List */}
          <div className="flex-grow overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                <ShoppingBag size={64} className="text-gray-300" />
                <p className="text-xl font-bold text-gray-400">Your cart is empty.</p>
                <button onClick={onClose} className="text-brand-red font-bold hover:underline">Start Shopping</button>
              </div>
            ) : (
              cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:shadow-md transition-shadow relative">
                  {/* Image */}
                  <div className="w-20 h-20 bg-white rounded-xl overflow-hidden flex-shrink-0 border border-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                  </div>
                  
                  {/* Details */}
                  <div className="flex-grow flex flex-col justify-center min-w-0">
                    <div className="pr-8">
                       <h3 className="font-bold text-brand-black text-sm leading-tight truncate">{item.name}</h3>
                       {/* Product ID Display */}
                       <span className="inline-block mt-1 text-[10px] font-mono font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                         ID: {item.id}
                       </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-black text-gray-400 text-sm line-through">₹{SINGLE_UNIT}</span>
                      {/* We don't show individual discounted price here to avoid confusion with the bundle total logic */}
                    </div>
                  </div>
                  
                  {/* Remove Button */}
                  <button 
                    onClick={() => onRemoveItem(index)}
                    className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    title="Remove Item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-brand-beige">
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Bundle Price ({count} items)</span>
                  <span className="font-bold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Delivery</span>
                  <span className="font-bold text-brand-black">₹{DELIVERY.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-black text-brand-black pt-4 border-t border-gray-200">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="text-[10px] text-gray-400 text-center pt-2">
                  *Delivery charge of ₹{DELIVERY} applies to all orders.
                </div>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full py-4 bg-brand-black text-white font-black uppercase tracking-widest rounded-full hover:bg-brand-red transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Checkout <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};