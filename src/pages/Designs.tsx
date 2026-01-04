import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { designs as ALL_DESIGNS } from '../data/designs';
import { INVENTORY_CONFIG } from '../data/inventory_config';
import { Search, ChevronDown, Filter, Package, ArrowLeft, Image as ImageIcon, Hammer } from 'lucide-react';
import { useNavigate, Link } from '../App';
import { APP_CONFIG } from '../config';

interface DesignsProps {
  onAddToCart?: (product: Product) => void;
  savedItems: string[];
  onToggleSaved: (id: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const Designs: React.FC<DesignsProps> = ({ onAddToCart, savedItems, onToggleSaved }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // --- TOGGLE LOGIC CHECK ---
  if (!APP_CONFIG.ENABLE_DESIGNS_PAGE) {
    return (
      <div className="min-h-screen bg-brand-beige flex flex-col items-center justify-center px-4 pt-16 text-center">
         <div className="w-24 h-24 bg-brand-black rounded-full flex items-center justify-center text-brand-orange mb-6 shadow-xl">
            <Hammer size={48} />
         </div>
         <h1 className="text-4xl md:text-6xl font-heading font-black text-brand-black mb-4 uppercase">Under Construction</h1>
         <p className="text-xl text-gray-500 font-medium max-w-lg mb-8">
           We are currently curating our exclusive design library. Please check back later or explore our lighters collection.
         </p>
         <Link 
           to="/explore" 
           className="bg-brand-red text-white px-8 py-4 rounded-full font-black uppercase tracking-widest shadow-lg hover:bg-brand-black transition-all"
         >
           Browse Lighters
         </Link>
      </div>
    );
  }

  // Extract categories dynamically from config
  const availableCategories = Object.values(INVENTORY_CONFIG)
    .filter(c => c.designCount > 0) // Only show categories with enabled designs
    .map(c => c.name);
  
  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = ALL_DESIGNS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      return matchesSearch && matchesCategory;
    });

    switch (sortBy) {
      case 'price-asc':
        return result.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return result.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return result.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result;
    }
  }, [searchTerm, selectedCategories, sortBy]);

  return (
    <div className="min-h-screen bg-brand-beige pt-16">
      {/* Search Bar Strip */}
      <div className="w-full z-30 py-4">
        <div className="container mx-auto px-4 h-12 flex items-center justify-between gap-4">
           
           <div className="flex items-center gap-2">
             <Link 
               to="/"
               className="p-2 hover:bg-black/5 rounded-full transition-colors text-gray-600"
               title="Go Home"
             >
                <ArrowLeft size={20} />
             </Link>
           </div>
           
           {/* Search Bar */}
           <div className="flex-grow max-w-xl relative">
              <input 
                type="text"
                placeholder="Search designs by ID (e.g. DES045)..."
                className="w-full bg-black/5 border border-black/5 rounded-full py-2 pl-9 pr-4 focus:outline-none focus:bg-white focus:border-brand-orange transition-all text-sm font-bold placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           <button 
             className="md:hidden p-2 text-gray-600"
             onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
           >
             <Filter size={20} />
           </button>
        </div>
      </div>

      {/* Type Toggle Tabs */}
      <div className="container mx-auto px-4 mb-4 flex justify-center">
         <div className="bg-white p-1 rounded-full border border-gray-200 shadow-sm inline-flex">
            <Link to="/explore" className="px-6 py-2 rounded-full text-gray-500 hover:bg-gray-50 text-xs font-black uppercase tracking-widest transition-colors">
                Lighters
            </Link>
            <button className="px-6 py-2 rounded-full bg-brand-black text-white text-xs font-black uppercase tracking-widest shadow-md">
                Designs
            </button>
         </div>
      </div>
      
      {/* Bulk Deal Banner */}
      <div className="bg-gradient-to-r from-brand-black to-gray-900 text-white py-2 px-4 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
             <Package size={16} className="text-brand-orange" />
             <span className="text-xs font-bold">Pick a design for your wrap!</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 flex gap-8 items-start">
        
        {/* Sidebar Filters */}
        <aside className={`w-64 flex-shrink-0 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 ${mobileFiltersOpen ? 'fixed inset-0 z-50 overflow-y-auto block' : 'hidden md:block sticky top-24'}`}>
          <div className="flex justify-between items-center mb-6 md:hidden">
            <span className="font-bold text-lg">Filters</span>
            <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500">Close</button>
          </div>

          <div className="mb-8">
            <h3 className="font-black text-[10px] uppercase tracking-widest text-gray-400 mb-6 border-b pb-2">Collections</h3>
            <div className="space-y-4">
              {availableCategories.map(cat => (
                <div key={cat} className="flex flex-col">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-brand-orange border-brand-orange' : 'border-gray-300 group-hover:border-brand-orange'}`}>
                      {selectedCategories.includes(cat) && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <input 
                      type="checkbox" 
                      className="hidden"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span className={`text-sm font-bold ${selectedCategories.includes(cat) ? 'text-brand-black' : 'text-gray-500'}`}>{cat}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-grow w-full">
           
           {/* Info Banner */}
           <div className="mb-10 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
               <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange shrink-0">
                   <ImageIcon size={32} />
               </div>
               <div>
                   <h2 className="text-2xl font-black font-heading uppercase mb-2">Design Library</h2>
                   <p className="text-gray-500">
                       Browse our extensive catalog of exclusive wraps. 
                   </p>
               </div>
           </div>

           {/* Sort Bar */}
           <div className="flex justify-between items-center mb-8 px-2">
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{filteredProducts.length} DESIGNS AVAILABLE</p>
             <div className="relative group">
               <select 
                 value={sortBy}
                 onChange={(e) => setSortBy(e.target.value as SortOption)}
                 className="appearance-none bg-white py-2 pl-4 pr-10 rounded-full font-black text-[10px] uppercase tracking-widest text-gray-800 cursor-pointer focus:outline-none shadow-sm border border-gray-100 hover:border-brand-orange transition-colors"
               >
                 <option value="featured">Featured First</option>
                 <option value="name-asc">Name: A-Z</option>
               </select>
               <ChevronDown className="absolute right-4 top-2.5 text-gray-500 pointer-events-none" size={14} />
             </div>
           </div>

           {/* Grid */}
           <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={(p) => onAddToCart && onAddToCart(p)}
                  stockStatus={'IN_STOCK'}
                  isSaved={savedItems.includes(product.id)}
                  onToggleSaved={() => onToggleSaved(product.id)}
                />
              ))}
           </div>
           
           {filteredProducts.length === 0 && (
             <div className="text-center py-32 bg-white rounded-[3rem] mt-8 border border-gray-100 shadow-sm">
               <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <Search size={40} />
               </div>
               <p className="text-2xl font-black text-gray-400 uppercase tracking-tight">No designs found</p>
               <button onClick={() => {setSearchTerm(''); setSelectedCategories([])}} className="mt-4 text-brand-red font-black uppercase tracking-widest text-xs border-b-2 border-brand-red hover:text-black hover:border-black transition-all pb-1">Clear Filters</button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};