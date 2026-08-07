import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, subtotal, isOpen, closeCart } =
    useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-[71] w-full max-w-md bg-cream shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-sand-dark">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-clay" />
                <h2 className="font-serif text-xl font-bold text-ink">Panier</h2>
                {items.length > 0 && (
                  <span className="text-stone text-sm">
                    ({items.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 text-stone hover:text-ink transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <ShoppingBag size={48} className="text-sand-dark mb-4" strokeWidth={1.5} />
                <p className="font-serif text-lg text-ink mb-2">
                  Votre panier est vide
                </p>
                <p className="text-stone text-sm mb-6">
                  Découvrez nos créations et trouvez votre coup de cœur.
                </p>
                <button
                  onClick={() => { closeCart(); navigate("/boutique"); }}
                  className="px-6 py-2.5 rounded-full bg-clay text-white font-medium hover:bg-clay-dark transition-colors"
                >
                  Explorer la boutique
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-3 rounded-xl bg-sand/60"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/produit/${item.product.slug}`}
                          onClick={closeCart}
                          className="font-serif font-semibold text-sm text-ink hover:text-clay transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-clay font-semibold text-sm mt-1">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="w-7 h-7 rounded-full border border-sand-dark flex items-center justify-center text-ink-soft hover:border-clay hover:text-clay transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-medium w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            className="w-7 h-7 rounded-full border border-sand-dark flex items-center justify-center text-ink-soft hover:border-clay hover:text-clay transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="ml-auto text-stone/50 hover:text-clay text-xs transition-colors"
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="px-6 py-5 border-t border-sand-dark space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-stone">Sous-total</span>
                    <span className="font-serif text-lg font-bold text-ink">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="text-xs text-stone">
                    Frais de livraison calculés à l'étape suivante
                  </p>
                  <button
                    onClick={() => { closeCart(); navigate("/panier"); }}
                    className="w-full py-3 rounded-full bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2"
                  >
                    Passer commande
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={closeCart}
                    className="w-full py-2 text-stone text-sm hover:text-ink transition-colors"
                  >
                    Continuer mes achats
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
