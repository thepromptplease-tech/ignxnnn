import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from '../App';
import { ShoppingCart, Menu, X, Heart } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(false);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      scrollTimeout.current = setTimeout(() => {
        setIsVisible(true);
      }, 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/explore', label: 'Lighters' },
    { path: '/customize', label: 'Custom Wrap' },
    { path: '/bundles', label: 'Pricing' }, // Renamed from Bulk Deals
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 bg-brand-red text-white shadow-xl shadow-brand-red/20 h-16 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        
        {/* LOGO AREA - No Hover Effects */}
        <Link 
          to="/" 
          className="flex items-center shrink-0 outline-none select-none bg-transparent hover:bg-transparent active:bg-transparent focus:bg-transparent"
        >
          <div className="flex items-center justify-start w-[180px] md:w-[240px] h-[52px] overflow-hidden bg-transparent">
             <img 
               src="/logoheader.png" 
               className="h-full w-auto object-contain mix-blend-screen pointer-events-none" 
               alt="IGNXN Logo" 
               onError={(e) => {
                 const target = e.target as HTMLImageElement;
                 if (!target.src.includes('/public/')) {
                    target.src = '/public/logoheader.png';
                 }
               }}
             />
          </div>
        </Link>

        {/* Desktop Nav - Visible on MD and up */}
        <nav className="hidden md:flex items-center gap-1 bg-black/10 p-1 rounded-full backdrop-blur-md border border-white/5">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`px-3 lg:px-5 py-2 rounded-full text-[10px] lg:text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                location.pathname === link.path 
                  ? 'bg-white text-brand-red shadow-lg transform scale-105' 
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Saved / Wishlist Link */}
          <Link 
            to="/saved"
            className="p-2 hover:bg-white/10 rounded-full transition-colors hidden sm:flex"
            title="Saved Items"
          >
            <Heart size={24} className="text-white drop-shadow-sm" />
          </Link>

          <Link 
            to="/cart"
            className="relative group p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ShoppingCart size={24} className="text-white drop-shadow-sm" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-white text-[10px] font-black rounded-full flex items-center justify-center border border-brand-red shadow-md">
                {cartCount}
              </span>
            )}
          </Link>
          
          <button className="md:hidden p-2 hover:bg-white/10 rounded-full" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-red border-t border-white/10 absolute w-full shadow-2xl z-50">
          <nav className="flex flex-col p-6 space-y-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-bold uppercase tracking-wider text-white hover:bg-white/10 p-3 rounded-xl transition-colors"
              >
                {link.label}
              </Link>
            ))}
             <Link 
                to="/saved"
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-bold uppercase tracking-wider text-white hover:bg-white/10 p-3 rounded-xl transition-colors flex items-center gap-2"
              >
                Saved Items <Heart size={20} />
              </Link>
          </nav>
        </div>
      )}
    </header>
  );
};