import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Minus,
  Plus,
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import {
  getSellerById,
  getCategoryById,
} from "../data/products";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";
import StarRating from "../components/StarRating";
import ReviewSection from "../components/ReviewSection";
import Recommendations from "../components/Recommendations";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { getBySlug } = useProducts();
  const product = slug ? getBySlug(slug) : undefined;
  const { addItem, isFavorite, toggleFavorite, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);

  if (!product) {
    return (
      <div className="pt-32 max-w-7xl mx-auto px-4 text-center py-20">
        <h1 className="font-serif text-3xl font-bold text-ink">
          Produit introuvable
        </h1>
        <p className="mt-3 text-stone">
          Cet article n'existe plus ou a été déplacé.
        </p>
        <Link
          to="/boutique"
          className="inline-block mt-6 px-6 py-3 rounded-full bg-clay text-white font-medium hover:bg-clay-dark transition-colors"
        >
          Retour à la boutique
        </Link>
      </div>
    );
  }

  const seller = getSellerById(product.sellerId);
  const category = getCategoryById(product.categoryId);
  const fav = isFavorite(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="pt-24 sm:pt-28">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-1.5 text-sm text-stone flex-wrap">
          <Link to="/" className="hover:text-clay">Accueil</Link>
          <ChevronRight size={14} />
          <Link to="/boutique" className="hover:text-clay">Boutique</Link>
          {category && (
            <>
              <ChevronRight size={14} />
              <Link
                to={`/boutique/${category.slug}`}
                className="hover:text-clay"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight size={14} />
          <span className="text-ink line-clamp-1">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-sand">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 rounded-full bg-ink text-cream text-xs font-bold uppercase tracking-wider">
                    Nouveau
                  </span>
                )}
                {discount > 0 && (
                  <span className="px-3 py-1 rounded-full bg-clay text-white text-xs font-bold uppercase tracking-wider">
                    -{discount}%
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col"
          >
            {category && (
              <Link
                to={`/boutique/${category.slug}`}
                className="text-clay text-sm font-semibold uppercase tracking-wider hover:underline"
              >
                {category.name}
              </Link>
            )}
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-3">
              <StarRating rating={product.rating} count={product.reviewCount} size={16} />
            </div>

            <div className="flex items-baseline gap-3 mt-5">
              <span className="font-serif text-3xl font-bold text-ink">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-stone text-lg line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-ink-soft leading-relaxed">
              {product.description}
            </p>

            {/* Stock */}
            <div className="mt-5 flex items-center gap-2 text-sm">
              {product.stock > 0 ? (
                <>
                  <CheckCircle2 size={16} className="text-green-600 dark:text-green-400" />
                  <span className="text-ink-soft">
                    {product.stock <= 5
                      ? `Plus que ${product.stock} en stock — dépêchez-vous !`
                      : "En stock"}
                  </span>
                </>
              ) : (
                <span className="text-red-600 dark:text-red-400">Épuisé</span>
              )}
            </div>

            {/* Warranty & Shipping (new fields) */}
            <div className="mt-4 flex flex-wrap gap-3">
              {product.warranty && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sand border border-sand-dark text-sm">
                  <ShieldCheck size={16} className="text-sage-dark" />
                  <span className="text-ink-soft">{product.warranty}</span>
                </div>
              )}
              {product.shippingFees !== undefined && product.shippingFees > 0 ? (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sand border border-sand-dark text-sm">
                  <Truck size={16} className="text-clay" />
                  <span className="text-ink-soft">Livraison : {formatPrice(product.shippingFees)}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sand border border-sand-dark text-sm">
                  <Truck size={16} className="text-sage-dark" />
                  <span className="text-ink-soft">Livraison gratuite</span>
                </div>
              )}
            </div>

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink mb-2">Couleur</p>
                <div className="flex gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(i)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === i ? "border-clay scale-110" : "border-sand-dark"
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Couleur ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink mb-2">Taille / Format</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(i)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                        selectedSize === i
                          ? "border-clay bg-clay text-white"
                          : "border-sand-dark text-ink-soft hover:border-clay"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + actions */}
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center border border-sand-dark rounded-full">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-ink-soft hover:text-clay transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-semibold text-ink">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-ink-soft hover:text-clay transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={() => addItem(product, qty)}
                disabled={product.stock === 0}
                className="flex-1 h-11 px-6 rounded-full bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={18} />
                Ajouter au panier
              </button>
              <button
                onClick={() => toggleFavorite(product.id)}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors ${
                  fav
                    ? "bg-clay border-clay text-white"
                    : "border-sand-dark text-ink-soft hover:border-clay hover:text-clay"
                }`}
              >
                <Heart size={18} className={fav ? "fill-current" : ""} />
              </button>
            </div>

            <button
              onClick={() => {
                addItem(product, qty);
                openCart();
              }}
              className="mt-3 w-full h-11 px-6 rounded-full border border-ink/15 text-ink font-semibold hover:bg-ink hover:text-cream transition-colors"
            >
              Acheter maintenant
            </button>

            {/* Reassurance */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                [Truck, "Livraison offerte dès 60 €"],
                [RotateCcw, "Retours sous 14 jours"],
                [ShieldCheck, "Paiement sécurisé"],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Truck;
                return (
                  <div
                    key={label as string}
                    className="p-3 rounded-xl bg-sand/50"
                  >
                    <I size={18} className="text-clay mx-auto mb-1.5" />
                    <p className="text-xs text-ink-soft leading-tight">
                      {label as string}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Details */}
            <div className="mt-8 border-t border-sand-dark pt-6">
              <h3 className="font-serif text-lg font-bold text-ink mb-3">
                Détails
              </h3>
              <p className="text-sm text-stone mb-3">
                <span className="text-ink-soft font-medium">Matières : </span>
                {product.materials}
              </p>
              <ul className="space-y-2">
                {product.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-sm text-ink-soft"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-clay shrink-0 mt-0.5"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {/* Seller */}
            {seller && (
              <Link
                to={`/createur/${seller.id}`}
                className="mt-8 flex items-center gap-4 p-4 rounded-2xl bg-sand/50 hover:bg-sand transition-colors border border-sand-dark/40"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-cream font-serif font-bold shrink-0"
                  style={{ backgroundColor: seller.avatarColor }}
                >
                  {seller.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="font-serif font-bold text-ink">
                      {seller.name}
                    </p>
                    {seller.verified && (
                      <CheckCircle2 size={15} className="text-clay" />
                    )}
                  </div>
                  <p className="text-xs text-stone">{seller.location}</p>
                </div>
                <ChevronRight size={20} className="text-stone" />
              </Link>
            )}
          </motion.div>
        </div>

        {/* Recommendations (Option D) */}
        <Recommendations productId={product.id} />

        {/* Reviews (Option B) */}
        <div className="mt-20 max-w-3xl">
          <ReviewSection productId={product.id} />
        </div>
      </div>
    </div>
  );
}
