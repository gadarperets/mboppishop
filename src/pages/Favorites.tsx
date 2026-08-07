import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Favorites() {
  const { favorites } = useCart();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav className="text-sm text-stone mb-3">
            <Link to="/" className="hover:text-clay">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">Favoris</span>
          </nav>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink">
            Mes favoris
          </h1>
          <p className="mt-3 text-ink-soft">
            {favProducts.length > 0
              ? `${favProducts.length} coup${favProducts.length > 1 ? "s" : ""} de cœur`
              : "Vous n'avez pas encore de favoris"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {favProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {favProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart size={48} className="text-sand-dark mb-4" strokeWidth={1.5} />
            <p className="font-serif text-xl text-ink mb-2">
              Aucun favori pour le moment
            </p>
            <p className="text-stone text-sm mb-6">
              Cliquez sur le cœur d'un produit pour le sauvegarder.
            </p>
            <Link
              to="/boutique"
              className="px-6 py-3 rounded-full bg-clay text-white font-medium hover:bg-clay-dark transition-colors"
            >
              Explorer la boutique
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
