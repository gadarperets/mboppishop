import { motion } from "framer-motion";
import { Package, MapPin, Mail, Truck, CheckCircle2, Clock } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getOrdersBySeller, getTransactionByOrder } from "../data/orders";
import { useCurrency } from "../context/CurrencyContext";
import SellerSidebar from "../components/SellerSidebar";
import type { OrderStatus } from "../lib/types";

const statusLabels: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: "En attente", color: "bg-stone/20 text-stone" },
  paid: { label: "Payée", color: "bg-clay-pale text-clay-dark" },
  shipped: { label: "Expédiée", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
  delivered: { label: "Livrée", color: "bg-sage/20 text-sage-dark" },
  cancelled: { label: "Annulée", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" },
};

export default function SellerOrders() {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  if (!user) return null;

  const sellerOrders = getOrdersBySeller(user.id);

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">Commandes</h1>
          <p className="text-stone text-sm mt-1">{sellerOrders.length} commande{sellerOrders.length > 1 ? "s" : ""} reçue{sellerOrders.length > 1 ? "s" : ""}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <SellerSidebar />

          <div className="flex-1 min-w-0 space-y-4">
            {sellerOrders.length === 0 ? (
              <div className="p-12 rounded-2xl bg-cream border border-sand-dark/40 text-center">
                <Package size={40} className="text-sand-dark mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-stone">Aucune commande pour le moment.</p>
              </div>
            ) : (
              sellerOrders.map((order, idx) => {
                const sellerItems = order.items.filter((i) => i.sellerId === user.id);
                const orderTotal = sellerItems.reduce((s, i) => s + i.price * i.quantity, 0);
                const txn = getTransactionByOrder(order.id);

                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-5 rounded-2xl bg-cream border border-sand-dark/40 shadow-premium"
                  >
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                      <div className="flex items-center gap-3">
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
                      <p className="font-serif text-lg font-bold text-ink">{formatPrice(orderTotal)}</p>
                    </div>

                    {/* Items */}
                    <div className="space-y-2 mb-4">
                      {sellerItems.map((item) => (
                        <div key={item.productId} className="flex items-center gap-3">
                          <img src={item.productImage} alt={item.productName} className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-ink truncate">{item.productName}</p>
                            <p className="text-xs text-stone">×{item.quantity} · {formatPrice(item.price)}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Customer info */}
                    <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-sand-dark/40 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin size={15} className="text-stone shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-ink">{order.shippingAddress.fullName}</p>
                          <p className="text-stone text-xs">{order.shippingAddress.address}, {order.shippingAddress.postalCode} {order.shippingAddress.city}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Mail size={15} className="text-stone shrink-0 mt-0.5" />
                        <div>
                          <p className="text-stone text-xs">{order.shippingAddress.email}</p>
                          {txn && <p className="text-stone text-xs">SebPay · {txn.cardBrand} ••{txn.cardLast4}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4">
                      {order.status === "paid" && (
                        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-clay text-white text-sm font-medium hover:bg-clay-dark transition-colors">
                          <Truck size={15} /> Marquer comme expédiée
                        </button>
                      )}
                      {order.status === "shipped" && (
                        <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sage text-white text-sm font-medium hover:bg-sage-dark transition-colors">
                          <CheckCircle2 size={15} /> Marquer comme livrée
                        </button>
                      )}
                      {order.trackingNumber && (
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sand text-stone text-sm">
                          <Clock size={15} /> Suivi : {order.trackingNumber}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
