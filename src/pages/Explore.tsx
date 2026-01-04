import React, { useState, useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Product, InventoryData } from '../types';
import { products as ALL_PRODUCTS } from '../data/products';
import { INVENTORY_CONFIG } from '../data/inventory_config';
import { Search, ChevronDown, Filter, Package, ArrowLeft, Palette, Sparkles, Image as ImageIcon } from 'lucide-react';
import { useNavigate, Link } from '../App';
import { APP_CONFIG } from '../config';

interface ExploreProps {
  onAddToCart: (product: Product) => void;
  inventory: InventoryData;
  savedItems: string[];
  onToggleSaved: (id: string) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export const Explore: React.FC<ExploreProps> = ({ onAddToCart, inventory, savedItems, onToggleSaved }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { BUNDLE_3 } = APP_CONFIG.PRICING;
  
  // Extract categories dynamically from config
  const availableCategories = Object.values(INVENTORY_CONFIG)
    .filter(c => c.lighterCount > 0) // Only show categories with enabled lighters
    .map(c => c.name);

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = ALL_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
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
  }, [searchTerm, selectedCategories, priceRange, sortBy]);

  const handleCustomize = (product: Product) => {
    navigate('/customize');
  };

  return (
    <div className="min-h-screen bg-brand-beige pt-16">
      {/* Search Bar Strip - Transparent & Flowing */}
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
                placeholder="Search lighters (e.g. TYPOLIG005)..."
                className="w-full bg-black/5 border border-black/5 rounded-full py-2 pl-9 pr-4 focus:outline-none focus:bg-white focus:border-brand-orange transition-all text-sm font-bold placeholder-gray-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
           </div>

           {/* Desktop Custom CTA */}
           <Link 
             to="/customize" 
             className="hidden md:flex items-center gap-2 bg-brand-black text-white px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-brand-red transition-colors whitespace-nowrap shadow-md"
           >
             <Palette size={14} /> Create Custom
           </Link>

           <button 
             className="md:hidden p-2 text-gray-600"
             onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
           >
             <Filter size={20} />
           </button>
        </div>
      </div>

      {/* Type Toggle Tabs - THIS IS THE TOGGLE CODE */}
      <div className="container mx-auto px-4 mb-4 flex justify-center">
         <div className="bg-white p-1 rounded-full border border-gray-200 shadow-sm inline-flex">
            <button className="px-6 py-2 rounded-full bg-brand-black text-white text-xs font-black uppercase tracking-widest shadow-md">
                Lighters
            </button>
            <Link to="/designs" className="px-6 py-2 rounded-full text-gray-500 hover:bg-gray-50 text-xs font-black uppercase tracking-widest transition-colors">
                Designs
            </Link>
         </div>
      </div>
      
      {/* Bulk Deal Banner */}
      <div className="bg-gradient-to-r from-brand-black to-gray-900 text-white py-2 px-4 shadow-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
             <Package size={16} className="text-brand-orange" />
             <span className="text-xs font-bold">Buy Any 3 for <span className="text-brand-orange">₹{BUNDLE_3}</span></span>
          </div>
          <Link to="/bundles" className="text-xs font-bold underline decoration-brand-orange uppercase tracking-wider">
            Deal Details
          </Link>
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
           
           {/* Custom Banner */}
           <div className="mb-10">
              <Link to="/customize" className="block relative w-full bg-gradient-to-r from-brand-orange to-brand-red rounded-3xl shadow-lg overflow-hidden group hover:shadow-xl transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10"></div>
                  <div className="p-8 md:p-12 flex items-center justify-between relative z-10">
                     <div className="text-white">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md">Service</span>
                          <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest"><Sparkles size={14} className="fill-current"/> Top Rated</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-heading font-black italic uppercase tracking-tight">Design Your Own</h2>
                        <div className="flex items-center gap-3 mt-2">
                            <ImageIcon size={20} className="text-white/80" />
                            <p className="text-white/90 text-sm md:text-lg font-bold">Print Photos, Art, or Logos instantly.</p>
                        </div>
                     </div>
                     <div className="bg-white text-brand-red w-14 h-14 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform hidden sm:flex">
                        <ArrowLeft size={28} className="rotate-180" />
                     </div>
                  </div>
              </Link>
           </div>

           {/* Sort Bar */}
           <div className="flex justify-between items-center mb-8 px-2">
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{filteredProducts.length} LIGHTERS AVAILABLE</p>
             <div className="relative group">
               <select 
                 value={sortBy}
                 onChange={(e) => setSortBy(e.target.value as SortOption)}
                 className="appearance-none bg-white py-2 pl-4 pr-10 rounded-full font-black text-[10px] uppercase tracking-widest text-gray-800 cursor-pointer focus:outline-none shadow-sm border border-gray-100 hover:border-brand-orange transition-colors"
               >
                 <option value="featured">Featured First</option>
                 <option value="price-asc">Price: Low to High</option>
                 <option value="price-desc">Price: High to Low</option>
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
                  onAddToCart={onAddToCart}
                  onCustomize={handleCustomize}
                  stockStatus={inventory[product.id] || inventory['GLOBAL'] || 'IN_STOCK'}
                  isSaved={savedItems.includes(product.id)}
                  onToggleSaved={() => onToggleSaved(product.id)}
                />
              ))}

              {/* More Coming Soon Product Card */}
              <div className="bg-gray-50 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 min-h-[350px] opacity-70 group hover:opacity-100 transition-opacity">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-brand-orange mb-6 shadow-sm group-hover:scale-110 transition-transform">
                      <Sparkles size={32} />
                  </div>
                  <h3 className="font-black text-gray-400 text-xl uppercase leading-none tracking-tight">More Drops<br/>Coming Soon</h3>
                  <p className="text-[10px] text-gray-400 mt-4 font-black uppercase tracking-widest">Weekly Drops Incoming</p>
              </div>
           </div>
           
           {filteredProducts.length === 0 && (
             <div className="text-center py-32 bg-white rounded-[3rem] mt-8 border border-gray-100 shadow-sm">
               <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                  <Search size={40} />
               </div>
               <p className="text-2xl font-black text-gray-400 uppercase tracking-tight">No lighters found</p>
               <button onClick={() => {setSearchTerm(''); setSelectedCategories([])}} className="mt-4 text-brand-red font-black uppercase tracking-widest text-xs border-b-2 border-brand-red hover:text-black hover:border-black transition-all pb-1">Clear Filters</button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};