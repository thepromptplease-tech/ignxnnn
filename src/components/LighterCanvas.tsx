import React from 'react';

interface LighterCanvasProps {
  baseImage?: string;
  overlayText?: string;
  overlayImage?: string; // Generated or Uploaded
}

export const LighterCanvas: React.FC<LighterCanvasProps> = ({ baseImage, overlayText, overlayImage }) => {
  return (
    <div className="relative w-64 h-96 mx-auto group perspective-1000">
      {/* Lighter Body Shape (CSS Masking or Border Radius) */}
      <div 
        className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-2 border-gray-400 bg-gradient-to-br from-gray-200 to-gray-400 transform transition-transform duration-500 group-hover:rotate-y-12"
        style={{
          boxShadow: 'inset -5px -5px 20px rgba(0,0,0,0.3), inset 5px 5px 20px rgba(255,255,255,0.8), 10px 10px 30px rgba(0,0,0,0.5)'
        }}
      >
        {/* Metal Texture/Shine Overlay */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-transparent via-white/30 to-transparent opacity-50"></div>
        
        {/* Lid Separator Line */}
        <div className="absolute top-1/4 left-0 w-full h-[2px] bg-black/20 z-20 shadow-sm"></div>

        {/* Content Layer */}
        <div className="absolute inset-0 z-10 bg-gray-100 flex items-center justify-center overflow-hidden">
          {overlayImage ? (
             <img src={overlayImage} alt="Custom Design" className="w-full h-full object-cover" />
          ) : baseImage ? (
            <img src={baseImage} alt="Design" className="w-full h-full object-cover" />
          ) : (
            <div className="text-gray-400 font-serif text-sm">Select a Design</div>
          )}

          {/* Text Overlay */}
          {overlayText && (
            <div className="absolute bottom-1/3 w-full text-center px-4">
              <span className="font-serif text-2xl font-bold text-black drop-shadow-md tracking-wider mix-blend-multiply opacity-90 break-words">
                {overlayText}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Hinge Detail */}
      <div className="absolute top-[25%] -left-[6px] w-[6px] h-8 bg-gray-500 rounded-l-md z-0 shadow-inner"></div>
      
      {/* Reflection helper */}
      <div className="absolute -bottom-10 left-0 w-full h-8 bg-black/20 blur-xl rounded-[100%]"></div>
    </div>
  );
};