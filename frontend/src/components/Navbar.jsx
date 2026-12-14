import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Shield, ShoppingCart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { formatCurrency } from '../utils/formatCurrency';
import Logo from './Logo';

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Shop Catalog', path: '/shop' },
  { label: 'Special Deals', path: '/deals' },
  { label: 'About', path: '/about' }
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [cartBounced, setCartBounced] = useState(false);
  const prevCartCountRef = useRef(cartCount);

  // Cart bounce animation triggered on count increase
  useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      setCartBounced(true);
      const timer = setTimeout(() => setCartBounced(false), 700);
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu whenever user navigates
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const query = searchTerm.trim();
    if (!query) {
      setSuggestions([]);
      setIsSearching(false);
      return undefined;
    }

    setIsSearching(true);
    const searchTimer = window.setTimeout(async () => {
      try {
        const response = await api.getProducts({ search: query });
        setSuggestions((response.data || []).slice(0, 5));
      } catch (error) {
        console.warn('Product search suggestions error:', error);
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 280);

    return () => window.clearTimeout(searchTimer);
  }, [searchTerm]);

  const isActive = (path) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const openProduct = (productId) => {
    navigate(`/product/${productId}`);
    setSearchTerm('');
    setSuggestions([]);
    setMobileMenuOpen(false);
  };

  const searchDropdown = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -6, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -6, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="store-search-dropdown absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border backdrop-blur-xl"
      >
        {isSearching ? (
          <p className="px-4 py-3 text-xs text-slate-400">Searching...</p>
        ) : suggestions.length > 0 ? (
          suggestions.map((product) => (
            <button
              type="button"
              key={product.id}
              onClick={() => openProduct(product.id)}
              className="flex w-full items-center gap-3 border-b border-white/5 px-3 py-2.5 text-left transition-colors last:border-0 hover:bg-violet-500/20 cursor-pointer"
            >
              <img src={product.primary_image || product.image_url} alt="" className="h-10 w-10 rounded-lg bg-[#1e1e2e] object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold text-[#f5f5f7]">{product.name}</span>
                <span className="mt-0.5 block text-[11px] font-mono text-violet-300">{formatCurrency(product.price)}</span>
              </span>
            </button>
          ))
        ) : (
          <p className="px-4 py-3 text-xs text-slate-400">No products found</p>
        )}
      </motion.div>
    </AnimatePresence>
  );

  const searchField = (mobile = false) => (
    <div className={`relative ${mobile ? 'w-full' : 'hidden w-52 xl:w-64 lg:block'}`}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-xl border border-violet-500/25 bg-white/5 py-2.5 pl-9 pr-3 text-xs text-white outline-none transition focus:border-violet-400 focus:bg-white/10 placeholder:text-slate-500"
      />
      {searchTerm.trim() && searchDropdown}
    </div>
  );

  return (
    <motion.header
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`store-header sticky top-0 z-40 border-b transition-all duration-300 ${isScrolled ? 'is-scrolled' : ''}`}
    >
      <div className="mx-auto flex h-[70px] sm:h-[76px] max-w-7xl items-center justify-between gap-3 px-4 text-[#f5f5f7] sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name with micro-interaction */}
        <Link to="/" className="flex min-w-fit shrink-0 items-center gap-2.5 sm:gap-3 group" aria-label="Ahmed Mobile home">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
            <Logo className="w-10 h-10 sm:w-11 sm:h-11" />
          </motion.div>
          <span className="flex min-w-fit shrink-0 flex-col">
            <span className="whitespace-nowrap text-[16px] sm:text-[19px] font-extrabold uppercase leading-tight tracking-tight text-[#f5f5f7] group-hover:text-white transition-colors">
            <span className="whitespace-nowrap">AHMED</span> <span className="whitespace-nowrap text-[#a78bfa] group-hover:text-violet-300 transition-colors">MOBILE</span>
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[7.5px] sm:text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Luxury Tech Accessories
            </span>
          </span>
        </Link>

        {/* Desktop Navigation with Animated Underline */}
        <nav className="hidden h-full items-center gap-6 lg:gap-8 md:flex" aria-label="Main navigation">
          {navigation.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className={`group relative flex h-full items-center text-xs font-extrabold uppercase tracking-wide transition-colors ${
                isActive(path) ? 'text-[#a78bfa]' : 'text-slate-400 hover:text-[#a78bfa]'
              }`}
            >
              {label}
              <motion.span 
                className={`absolute bottom-4 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-purple-400 shadow-[0_0_8px_rgba(167,139,250,0.6)] transition-all duration-300 ${
                  isActive(path) ? 'w-8' : 'w-0 group-hover:w-8'
                }`} 
              />
            </Link>
          ))}
        </nav>

        {/* Right Action Icons */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {searchField()}
          
          {/* Mobile Cart Icon with Bounce Micro-Animation */}
          <Link
            to="/cart"
            className="relative rounded-full p-2.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white sm:hidden"
            title="Shopping cart"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <motion.div
              animate={cartBounced ? { scale: [1, 1.35, 0.9, 1.15, 1], rotate: [0, -12, 12, -6, 0] } : { scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <ShoppingCart className="h-5 w-5" />
            </motion.div>
            <motion.span
              animate={cartBounced ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
              className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-violet-600 px-1 text-[9px] font-extrabold text-white shadow-[0_0_10px_rgba(139,92,246,0.6)]"
            >
              {cartCount}
            </motion.span>
          </Link>
          
          {/* Desktop Cart Button with Bounce Micro-Animation */}
          <Link
            to="/cart"
            className="hidden items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wide text-violet-300 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-500/20 hover:border-violet-400 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] sm:flex"
          >
            <motion.div
              animate={cartBounced ? { scale: [1, 1.35, 0.9, 1.15, 1], rotate: [0, -12, 12, -6, 0] } : { scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <ShoppingCart className="h-3.5 w-3.5" />
            </motion.div>
            <span>Cart</span>
            <motion.span
              animate={cartBounced ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 0.4 }}
              className="px-1.5 py-0.2 rounded-full bg-violet-600 text-[10px] font-mono font-bold text-white shadow-sm"
            >
              {cartCount}
            </motion.span>
          </Link>
          
          {/* Admin Login Link with Smooth Scale on Hover */}
          <Link
            to="/admin-login"
            className="hidden rounded-full p-2 text-slate-400 transition-all hover:bg-white/10 hover:text-violet-300 hover:scale-110 lg:flex"
            title="Admin login"
            aria-label="Admin login"
          >
            <Shield className="h-4 w-4" />
          </Link>

          {/* Mobile Menu Button with smooth icon transition */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Collapsible Mobile & Tablet Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0d0d0f]/98 backdrop-blur-xl px-4 py-4 text-xs font-extrabold uppercase tracking-wide md:hidden shadow-2xl"
            aria-label="Mobile navigation"
          >
            <div className="mb-3">
              {searchField(true)}
            </div>
            <div className="space-y-1">
              {navigation.map(({ label, path }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 transition-colors ${
                    isActive(path)
                      ? 'bg-violet-500/15 text-[#a78bfa] font-black'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                to="/admin-login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-slate-400 hover:bg-white/5 hover:text-violet-300 transition-colors"
              >
                <Shield className="h-4 w-4 text-violet-400" />
                <span>Admin Login</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}