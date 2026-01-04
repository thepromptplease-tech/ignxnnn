import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, Palette, Truck, Zap, ShieldCheck, Cpu, TrendingUp, DollarSign } from 'lucide-react';
import { Link, useNavigate } from '../App';
import { products } from '../data/products';
import { APP_CONFIG } from '../config';

// Use LIG001 to LIG005 for the Hero Carousel
const HERO_IDS = ['LIG001', 'LIG002', 'LIG003', 'LIG004', 'LIG005'];
const TRENDING_IDS = ['LIG006', 'LIG007', 'LIG008', 'LIG009'];

export const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { SINGLE_UNIT } = APP_CONFIG.PRICING;

  // Get real product objects for Hero
  const heroProducts = HERO_IDS.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;
  // Get real product objects for Trending
  const trendingProducts = TRENDING_IDS.map(id => products.find(p => p.id === id)).filter(Boolean) as typeof products;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroProducts.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroProducts.length]);

  return (
    <div className="w-full bg-brand-beige">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[calc(100vh-64px)] flex flex-col lg:flex-row overflow-hidden pt-16">
        
        {/* LEFT SIDE - Primary Hero Image & CTA */}
        {/* REMOVED PADDING, SET TO FILL CONTAINER COMPLETELY */}
        <div className="w-full h-1/2 lg:h-full lg:w-1/2 relative bg-brand-beige flex items-center justify-center">
            <div className="relative w-full h-full">
                <img 
                  src={heroProducts[currentSlide]?.image || '/hero.png'} 
                  alt="IGNXN Hero Lighter" 
                  className="w-full h-full object-cover object-center transition-all duration-1000"
                />
            </div>
            
            {/* Overlay Gradient for Text Readability on Mobile/Desktop if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>

            <div className="hidden lg:flex absolute bottom-12 left-0 w-full px-6 justify-center z-10">
              <Link to="/explore" className="w-full max-w-md">
                <button className="w-full h-14 bg-brand-red hover:bg-red-700 text-white font-black text-lg uppercase tracking-widest rounded-full shadow-xl shadow-brand-red/30 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                  Shop Collections <ArrowRight size={20} />
                </button>
              </Link>
            </div>
        </div>

        {/* RIGHT SIDE - Product Carousel/Showcase (Image Only) */}
        <div className="w-full h-1/2 lg:h-full lg:w-1/2 relative overflow-hidden bg-white">
             {heroProducts.map((product, index) => (
                <div 
                  key={product.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out flex items-center justify-center p-12 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <div className="w-full h-full relative flex items-center justify-center">
                       <img 
                        src={product.image} 
                        alt={product.id} 
                        className="max-h-full max-w-full object-contain mix-blend-multiply hover:scale-105 transition-transform duration-700"
                       />
                  </div>
                </div>
             ))}

             <div className="flex lg:hidden absolute bottom-8 left-0 w-full px-6 justify-center z-20">
                <Link to="/explore" className="w-full max-w-sm">
                  <button className="w-full h-14 bg-brand-red hover:bg-red-700 text-white font-black text-lg uppercase tracking-widest rounded-full shadow-xl shadow-brand-red/30 flex items-center justify-center gap-2 backdrop-blur-sm bg-opacity-95">
                    Shop Now <ArrowRight size={20} />
                  </button>
                </Link>
             </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center mb-12">
             <h2 className="text-3xl md:text-5xl font-heading font-black text-brand-black mb-4">THE IGNXN PROCESS</h2>
             <div className="w-24 h-2 bg-brand-orange mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: <Flame size={40}/>, title: "Select Lighter", desc: "Browse our diverse collections." },
              { icon: <Palette size={40}/>, title: "Custom Wrap", desc: "Or create your own unique piece via WhatsApp." },
              { icon: <Truck size={40}/>, title: "Crafted & Shipped", desc: "Fast shipping across the country." }
            ].map((step, i) => (
              <div key={i} className="bg-brand-beige p-8 rounded-3xl text-center border border-gray-100 hover:shadow-lg transition-shadow">
                 <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-brand-red mb-4 shadow-md">
                    {step.icon}
                 </div>
                 <h3 className="text-xl font-bold font-heading mb-2">{step.title}</h3>
                 <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COLLECTIONS PREVIEW */}
      <section className="py-20 bg-brand-beige">
          <div className="container mx-auto px-4 max-w-7xl">
             <h2 className="text-4xl font-heading font-black mb-10 text-center">EXPLORE COLLECTIONS</h2>
             <div className="grid md:grid-cols-3 gap-6">
                 {/* 1 */}
                 <Link to="/explore" className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer bg-white border border-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                         <img 
                           src={products[10]?.image} 
                           className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                           loading="lazy" 
                           decoding="async"
                         />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                        <h3 className="text-white text-3xl font-black font-heading mb-1">TYPOGRAPHY</h3>
                        <p className="text-white/80 font-bold">Statement pieces.</p>
                    </div>
                 </Link>
                 {/* 2 */}
                 <Link to="/explore" className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer md:mt-12 bg-white border border-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                         <img 
                           src={products[15]?.image} 
                           className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                           loading="lazy" 
                           decoding="async"
                         />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                        <h3 className="text-white text-3xl font-black font-heading mb-1">ANIME</h3>
                        <p className="text-white/80 font-bold">Limited edition art.</p>
                    </div>
                 </Link>
                 {/* 3 */}
                 <Link to="/explore" className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer bg-white border border-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                         <img 
                           src={products[20]?.image} 
                           className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                           loading="lazy" 
                           decoding="async"
                         />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                        <h3 className="text-white text-3xl font-black font-heading mb-1">PHOTOS</h3>
                        <p className="text-white/80 font-bold">Cinematic captures.</p>
                    </div>
                 </Link>
             </div>
          </div>
      </section>

      {/* 4. CURATED DROPS */}
      <section className="py-16 md:py-24 bg-brand-black text-white">
         <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <div className="flex justify-between items-end mb-8 gap-4">
              <div>
                 <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-2 block">Available Now</span>
                 <h2 className="text-3xl md:text-5xl font-heading font-black">TRENDING</h2>
              </div>
              <Link to="/explore" className="text-white border-b-2 border-brand-orange pb-1 text-sm font-bold">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
               {trendingProducts.map((item, i) => (
                 <Link key={i} to={`/product/${item.id}`} className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer bg-white/5 border border-white/10 hover:border-brand-orange/50 transition-colors">
                    <div className="w-full h-full p-6">
                        <img 
                          src={item.image} 
                          alt={item.id} 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                        />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4 w-full bg-gradient-to-t from-black to-transparent">
                       <h3 className="text-sm font-bold font-heading mb-1 text-gray-300 group-hover:text-white">{item.id}</h3>
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

      {/* 5. TRUST INDICATORS */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 text-center">
             <div className="flex flex-col items-center">
                <Zap size={32} className="text-brand-orange mb-4"/>
                <h4 className="font-bold text-lg">Fast Production</h4>
                <p className="text-sm text-gray-500 max-w-xs">Custom orders ready in 48 hours.</p>
             </div>
             <div className="flex flex-col items-center">
                <ShieldCheck size={32} className="text-brand-orange mb-4"/>
                <h4 className="font-bold text-lg">Premium Wraps</h4>
                <p className="text-sm text-gray-500 max-w-xs">High-definition vinyl skins that last.</p>
             </div>
             <div className="flex flex-col items-center">
                <Flame size={32} className="text-brand-orange mb-4"/>
                <h4 className="font-bold text-lg">50+ Designs</h4>
                <p className="text-sm text-gray-500 max-w-xs">Constantly updated exclusive library.</p>
             </div>
             <div className="flex flex-col items-center">
                <Cpu size={32} className="text-brand-orange mb-4"/>
                <h4 className="font-bold text-lg">Expanding Hardware</h4>
                <p className="text-sm text-gray-500 max-w-xs">Metals, Zippo-styles & Electric Arcs coming soon.</p>
             </div>
        </div>
      </section>

      {/* 6. WHY US SECTION (Moved to Bottom) */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
           <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-heading font-black text-brand-black mb-6 uppercase">WHY IGNXN?</h2>
                <div className="w-24 h-2 bg-brand-orange mx-auto rounded-full mb-8"></div>
           </div>

           <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform">
                    <div className="w-16 h-16 bg-brand-red/10 text-brand-red rounded-full flex items-center justify-center mb-6">
                        <TrendingUp size={32} />
                    </div>
                    <h3 className="font-bold text-2xl font-heading mb-4">₹{SINGLE_UNIT} vs ₹449</h3>
                    <p className="text-gray-600 leading-relaxed">
                        We checked the market. Sites like Printo charge <strong>₹449</strong> for a single custom lighter. IGNXN gives you the same quality for just <strong>₹{SINGLE_UNIT}</strong>.
                    </p>
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform">
                    <div className="w-16 h-16 bg-brand-orange/10 text-brand-orange rounded-full flex items-center justify-center mb-6">
                        <ShieldCheck size={32} />
                    </div>
                    <h3 className="font-bold text-2xl font-heading mb-4">Direct UV Tech</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Cheap stickers peel (Score: 40/100). We use Direct UV Prints or Industrial Vinyls that score <strong>85+</strong> on the durability index, just like premium boutiques.
                    </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:-translate-y-2 transition-transform">
                    <div className="w-16 h-16 bg-brand-black/10 text-brand-black rounded-full flex items-center justify-center mb-6">
                        <DollarSign size={32} />
                    </div>
                    <h3 className="font-bold text-2xl font-heading mb-4">Save ₹400+ per unit</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Don't overpay for "setup fees" at gift portals like IGP. We've optimized our process to give you wholesale rates on single units.
                    </p>
                </div>
           </div>

           <div className="text-center">
                <Link to="/report" className="inline-block bg-white text-brand-black px-8 py-4 rounded-full font-black uppercase tracking-widest border border-gray-200 shadow-md hover:bg-brand-black hover:text-white transition-all">
                    Read the 2025 Market Report
                </Link>
           </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-16 bg-brand-red text-white text-center">
         <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-6xl font-hero font-black mb-6">Ready to Burn?</h2>
            <Link to="/explore">
              <button className="bg-brand-black text-white px-10 py-4 rounded-full font-black text-lg uppercase tracking-widest shadow-2xl hover:scale-105 transition-transform">
                Shop Collection
              </button>
            </Link>
         </div>
      </section>

    </div>
  );
};