import React from 'react';
import { useNavigate, Link } from '../App';
import { ArrowRight, Package, ArrowLeft, Building2, TrendingUp, ShieldCheck, DollarSign } from 'lucide-react';
import { APP_CONFIG } from '../config';

export const Bundles: React.FC = () => {
  const navigate = useNavigate();
  const { SINGLE_UNIT, BUNDLE_2, BUNDLE_3, BULK_UNIT, DELIVERY } = APP_CONFIG.PRICING;

  // Calculate savings for display
  const save2 = (SINGLE_UNIT * 2) - BUNDLE_2;
  const percent2 = Math.round((save2 / (SINGLE_UNIT * 2)) * 100);
  
  const save3 = (SINGLE_UNIT * 3) - BUNDLE_3;
  const percent3 = Math.round((save3 / (SINGLE_UNIT * 3)) * 100);

  const saveBulk = SINGLE_UNIT - BULK_UNIT;
  const percentBulk = Math.round((saveBulk / SINGLE_UNIT) * 100);

  return (
    <div className="min-h-screen bg-brand-beige">
      
      {/* Hero with Banner Image */}
      <div 
         className="relative bg-brand-black text-white py-24 bg-cover bg-center"
         style={{ backgroundImage: "url('/banner.png')" }}
      >
         {/* Overlay */}
         <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/60"></div>
         
         <div className="absolute top-4 left-4 z-20">
            <Link 
            to="/"
            className="flex items-center gap-2 text-white/80 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm px-4 border border-white/10"
            >
            <ArrowLeft size={18} /> Back
            </Link>
        </div>

         <div className="container mx-auto px-6 relative z-10 text-center">
            <span className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-2 block animate-pulse">The More You Burn, The More You Save</span>
            <h1 className="text-4xl md:text-6xl font-heading font-black mb-6 drop-shadow-xl">PRICING & BUNDLES</h1>
            <p className="text-gray-200 text-xl max-w-2xl mx-auto mb-8 font-medium drop-shadow-md">
              Mix and match any lighter designs from our collection. The discount is automatically applied in your cart.
            </p>
         </div>
      </div>

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        
        {/* Pricing Tiers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Tier 1 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow hover:border-brand-orange/30 group">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mb-4 group-hover:bg-brand-orange group-hover:text-black transition-colors">
               <span className="font-black text-xl">1</span>
             </div>
             <h3 className="text-xl font-bold font-heading mb-2">Buy Any 1</h3>
             <p className="text-gray-500 text-sm mb-6">Just testing the waters.</p>
             <div className="mt-auto">
               <span className="text-3xl font-black text-brand-black">₹{SINGLE_UNIT}</span>
             </div>
          </div>

          {/* Tier 2 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow hover:border-brand-orange/30 group relative overflow-hidden">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mb-4 group-hover:bg-brand-orange group-hover:text-black transition-colors">
               <span className="font-black text-xl">2</span>
             </div>
             <h3 className="text-xl font-bold font-heading mb-2">Buy Any 2</h3>
             <p className="text-gray-500 text-sm mb-4">One for you, one for a friend.</p>
             
             <div className="bg-green-50 px-3 py-2 rounded-lg mb-4 w-full">
                <div className="flex justify-between items-center text-xs font-bold text-green-700">
                    <span>Save ₹{save2}</span>
                    <span>~{percent2}% OFF</span>
                </div>
             </div>

             <div className="mt-auto">
               <span className="text-xs text-red-500 font-bold line-through">₹{SINGLE_UNIT * 2}</span>
               <div className="text-3xl font-black text-brand-black">₹{BUNDLE_2}</div>
             </div>
          </div>

          {/* Tier 3 */}
          <div className="bg-brand-orange text-brand-black rounded-3xl p-6 shadow-lg border border-brand-orange flex flex-col items-center text-center transform scale-105 z-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider">Most Popular</div>
             <div className="w-12 h-12 bg-black/10 rounded-full flex items-center justify-center text-black mb-4">
               <span className="font-black text-xl">3</span>
             </div>
             <h3 className="text-xl font-bold font-heading mb-2">Buy Any 3</h3>
             <p className="text-brand-black/70 text-sm font-bold mb-4">The perfect collection starter.</p>

             <div className="bg-white/50 px-3 py-2 rounded-lg mb-4 w-full border border-black/5">
                <div className="flex justify-between items-center text-xs font-black text-brand-black">
                    <span>Save ₹{save3}</span>
                    <span>~{percent3}% OFF</span>
                </div>
             </div>

             <div className="mt-auto">
               <span className="text-xs text-brand-black/50 font-bold line-through">₹{SINGLE_UNIT * 3}</span>
               <div className="text-4xl font-black">₹{BUNDLE_3}</div>
             </div>
          </div>

          {/* Tier 4 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow hover:border-brand-orange/30 group">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mb-4 group-hover:bg-brand-orange group-hover:text-black transition-colors">
               <span className="font-black text-xl">4+</span>
             </div>
             <h3 className="text-xl font-bold font-heading mb-2">Buy Any 4+</h3>
             <p className="text-gray-500 text-sm mb-4">Bulk savings for everyone.</p>

             <div className="bg-green-50 px-3 py-2 rounded-lg mb-4 w-full">
                <div className="flex justify-between items-center text-xs font-bold text-green-700">
                    <span>Save ₹{saveBulk}/ea</span>
                    <span>~{percentBulk}% OFF</span>
                </div>
             </div>

             <div className="mt-auto">
               <span className="text-xs text-red-500 font-bold line-through">₹{SINGLE_UNIT} each</span>
               <div className="text-3xl font-black text-brand-black">₹{BULK_UNIT}<span className="text-sm font-bold text-gray-500">/ea</span></div>
             </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
           <div>
              <h2 className="text-3xl font-heading font-black mb-6">HOW IT WORKS</h2>
              <div className="space-y-6">
                {[
                  "Browse the 'Explore' page and add any lighters to your cart.",
                  "Mix and match styles - the discount applies to any combination.",
                  "Your cart will automatically update with the bundle price.",
                  "Checkout securely via WhatsApp."
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-beige flex items-center justify-center font-bold text-brand-red flex-shrink-0 border border-brand-red/10">
                      {i + 1}
                    </div>
                    <p className="font-bold text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={() => navigate('/explore')}
                className="mt-8 bg-brand-red text-white px-8 py-4 rounded-full font-black uppercase tracking-widest shadow-lg hover:bg-brand-black transition-all flex items-center gap-2"
              >
                Start Shopping <ArrowRight size={20} />
              </button>
           </div>
           
           <div className="bg-brand-beige rounded-2xl p-8 border border-gray-200 text-center">
              <Package size={64} className="mx-auto text-brand-orange mb-4" />
              <h3 className="font-bold text-xl mb-2">Flat Rate Delivery</h3>
              <p className="text-gray-600 mb-4 text-lg">We ship anywhere in the country for a simple flat fee.</p>
              <div className="bg-white inline-block px-6 py-3 rounded-xl shadow-sm border border-gray-100">
                <span className="text-gray-500 font-bold text-sm uppercase mr-2">Delivery Cost</span>
                <span className="text-2xl font-black text-brand-black">₹{DELIVERY}</span>
              </div>
           </div>
        </div>

        {/* Corporate / Shop Logos Bulk Section */}
        <div className="bg-gradient-to-br from-brand-black to-gray-900 text-white rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl mb-16">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="max-w-xl">
                 <div className="flex items-center gap-3 mb-6">
                    <Building2 className="text-brand-orange" size={40} />
                    <h2 className="text-3xl md:text-5xl font-heading font-black uppercase">Corporate & Shop Orders</h2>
                 </div>
                 <p className="text-gray-400 text-xl leading-relaxed mb-6">
                    Boost your brand visibility or stock your shop with premium custom lighters. Perfect for promotional gifts, merchandise, or employee kits.
                 </p>
                 <ul className="space-y-3 mb-8">
                    {['Wholesale pricing for 50+ units', 'Professional logo placement & design assist', 'Premium packaging options', 'Bulk shipping to multiple locations'].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 font-bold text-sm">
                          <div className="w-2 h-2 bg-brand-orange rounded-full"></div> {item}
                       </li>
                    ))}
                 </ul>
              </div>
              <div className="shrink-0">
                 <a 
                   href="mailto:support@ignxn.com?subject=Bulk/Corporate Order Inquiry" 
                   className="bg-brand-orange text-brand-black px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl inline-block"
                 >
                    Get a Custom Quote
                 </a>
              </div>
           </div>
           {/* Decorative background elements */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        {/* Why Us Section - Updated Content */}
        <div className="bg-white rounded-3xl p-8 mb-8 border border-gray-100 shadow-sm">
           <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-heading font-black mb-4 uppercase">WHY IGNXN?</h2>
                <div className="w-16 h-1 bg-brand-orange mx-auto rounded-full"></div>
                <p className="text-gray-500 mt-4 max-w-xl mx-auto">We compared our prices against India's leading custom print providers. See the difference yourself.</p>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 bg-gray-50 rounded-2xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                    <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mx-auto mb-4">
                        <TrendingUp size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Beat Printo's ₹449</h3>
                    <p className="text-gray-500 text-sm">
                        Corporate giants charge ₹449+ for a single printed lighter. We offer the same high-quality print for just <strong className="text-brand-black">₹{SINGLE_UNIT}</strong>.
                    </p>
                </div>
                
                <div className="p-6 bg-gray-50 rounded-2xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                    <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Beat IGP's ₹699</h3>
                    <p className="text-gray-500 text-sm">
                        Gift portals add huge markups for "personalization". We give you the same custom flexibility without the premium price tag.
                    </p>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                    <div className="w-16 h-16 bg-brand-black/10 text-brand-black rounded-full flex items-center justify-center mx-auto mb-4">
                        <DollarSign size={32} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Bulk from 4 Units</h3>
                    <p className="text-gray-500 text-sm">
                        Most vendors require 50-100 units for wholesale rates. We unlock our bulk price of <strong className="text-brand-black">₹{BULK_UNIT}</strong> starting at just 4 units.
                    </p>
                </div>
           </div>

           <div className="text-center mt-10">
                <Link to="/report" className="inline-flex items-center gap-2 text-brand-red font-black uppercase tracking-widest border-b-2 border-brand-red pb-1 hover:text-black hover:border-black transition-all">
                    View Full Competitor Comparison <ArrowRight size={16} />
                </Link>
           </div>
        </div>

      </div>
    </div>
  );
};