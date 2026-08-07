import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Package, MapPin, CreditCard, LogOut, ChevronRight, ShoppingBag, Store, Heart,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getOrdersByUser, getTransactionByOrder } from "../data/orders";
import { useCurrency } from "../context/CurrencyContext";
import type { OrderStatus } from "../lib/types";

const statusLabels: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: "En attente", color: "bg-stone/20 text-stone" },
  paid: { label: "Payée", color: "bg-clay-pale text-clay-dark" },
  shipped: { label: "Expédiée", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  delivered: { label: "Livrée", color: "bg-sage/20 text-sage-dark" },
  cancelled: { label: "Annulée", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" },
};

export default function Account() {
  const { user, logout } = useAuth();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");

  if (!user) {
    navigate("/connexion");
    return null;
  }

  const userOrders = getOrdersByUser(user.id);

  const tabs = [
    { id: "orders", label: "Mes commandes", icon: Package },
    { id: "addresses", label: "Adresses", icon: MapPin },
    { id: "payment", label: "Paiement", icon: CreditCard },
    ...((user.role === "seller" || user.role === "boutique" || user.role === "vendor") ? [{ id: "seller", label: "Espace vendeur", icon: Store }] : []),
  ];

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-cream font-serif text-xl font-bold shrink-0"
              style={{ backgroundColor: user.avatarColor }}
            >
              {user.initials}
            </div>
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">{user.name}</h1>
              <p className="text-stone text-sm">{user.email}</p>
              {user.boutiqueName && (
                <p className="text-stone text-sm mt-0.5">🛍️ {user.boutiqueName} — {user.boutiqueLocation}</p>
              )}
            </div>
          </div>

          {/* Affiliation code badge for vendors */}
          {user.affiliationCode && (
            <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-gold">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">Code d'affiliation</span>
              <span className="font-mono font-bold text-ink tracking-wider">{user.affiliationCode}</span>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-56 shrink-0">
            <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "seller") navigate("/vendeur");
                    else setActiveTab(tab.id);
                  }}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-clay text-white"
                      : "text-ink-soft hover:bg-sand"
                  }`}
                >
                  <tab.icon size={18} /> {tab.label}
                </button>
              ))}
              <button
                onClick={() => { logout(); navigate("/"); }}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-stone hover:text-clay transition-colors whitespace-nowrap"
              >
                <LogOut size={18} /> Déconnexion
              </button>
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === "orders" && (
              <div>
                <h2 className="font-serif text-xl font-bold text-ink mb-4">Mes commandes</h2>
                {userOrders.length === 0 ? (
                  <div className="p-10 rounded-2xl bg-sand/50 border border-sand-dark text-center">
                    <ShoppingBag size={40} className="text-sand-dark mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-ink-soft mb-4">Aucune commande pour le moment.</p>
                    <Link to="/boutique" className="text-clay font-semibold hover:underline">Explorer la boutique →</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userOrders.map((order) => {
                      const txn = getTransactionByOrder(order.id);
                      return (
                        <motion.div
                          key={order.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-5 rounded-2xl bg-sand/40 border border-sand-dark/40"
                        >
                          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                            <div>
                              <p className="font-semibold text-ink">{order.id}</p>
                              <p className="text-xs text-stone">
                                {new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                              </p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusLabels[order.status].color}`}>
                              {statusLabels[order.status].label}
                            </span>
                          </div>
                          <div className="flex gap-3 flex-wrap">
                            {order.items.map((item) => (
                              <div key={item.productId} className="flex items-center gap-2">
                                <img src={item.productImage} alt={item.productName} className="w-12 h-12 rounded-lg object-cover" />
                                <div>
                                  <p className="text-sm font-medium text-ink line-clamp-1">{item.productName}</p>
                                  <p className="text-xs text-stone">×{item.quantity} · {formatPrice(item.price)}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between mt-3 pt-3 border-t border-sand-dark/40">
                            <span className="text-sm text-stone">
                              {txn ? `SebPay · ${txn.cardBrand} ••${txn.cardLast4}` : order.paymentMethod}
                            </span>
                            <span className="font-serif text-lg font-bold text-ink">{formatPrice(order.total)}</span>
                          </div>
                          {order.trackingNumber && (
                            <p className="text-xs text-stone mt-2">Suivi : {order.trackingNumber}</p>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <h2 className="font-serif text-xl font-bold text-ink mb-4">Adresses de livraison</h2>
                <div className="p-6 rounded-2xl bg-sand/40 border border-sand-dark/40">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-ink mb-1">Adresse principale</p>
                      <p className="text-sm text-ink-soft">{user.name}</p>
                      <p className="text-sm text-ink-soft">12 rue de la Paix</p>
                      <p className="text-sm text-ink-soft">75002 Paris, France</p>
                    </div>
                    <button className="text-clay text-sm font-medium hover:underline">Modifier</button>
                  </div>
                </div>
                <button className="mt-4 px-5 py-2.5 rounded-full border border-ink/15 text-ink font-semibold text-sm hover:bg-ink hover:text-cream transition-colors">
                  + Ajouter une adresse
                </button>
              </div>
            )}

            {activeTab === "payment" && (
              <div>
                <h2 className="font-serif text-xl font-bold text-ink mb-4">Moyens de paiement</h2>
                <div className="p-6 rounded-2xl bg-sand/40 border border-sand-dark/40 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center">
                    <CreditCard size={22} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-ink">Visa •••• 4242</p>
                    <p className="text-xs text-stone">Expire 12/26 · Sécurisé par SebPay</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sage/20 text-sage-dark text-xs font-semibold">Par défaut</span>
                </div>
                <button className="mt-4 px-5 py-2.5 rounded-full border border-ink/15 text-ink font-semibold text-sm hover:bg-ink hover:text-cream transition-colors">
                  + Ajouter une carte
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
