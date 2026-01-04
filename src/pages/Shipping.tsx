import React from 'react';
import { Truck, RotateCcw } from 'lucide-react';

export const Shipping: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-beige py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-heading font-black mb-12 text-center">SHIPPING & RETURNS</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm">
                <div className="bg-brand-orange/10 w-16 h-16 rounded-full flex items-center justify-center text-brand-orange mb-6">
                    <Truck size={32} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Shipping Policy</h2>
                <p className="text-gray-600 mb-4">We offer a flat rate shipping fee of ₹49 across India.</p>
                <ul className="space-y-2 text-sm text-gray-500">
                    <li>• Standard Processing: 1-2 Business Days</li>
                    <li>• Custom Orders: 2-3 Business Days</li>
                    <li>• Shipping Time: 3-5 Business Days</li>
                </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm">
                <div className="bg-brand-red/10 w-16 h-16 rounded-full flex items-center justify-center text-brand-red mb-6">
                    <RotateCcw size={32} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Return Policy</h2>
                <p className="text-gray-600 mb-4">Due to the nature of our products, returns are limited.</p>
                <ul className="space-y-2 text-sm text-gray-500">
                    <li>• Defective Items: Replaced free of charge.</li>
                    <li>• Custom Items: Non-refundable.</li>
                    <li>• Standard Items: Returnable within 7 days if unused.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};