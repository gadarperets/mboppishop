import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  TrendingUp, Package, ShoppingBag, Euro, ArrowUpRight, ArrowDownRight,
  Star, Eye, BookOpen, Store, MapPin, Percent,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { getOrdersBySeller } from "../data/orders";
import { useCurrency } from "../context/CurrencyContext";
import SellerSidebar from "../components/SellerSidebar";

export default function SellerDashboard() {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const { getBySeller, sellers, products: allProducts } = useProducts();
  if (!user) return null;

  const isVendor = user.role === "vendor";
  const sellerMeta = sellers.find((s) => s.userId === user.id);

  // ── VENDOR: sees all products from boutiques & creators ──
  // ── BOUTIQUE/CREATOR: sees only their own products ──
  const visibleProducts = isVendor ? allProducts : getBySeller(user.id);
  const sellerOrders = getOrdersBySeller(user.id);

  const revenue = sellerOrders.reduce((sum, o) => {
    const sellerItems = o.items.filter((i) => i.sellerId === user.id);
    return sum + sellerItems.reduce((s, i) => s + i.price * i.quantity, 0);
  }, 0);

  const avgRating = visibleProducts.length > 0
    ? (visibleProducts.reduce((s, p) => s + p.rating, 0) / visibleProducts.length).toFixed(1)
    : "0";

  const lowStock = visibleProducts.filter((p) => p.stock <= 3);

  // Count active sellers (boutiques + creators with products)
  const activeSellers = sellers.filter((s) => getBySeller(s.userId).length > 0);

  // Mock monthly data for chart
  const monthlyData = [
    { month: "Juil", value: 320 }, { month: "Août", value: 480 }, { month: "Sept", value: 410 },
    { month: "Oct", value: 620 }, { month: "Nov", value: 780 }, { month: "Déc", value: 950 },
  ];
  const maxVal = Math.max(...monthlyData.map((d) => d.value));

  const stats = isVendor
    ? [
        { label: "Produits disponibles", value: String(visibleProducts.length), icon: Package, trend: "Catalogue", up: null, color: "#d4922f" },
        { label: "Boutiques actives", value: String(activeSellers.filter((s) => s.role === "boutique").length), icon: Store, trend: "En ligne", up: null, color: "#7a8b6f" },
        { label: "Créateurs actifs", value: String(activeSellers.filter((s) => s.role === "seller").length), icon: BookOpen, trend: "En ligne", up: null, color: "#5c4a32" },
        { label: "Note moyenne", value: `${avgRating}/5`, icon: Star, trend: "+0.2", up: true, color: "#c9a84c" },
      ]
    : [
        { label: "Revenu total", value: formatPrice(revenue), icon: Euro, trend: "+12.5%", up: true, color: "#d4922f" },
        { label: "Commandes", value: String(sellerOrders.length), icon: ShoppingBag, trend: "+8.2%", up: true, color: "#7a8b6f" },
        { label: "Produits actifs", value: String(visibleProducts.length), icon: Package, trend: "Stable", up: null, color: "#5c4a32" },
        { label: "Note moyenne", value: `${avgRating}/5`, icon: Star, trend: "+0.2", up: true, color: "#c9a84c" },
      ];

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
            Tableau de bord
          </h1>
          <p className="text-stone text-sm mt-1">
            {isVendor
              ? `Bienvenue, ${user.name} 👋 Voici le catalogue des produits disponibles à promouvoir.`
              : `Bienvenue, ${sellerMeta?.sellerName || user.name} 👋 Voici un aperçu de votre activité.`}
          </p>
          {isVendor && user.affiliationCode && (
            <div className="mt-3 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-gold">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">Code d'affiliation</span>
              <span className="font-mono font-bold text-ink tracking-wider">{user.affiliationCode}</span>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <SellerSidebar />

          <div className="flex-1 min-w-0 space-y-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-5 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon size={20} style={{ color: stat.color }} />
                    </div>
                    {stat.up !== null && (
                      <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${stat.up ? "text-sage-dark" : "text-red-500 dark:text-red-400"}`}>
                        {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {stat.trend}
                      </span>
                    )}
                  </div>
                  <p className="font-serif text-2xl font-bold text-ink">{stat.value}</p>
                  <p className="text-xs text-stone mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Revenue chart — only for boutique/creator */}
            {!isVendor && (
            <div className="p-6 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-serif text-lg font-bold text-ink">Évolution du revenu</h2>
                  <p className="text-xs text-stone">6 derniers mois</p>
                </div>
                <TrendingUp size={20} className="text-clay" />
              </div>
              <div className="flex items-end justify-between gap-2 sm:gap-4 h-48">
                {monthlyData.map((d, i) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex-1 flex items-end">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(d.value / maxVal) * 100}%` }}
                        transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
                        className="w-full rounded-t-lg bg-gradient-gold relative group"
                      >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-ink opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {formatPrice(d.value)}
                        </span>
                      </motion.div>
                    </div>
                    <span className="text-xs text-stone">{d.month}</span>
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* Vendor: active sellers overview */}
            {isVendor && (
            <div className="p-6 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-bold text-ink">Boutiques & Créateurs actifs</h2>
                <Link to="/createurs" className="text-clay text-sm font-medium hover:underline">Tout voir</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {activeSellers.map((s) => {
                  const productCount = getBySeller(s.userId).length;
                  return (
                    <div key={s.userId} className="flex items-center gap-3 p-3 rounded-xl bg-sand/40">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-cream font-serif text-sm font-bold shrink-0"
                        style={{ backgroundColor: s.avatarColor }}
                      >
                        {s.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{s.sellerName}</p>
                        <p className="text-xs text-stone flex items-center gap-1">
                          <MapPin size={11} /> {s.location}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`text-xs ${s.role === "boutique" ? "text-clay-dark" : "text-sage-dark"}`}>
                          {s.role === "boutique" ? "🛍️ Boutique" : "🎨 Créateur"}
                        </span>
                        <p className="text-xs text-stone">{productCount} produit{productCount > 1 ? "s" : ""}</p>
                      </div>
                    </div>
                  );
                })}
                {activeSellers.length === 0 && (
                  <p className="text-sm text-stone text-center py-4 col-span-2">
                    Aucune boutique ou créateur n'a encore ajouté de produits.
                  </p>
                )}
              </div>
            </div>
            )}

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent orders — only for boutique/creator */}
              {!isVendor && (
              <div className="p-6 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-lg font-bold text-ink">Commandes récentes</h2>
                  <Link to="/vendeur/commandes" className="text-clay text-sm font-medium hover:underline">Tout voir</Link>
                </div>
                <div className="space-y-3">
                  {sellerOrders.slice(0, 4).map((order) => (
                    <div key={order.id} className="flex items-center gap-3">
                      <img src={order.items[0].productImage} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{order.items[0].productName}</p>
                        <p className="text-xs text-stone">{order.id} · {new Date(order.createdAt).toLocaleDateString("fr-FR")}</p>
                      </div>
                      <span className="text-sm font-semibold text-ink">{formatPrice(order.total)}</span>
                    </div>
                  ))}
                  {sellerOrders.length === 0 && (
                    <p className="text-sm text-stone text-center py-4">Aucune commande pour le moment.</p>
                  )}
                </div>
              </div>
              )}

              {/* Low stock alert — for all */}
              <div className="p-6 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-lg font-bold text-ink">
                    {isVendor ? "Stock faible (catalogue)" : "Stock faible"}
                  </h2>
                  <Link to="/vendeur/produits" className="text-clay text-sm font-medium hover:underline">
                    {isVendor ? "Voir le catalogue" : "Gérer"}
                  </Link>
                </div>
                <div className="space-y-3">
                  {lowStock.length > 0 ? (
                    lowStock.map((p) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-ink truncate">{p.name}</p>
                          <p className="text-xs text-stone">{p.stock} en stock</p>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 text-xs font-semibold">
                          {p.stock === 0 ? "Épuisé" : "Faible"}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-sage-dark">
                      <Package size={16} /> {isVendor ? "Tous les produits sont bien approvisionnés." : "Tous vos produits sont bien approvisionnés."}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Top products — for all */}
            <div className="p-6 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-bold text-ink">
                  {isVendor ? "Produits du catalogue" : "Produits les plus consultés"}
                </h2>
                <Link to="/vendeur/produits" className="text-clay text-sm font-medium hover:underline">
                  {isVendor ? "Voir tout" : "Gérer"}
                </Link>
              </div>
              <div className="space-y-3">
                {visibleProducts.slice(0, 5).map((p, i) => {
                  const sellerMeta = sellers.find((s) => s.userId === p.sellerId);
                  return (
                    <div key={p.id} className="flex items-center gap-3">
                      <span className="text-stone font-serif font-bold w-6">{i + 1}</span>
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{p.name}</p>
                        <p className="text-xs text-stone">
                          {formatPrice(p.price)} · {p.stock} en stock
                          {isVendor && sellerMeta && ` · ${sellerMeta.role === "boutique" ? "🛍️" : "🎨"} ${sellerMeta.sellerName}`}
                        </p>
                      </div>
                      {isVendor && p.vendorCommission && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-clay-pale text-clay-dark text-xs font-semibold">
                          <Percent size={11} /> {p.vendorCommission}%
                        </span>
                      )}
                      <div className="flex items-center gap-1 text-xs text-stone">
                        <Eye size={13} /> {Math.floor(Math.random() * 500 + 100)}
                      </div>
                    </div>
                  );
                })}
                {visibleProducts.length === 0 && (
                  <p className="text-sm text-stone text-center py-4">
                    {isVendor ? "Aucun produit dans le catalogue pour le moment." : "Aucun produit pour le moment."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
