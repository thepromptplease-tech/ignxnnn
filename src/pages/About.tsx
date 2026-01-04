import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, Link } from '../App';

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-beige pt-16">
      
      {/* Hero with Banner Image */}
      <div 
        className="relative py-24 md:py-32 bg-cover bg-center"
        style={{ backgroundImage: "url('/banner.png')" }}
      >
         {/* Overlay to ensure text readability */}
         <div className="absolute inset-0 bg-brand-black/70 backdrop-blur-sm"></div>

         <div className="absolute top-8 left-4 z-20">
            <Link 
               to="/"
               className="flex items-center gap-2 text-white/80 hover:text-white font-bold uppercase tracking-widest text-sm transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm px-4 border border-white/10"
            >
               <ArrowLeft size={18} /> Back
            </Link>
         </div>

         <div className="container mx-auto px-6 relative z-10 text-center text-white">
            <h1 className="text-6xl md:text-8xl font-heading font-black mb-6 drop-shadow-lg">IGNXN 2025</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md">
                The new standard in lighter design.
            </p>
         </div>
      </div>

      <div className="container mx-auto px-6 max-w-6xl py-20">
        
        {/* Story */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
           <div className="space-y-6">
              <h2 className="text-4xl font-heading font-black text-brand-black">FRESHLY MINTED</h2>
              <div className="w-20 h-2 bg-brand-red rounded-full"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                IGNXN is here now, in 2025, to disrupt the mundane. We aren't about history; we are about the present. 
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We provide a direct-to-consumer marketplace for high-quality printed and laser-engraved lighters. No middleman, no fluff, just great designs and solid hardware.
              </p>
           </div>
           
           {/* LOGO REPLACEMENT */}
           <div className="relative flex justify-center items-center p-12 bg-brand-black rounded-3xl shadow-2xl">
              <div className="absolute -inset-4 bg-brand-orange/20 rounded-3xl transform rotate-3 -z-10"></div>
              <img 
                src="/logoheader.png" 
                alt="IGNXN Logo" 
                className="w-full max-w-[250px] object-contain drop-shadow-2xl mix-blend-screen" 
              />
           </div>
        </div>

        {/* Mission */}
        <div className="bg-white p-12 rounded-3xl shadow-lg border border-gray-100 text-center">
            <h3 className="text-3xl font-heading font-black mb-6">OUR MISSION</h3>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto font-medium">
                To put a piece of art in your pocket. Whether it's Typography, Photography, or Anime art, we make sure your flame has style.
            </p>
        </div>

      </div>
    </div>
  );
};