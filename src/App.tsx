import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Customize } from './pages/Customize';
import { Designs } from './pages/Designs'; // New Page
import { Saved } from './pages/Saved'; // New Page
import { Contact } from './pages/Contact';
import { About } from './pages/About';
import { Bundles } from './pages/Bundles';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Legal } from './pages/Legal';
import { Shipping } from './pages/Shipping';
import { ComingSoon } from './pages/ComingSoon';
import { MarketReport } from './pages/MarketReport';
import { Product, CartItem, InventoryData, StockStatus, ProductType } from './types';

// --- CUSTOM ROUTER IMPLEMENTATION ---
const RouterContext = createContext<{ path: string; navigate: (p: string | number) => void }>({ path: '/', navigate: () => {} });

export const useLocation = () => {
  const ctx = useContext(RouterContext);
  return { pathname: ctx.path, search: '', hash: '' };
};

export const useNavigate = () => {
  const ctx = useContext(RouterContext);
  return ctx.navigate;
};

export const useParams = () => {
  const { path } = useContext(RouterContext);
  const match = path.match(/^\/product\/([^/]+)/);
  if (match) return { id: match[1] };
  return {};
};

export const Link = ({ to, children, className, ...props }: any) => {
  const navigate = useNavigate();
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };
  return <a href={`#${to}`} onClick={handleClick} className={className} {...props}>{children}</a>;
};

export const HashRouter = ({ children }: { children?: ReactNode }) => {
  const [path, setPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handler = () => {
        const p = window.location.hash.slice(1) || '/';
        setPath(p);
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = (newPath: string | number) => {
    if (typeof newPath === 'number') {
        window.history.go(newPath);
        return;
    }
    window.location.hash = newPath;
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const Routes = ({ children }: { children?: ReactNode }) => {
    return <>{children}</>;
};

export const Route = ({ path, element }: { path: string, element: ReactNode }) => {
  const { path: currentPath } = useContext(RouterContext);
  let match = false;
  if (path.includes(':')) {
     const regex = new RegExp('^' + path.replace(/:[^\s/]+/g, '([^/]+)') + '$');
     match = regex.test(currentPath);
  } else {
     match = currentPath === path;
  }
  return match ? <>{element}</> : null;
};

// ScrollToTop component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [inventory, setInventory] = useState<InventoryData>({});
  
  // Saved Items Logic (Wishlist)
  const [savedItems, setSavedItems] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ignxn_saved_items');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ignxn_saved_items', JSON.stringify(savedItems));
  }, [savedItems]);

  const toggleSaved = (productId: string) => {
    setSavedItems(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = (product: Product, productType: ProductType = 'PHYSICAL', baseModel: string = 'Disposable Standard', isCustomized: boolean = false) => {
    setCart(prevCart => {
      // Check if same product with same type/model/customization exists
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && 
                item.isCustomized === isCustomized && 
                item.productType === productType &&
                item.baseModel === baseModel
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += 1;
        return newCart;
      } else {
        return [...prevCart, { ...product, quantity: 1, isCustomized, productType, baseModel }];
      }
    });
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const updateCartItem = (index: number, updates: Partial<CartItem>) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      newCart[index] = { ...newCart[index], ...updates };
      if (newCart[index].quantity < 1) newCart[index].quantity = 1;
      return newCart;
    });
  };

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans">
        <Header cartCount={cartItemCount} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/explore" 
              element={
                <Explore 
                  onAddToCart={(p) => addToCart(p, 'PHYSICAL', 'Disposable Standard', false)} 
                  inventory={inventory} 
                  savedItems={savedItems}
                  onToggleSaved={toggleSaved}
                />
              } 
            />
            <Route 
              path="/designs" 
              element={
                <Designs 
                  onAddToCart={(p) => addToCart(p, 'PHYSICAL', 'Disposable Standard', false)} 
                  savedItems={savedItems}
                  onToggleSaved={toggleSaved}
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={
                <ProductDetail 
                  onAddToCart={addToCart} 
                  inventory={inventory} 
                  savedItems={savedItems}
                  onToggleSaved={toggleSaved}
                />
              } 
            />
            <Route 
              path="/saved" 
              element={
                <Saved 
                  savedItems={savedItems} 
                  onToggleSaved={toggleSaved} 
                  onAddToCart={(p) => addToCart(p, 'PHYSICAL', 'Disposable Standard', false)}
                  inventory={inventory}
                />
              } 
            />
            <Route 
              path="/customize" 
              element={
                 <Customize 
                    onAddToCart={(p, type, model) => addToCart(p, type, model, true)} 
                 />
              } 
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/bundles" element={<Bundles />} />
            <Route path="/report" element={<MarketReport />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/accessories" element={<ComingSoon />} />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cart} 
                  onRemoveItem={removeFromCart} 
                  onUpdateItem={updateCartItem}
                />
              } 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;