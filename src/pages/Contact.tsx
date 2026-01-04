import React from 'react';
import { Mail, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useNavigate, Link } from '../App';

export const Contact: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-beige py-12 pt-24">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Back Button */}
        <div className="mb-8">
            <Link 
                to="/" 
                className="flex items-center gap-2 text-gray-500 hover:text-brand-black font-bold uppercase tracking-widest text-sm transition-colors"
            >
                <ArrowLeft size={18} /> Back
            </Link>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-5xl font-heading font-black text-brand-black mb-4 uppercase">Get In Touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-2 font-medium">Have a question? We're here to help you spark your next idea.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center bg-white p-10 rounded-3xl shadow-xl mb-20 border border-gray-100">
          {/* Info */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold font-heading text-brand-red mb-6">CONTACT US</h3>
            
            <div className="flex items-start gap-4 group">
              <div className="p-4 bg-brand-beige rounded-2xl text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors shadow-sm">
                <Mail size={32} />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Support Email</h4>
                <p className="text-gray-600 text-lg mb-1">support@ignxn.com</p>
                <p className="text-gray-400 text-sm font-bold">Responds within 24 hours</p>
                <a href="mailto:support@ignxn.com" className="inline-block mt-4 text-brand-red font-black uppercase tracking-widest text-xs border-b-2 border-brand-red pb-1 hover:text-black hover:border-black transition-all">
                  Open Mail App
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <p className="text-gray-500 font-medium italic">
                  Note: For order-related inquiries, please include your Order ID or the phone number used during checkout.
               </p>
            </div>
          </div>

          {/* Form Placeholder */}
          <div className="bg-brand-beige rounded-2xl p-8 flex flex-col justify-center text-center">
             <div className="bg-white/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={40} className="text-gray-300" />
             </div>
             <h3 className="font-bold text-lg mb-4 text-gray-400 uppercase tracking-widest">Message Center</h3>
             <p className="text-gray-600 mb-8 font-medium">
               We've moved all support to direct email to ensure no messages are lost. Tap the button to reach our dedicated support team.
             </p>
             <a 
               href="mailto:support@ignxn.com" 
               className="w-full py-5 bg-brand-black text-white font-black uppercase tracking-widest rounded-xl hover:bg-brand-red transition-all shadow-lg transform hover:-translate-y-1 block"
             >
               Send Email
             </a>
          </div>
        </div>

        {/* Marketplaces */}
        <div className="mb-20">
           <h2 className="text-3xl font-heading font-black text-center mb-10">OTHER PLATFORMS</h2>
           <div className="grid md:grid-cols-3 gap-6">
               {['Flipkart', 'Amazon', 'Meesho'].map(store => (
                   <div key={store} className="bg-gray-100 rounded-2xl p-8 text-center border-2 border-dashed border-gray-300 opacity-60">
                        <ShoppingBag size={40} className="mx-auto mb-4 text-gray-400" />
                        <h3 className="text-xl font-bold text-gray-500 mb-2">{store} Store</h3>
                        <span className="bg-gray-200 text-gray-500 text-[10px] font-bold uppercase px-3 py-1 rounded-full tracking-widest">Coming 2025</span>
                   </div>
               ))}
           </div>
        </div>

      </div>
    </div>
  );
};