import React from 'react';
import { Flame, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from '../App';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-brand-wine">
              <Flame size={24} className="fill-current" />
              <span className="text-2xl font-serif font-bold tracking-wider text-white">IGNXN</span>
            </div>
            <p className="text-gray-400 text-sm">
              The premier marketplace for custom and collectible lighters.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/explore" className="hover:text-brand-orange">New Arrivals</Link></li>
              <li><Link to="/designs" className="hover:text-brand-orange">Designs Library</Link></li>
              <li><Link to="/bundles" className="hover:text-brand-orange">Bulk Deals</Link></li>
              <li><Link to="/accessories" className="hover:text-brand-orange">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
             <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-brand-orange">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
              <li><Link to="/shipping" className="hover:text-brand-orange">Shipping & Returns</Link></li>
              <li><Link to="/legal" className="hover:text-brand-orange">Privacy & Terms</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
               <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange hover:text-black transition-colors"><Instagram size={20}/></a>
               <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange hover:text-black transition-colors"><Twitter size={20}/></a>
               <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-brand-orange hover:text-black transition-colors"><Facebook size={20}/></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 IGNXN Marketplace. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 items-center">
            <Link to="/legal" className="hover:text-white">Privacy Policy</Link>
            <Link to="/legal" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};