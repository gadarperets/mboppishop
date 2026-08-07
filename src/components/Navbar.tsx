import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Heart, ShoppingBag, Menu, X, User, ChevronDown,
  LogOut, LayoutDashboard, Home, Store, Sparkles, Info,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useCurrency } from "../context/CurrencyContext";
import { useProducts } from "../context/ProductContext";
import { categories } from "../data/products";
import CurrencySwitcher from "./CurrencySwitcher";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { totalItems, openCart, favorites } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { formatPrice } = useCurrency();
  const { products: allProducts } = useProducts();
  const products = allProducts.filter((p) => p.sellerId !== "admin");
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const navLinks = [
    { to: "/boutique", label: "Boutique", icon: Store },
    { to: "/createurs", label: "Créateurs", icon: User },
    { to: "/vitrine", label: "Vitrine d'Offres", icon: Sparkles },
    { to: "/a-propos", label: "À propos", icon: Info },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass border-b border-sand-dark/60`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Left: Hamburger (mobile) + Logo */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden p-2.5 -ml-2 text-ink-soft hover:text-clay transition-colors touch-manipulation"
                aria-label="Ouvrir le menu"
              >
                <Menu size={24} />
              </button>
              <Link
                to="/"
                className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-ink tracking-tight"
              >
                MboppiShop
              </Link>
            </div>

            {/* Center: Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors ${
                    location.pathname.startsWith(link.to)
                      ? "text-clay"
                      : "text-ink-soft hover:text-clay"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-0.5 sm:gap-1">
              <div className="hidden sm:block">
                <CurrencySwitcher />
              </div>
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-ink-soft hover:text-clay transition-colors touch-manipulation"
                aria-label="Rechercher"
              >
                <Search size={20} />
              </button>
              <Link
                to="/favoris"
                className="p-2.5 text-ink-soft hover:text-clay transition-colors relative touch-manipulation"
                aria-label="Favoris"
              >
                <Heart size={20} />
                {favorites.length > 0 && (
                  <span className="absolute top-0 right-0 min-w-[16px] h-4 bg-clay text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <button
                onClick={openCart}
                className="p-2.5 text-ink-soft hover:text-clay transition-colors relative touch-manipulation"
                aria-label="Panier"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 min-w-[16px] h-4 bg-clay text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Auth (desktop) */}
              {isAuthenticated ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1.5 p-1 ml-1 rounded-full hover:bg-sand transition-colors"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-cream font-serif font-bold text-xs"
                      style={{ backgroundColor: user?.avatarColor }}
                    >
                      {user?.initials}
                    </div>
                    <ChevronDown size={14} className="text-stone" />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-cream rounded-2xl shadow-premium-lg border border-sand-dark overflow-hidden"
                      >
                        <div className="p-4 border-b border-sand-dark">
                          <p className="font-semibold text-ink text-sm">{user?.name}</p>
                          <p className="text-stone text-xs truncate">{user?.email}</p>
                        </div>
                        <div className="p-2">
                          <Link to="/compte" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-ink-soft hover:bg-sand transition-colors">
                            <User size={16} /> Mon compte
                          </Link>
                          {(user?.role === "seller" || user?.role === "boutique" || user?.role === "vendor") && (
                            <Link to="/vendeur" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-ink-soft hover:bg-sand transition-colors">
                              <LayoutDashboard size={16} /> Espace vendeur
                            </Link>
                          )}
                          <button
                            onClick={() => { logout(); navigate("/"); }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-stone hover:bg-sand hover:text-clay transition-colors"
                          >
                            <LogOut size={16} /> Déconnexion
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/connexion"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 ml-1 rounded-full bg-ink text-cream text-sm font-medium hover:bg-clay transition-colors"
                >
                  <User size={16} /> Connexion
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ── Sliding Drawer (left → right) ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[55] bg-ink/50 backdrop-blur-sm lg:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            {/* Drawer panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 z-[56] w-[85vw] max-w-sm bg-cream shadow-2xl lg:hidden flex flex-col"
              style={{ paddingTop: "env(safe-area-inset-top)" }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 h-14 sm:h-16 border-b border-sand-dark shrink-0">
                <Link
                  to="/"
                  className="font-serif text-xl font-bold text-ink"
                  onClick={() => setDrawerOpen(false)}
                >
                  MboppiShop
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 -mr-2 text-ink-soft hover:text-clay transition-colors touch-manipulation"
                  aria-label="Fermer le menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Drawer content (scrollable) */}
              <div className="flex-1 overflow-y-auto">
                {/* User block */}
                {isAuthenticated ? (
                  <div className="px-5 py-4 border-b border-sand-dark/60">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center text-cream font-serif font-bold text-sm shrink-0"
                        style={{ backgroundColor: user?.avatarColor }}
                      >
                        {user?.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-ink text-sm truncate">{user?.name}</p>
                        <p className="text-stone text-xs truncate">{user?.email}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Link
                        to="/compte"
                        className="flex-1 text-center py-2.5 rounded-xl bg-sand text-ink-soft text-sm font-medium hover:bg-sand-dark transition-colors"
                      >
                        Mon compte
                      </Link>
                      {(user?.role === "seller" || user?.role === "boutique" || user?.role === "vendor") && (
                        <Link
                          to="/vendeur"
                          className="flex-1 text-center py-2.5 rounded-xl bg-clay text-white text-sm font-medium hover:bg-clay-dark transition-colors"
                        >
                          Espace vendeur
                        </Link>
                      )}
                    </div>
                    <button
                      onClick={() => { logout(); navigate("/"); }}
                      className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-stone text-sm font-medium hover:bg-sand hover:text-clay transition-colors"
                    >
                      <LogOut size={16} /> Déconnexion
                    </button>
                  </div>
                ) : (
                  <div className="px-5 py-4 border-b border-sand-dark/60">
                    <Link
                      to="/connexion"
                      className="flex items-center justify-center gap-2 py-3 rounded-xl bg-ink text-cream text-sm font-semibold hover:bg-clay transition-colors"
                    >
                      <User size={18} /> Connexion / Inscription
                    </Link>
                  </div>
                )}

                {/* Nav links */}
                <nav className="px-3 py-3">
                  {navLinks.map((link) => {
                    const isActive = location.pathname.startsWith(link.to);
                    return (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                          isActive
                            ? "bg-clay/10 text-clay"
                            : "text-ink-soft hover:bg-sand"
                        }`}
                      >
                        <link.icon size={20} className={isActive ? "text-clay" : "text-stone"} />
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>

                {/* Categories */}
                <div className="px-5 py-3 border-t border-sand-dark/60">
                  <p className="text-xs font-semibold text-stone uppercase tracking-wider mb-2">Catégories</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/boutique/${c.slug}`}
                        className="px-3 py-1.5 rounded-full bg-sand text-ink-soft text-xs font-medium hover:bg-sand-dark transition-colors"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Settings row */}
                <div className="px-5 py-4 border-t border-sand-dark/60 flex items-center justify-between">
                  <span className="text-sm text-stone">Devise & Thème</span>
                  <div className="flex items-center gap-2">
                    <CurrencySwitcher />
                    <ThemeToggle />
                  </div>
                </div>
              </div>

              {/* Drawer footer */}
              <div className="px-5 py-4 border-t border-sand-dark shrink-0" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
                <Link
                  to="/"
                  className="flex items-center gap-2 text-stone text-sm hover:text-clay transition-colors"
                >
                  <Home size={16} /> Retour à l'accueil
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { products: allProducts } = useProducts();
  const products = allProducts.filter((p) => p.sellerId !== "admin");

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const results = query.trim().length >= 2
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 8)
    : [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-2xl mx-auto mt-16 sm:mt-24 bg-cream rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ marginTop: "calc(env(safe-area-inset-top) + 4rem)" }}
      >
        <div className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-sand-dark">
          <Search size={20} className="text-stone shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un produit..."
            className="flex-1 bg-transparent text-ink text-base sm:text-lg placeholder:text-stone/60 outline-none min-w-0"
          />
          <button onClick={onClose} className="text-stone hover:text-ink transition-colors shrink-0">
            <X size={20} />
          </button>
        </div>

        {results.length > 0 && (
          <div className="max-h-[50vh] overflow-y-auto p-2">
            {results.map((p) => {
              const cat = categories.find((c) => c.id === p.categoryId);
              return (
                <button
                  key={p.id}
                  onClick={() => { navigate(`/produit/${p.slug}`); onClose(); }}
                  className="w-full flex items-center gap-3 sm:gap-4 p-3 rounded-xl hover:bg-sand transition-colors text-left"
                >
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-ink font-medium truncate text-sm sm:text-base">{p.name}</p>
                    <p className="text-stone text-xs sm:text-sm">{cat?.name} · {formatPrice(p.price)}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {query.trim().length >= 2 && results.length === 0 && (
          <div className="p-8 text-center text-stone">Aucun résultat pour « {query} »</div>
        )}

        {query.trim().length < 2 && (
          <div className="p-4 sm:p-6">
            <p className="text-stone text-sm mb-3">Catégories populaires</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { navigate(`/boutique/${c.slug}`); onClose(); }}
                  className="px-3 py-1.5 rounded-full bg-sand text-ink-soft text-sm hover:bg-sand-dark transition-colors"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
