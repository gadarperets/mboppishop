import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";
import { getCategoryById } from "../data/products";
import { useCurrency } from "../context/CurrencyContext";
import StarRating from "./StarRating";
import type { Product } from "../lib/types";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, isFavorite, toggleFavorite } = useCart();
  const { sellers } = useProducts();
  const { formatPrice } = useCurrency();
  const seller = sellers.find((s) => s.userId === product.sellerId);
  const category = getCategoryById(product.categoryId);
  const fav = isFavorite(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl bg-sand aspect-[4/5]">
        <Link to={`/produit/${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-full bg-ink text-cream text-[10px] font-bold uppercase tracking-wider">
              Nouveau
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2.5 py-1 rounded-full bg-clay text-white text-[10px] font-bold uppercase tracking-wider">
              Best-seller
            </span>
          )}
          {product.oldPrice && (
            <span className="px-2.5 py-1 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider">
              Promo
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => { e.preventDefault(); toggleFavorite(product.id); }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-md ${
              fav ? "bg-clay text-white" : "bg-cream/90 text-ink-soft hover:bg-clay hover:text-white"
            }`}
          >
            <Heart size={16} className={fav ? "fill-current" : ""} />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); addItem(product); }}
            className="w-9 h-9 rounded-full bg-cream/90 text-ink-soft hover:bg-clay hover:text-white flex items-center justify-center transition-colors shadow-md"
          >
            <ShoppingBag size={16} />
          </button>
        </div>

        {/* Category pill */}
        {category && (
          <Link
            to={`/boutique/${category.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-cream/80 backdrop-blur-sm text-ink-soft text-[10px] font-semibold uppercase tracking-wider hover:bg-cream transition-colors"
          >
            {category.name}
          </Link>
        )}
      </div>

      {/* Info */}
      <div className="mt-3 px-1">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/produit/${product.slug}`}
            className="font-serif font-semibold text-ink leading-snug hover:text-clay transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <button
            onClick={() => toggleFavorite(product.id)}
            className={`shrink-0 mt-0.5 ${fav ? "text-clay" : "text-stone/40 hover:text-clay"} transition-colors md:hidden`}
          >
            <Heart size={16} className={fav ? "fill-current" : ""} />
          </button>
        </div>

        {seller && (
          <Link
            to={`/createur/${seller.userId}`}
            className="text-stone text-xs hover:text-clay transition-colors"
          >
            par {seller.sellerName}
          </Link>
        )}

        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-ink">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-stone text-xs line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <StarRating rating={product.rating} size={12} />
        </div>
      </div>
    </motion.article>
  );
}
