import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, PackageOpen, Tag } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

export default function Vitrine() {
  const { products } = useProducts();
  const vitrineProducts = products.filter((p) => p.sellerId === "admin");

  return (
    <div className="pt-24 sm:pt-28">
      {/* Hero */}
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav className="text-sm text-stone mb-3">
            <Link to="/" className="hover:text-clay">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">Vitrine d'Offres</span>
          </nav>
          <div className="flex items-center gap-2">
            <Sparkles size={28} className="text-clay" />
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink">
              Vitrine d'Offres
            </h1>
          </div>
          <p className="mt-3 text-ink-soft max-w-xl">
            Une sélection d'offres exclusives et de promotions spéciales.
            Profitez de pièces uniques à prix exceptionnels.
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {vitrineProducts.length === 0 ? (
          <div className="text-center py-20">
            <PackageOpen size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-ink mb-2">Aucune offre pour le moment</h3>
            <p className="text-stone text-sm">
              Revenez bientôt pour découvrir nos offres exclusives !
            </p>
          </div>
        ) : (
          <>
            {/* Promo banner */}
            {vitrineProducts.some((p) => p.oldPrice) && (
              <div className="mb-8 p-4 rounded-2xl bg-gradient-gold flex items-center gap-3">
                <Tag size={20} className="text-ink shrink-0" />
                <p className="text-sm font-semibold text-ink">
                  Offres promotionnelles en cours — profitez-en !
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {vitrineProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
