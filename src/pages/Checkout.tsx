import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Minus, Plus, X, Truck, ShieldCheck, ArrowRight, Lock } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";

export default function Checkout() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const { formatPrice, convertPrice, currency } = useCurrency();
  const navigate = useNavigate();
  const shipping = subtotal >= 60 ? 0 : 5.9;
  const total = subtotal + shipping;
  const freeShippingThreshold = 60;

  if (items.length === 0) {
    return (
      <div className="pt-32 max-w-2xl mx-auto px-4 text-center">
        <ShoppingBag size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
        <h1 className="font-serif text-2xl font-bold text-ink">Votre panier est vide</h1>
        <p className="mt-2 text-stone mb-6">Ajoutez des articles depuis la boutique.</p>
        <Link to="/boutique" className="inline-block px-6 py-3 rounded-full bg-clay text-white font-medium hover:bg-clay-dark transition-colors">
          Explorer la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-8">Mon panier</h1>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Items */}
          <div className="lg:col-span-3 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex gap-4 p-4 rounded-2xl bg-sand/50 border border-sand-dark/30">
                <Link to={`/produit/${item.product.slug}`}>
                  <img src={item.product.image} alt={item.product.name} className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/produit/${item.product.slug}`} className="font-serif font-semibold text-ink hover:text-clay transition-colors line-clamp-1">
                      {item.product.name}
                    </Link>
                    <button onClick={() => removeItem(item.product.id)} className="text-stone/40 hover:text-clay transition-colors shrink-0">
                      <X size={18} />
                    </button>
                  </div>
                  <p className="text-clay font-semibold mt-1">{formatPrice(item.product.price)}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 rounded-full border border-sand-dark flex items-center justify-center text-ink-soft hover:border-clay hover:text-clay transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 rounded-full border border-sand-dark flex items-center justify-center text-ink-soft hover:border-clay hover:text-clay transition-colors">
                      <Plus size={14} />
                    </button>
                    <span className="ml-auto text-sm text-stone">{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}

            <Link to="/boutique" className="inline-flex items-center gap-2 text-sm text-clay font-semibold hover:underline mt-2">
              ← Continuer mes achats
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 space-y-4">
              <div className="p-6 rounded-2xl bg-sand border border-sand-dark">
                <h2 className="font-serif text-lg font-bold text-ink mb-4">Récapitulatif</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-ink-soft">
                    <span>Sous-total ({items.length} article{items.length > 1 ? "s" : ""})</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink-soft">
                    <span className="inline-flex items-center gap-1"><Truck size={14} /> Livraison</span>
                    <span>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</span>
                  </div>
                  <div className="border-t border-sand-dark pt-3 flex justify-between font-semibold text-ink">
                    <span>Total</span>
                    <span className="text-lg">{formatPrice(total)}</span>
                  </div>
                </div>
                {shipping === 0 ? (
                  <p className="mt-3 text-xs text-sage-dark font-medium">🎉 Livraison offerte !</p>
                ) : (
                  <p className="mt-3 text-xs text-stone">Plus que {formatPrice(60 - subtotal)} pour la livraison offerte</p>
                )}
              </div>

              {/* SebPay CTA */}
              <div className="p-6 rounded-2xl bg-cream border border-sand-dark shadow-premium">
                <div className="flex items-center gap-2 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink text-cream">
                    <ShieldCheck size={15} className="text-clay-light" />
                    <span className="font-serif font-bold text-sm">SebPay</span>
                  </div>
                  <span className="text-xs text-stone">Paiement sécurisé</span>
                </div>

                <button
                  onClick={() => navigate("/sebpay")}
                  className="w-full py-3.5 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2"
                >
                  <Lock size={18} />
                  Payer avec SebPay
                  <ArrowRight size={18} />
                </button>

                <div className="mt-4 flex items-center justify-center gap-4 text-xs text-stone">
                  <span className="flex items-center gap-1"><Lock size={12} /> SSL</span>
                  <span className="flex items-center gap-1"><ShieldCheck size={12} /> 3D Secure</span>
                  <span>PCI DSS</span>
                </div>
              </div>

              {/* Reassurance */}
              <div className="p-4 rounded-2xl bg-sand/30 border border-sand-dark/30 space-y-2">
                {[
                  [Truck, "Livraison soignée et suivie"],
                  [ShieldCheck, "Paiement 100% sécurisé par SebPay"],
                  [ArrowRight, "Retours gratuits sous 14 jours"],
                ].map(([Icon, label]) => {
                  const I = Icon as typeof Truck;
                  return (
                    <div key={label as string} className="flex items-center gap-2 text-xs text-ink-soft">
                      <I size={14} className="text-clay shrink-0" />
                      {label as string}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
