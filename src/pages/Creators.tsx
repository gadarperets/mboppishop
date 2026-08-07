import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MapPin, Package } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import StarRating from "../components/StarRating";

export default function Creators() {
  const { sellers, getBySeller } = useProducts();

  // Only show sellers who have at least 1 product
  const activeSellers = sellers.filter((s) => getBySeller(s.userId).length > 0);

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav className="text-sm text-stone mb-3">
            <Link to="/" className="hover:text-clay">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">Créateurs</span>
          </nav>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink">
            Nos créateurs
          </h1>
          <p className="mt-3 text-ink-soft max-w-xl">
            Des artisans, des artistes, des passionnés. Chacun a une histoire,
            un savoir-faire, et des pièces uniques à vous faire découvrir.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeSellers.length === 0 ? (
          <div className="text-center py-20">
            <Package size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-ink mb-2">Aucun créateur pour le moment</h3>
            <p className="text-stone text-sm">
              Les créateurs et boutiques n'ont pas encore ajouté de produits. Revenez bientôt !
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeSellers.map((s, i) => {
              const productCount = getBySeller(s.userId).length;
              return (
                <motion.div
                  key={s.userId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <Link
                    to={`/createur/${s.userId}`}
                    className="group block p-6 rounded-2xl bg-sand/50 border border-sand-dark/40 hover:bg-sand transition-all hover:shadow-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-cream font-serif text-xl font-bold shrink-0"
                        style={{ backgroundColor: s.avatarColor }}
                      >
                        {s.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-serif text-lg font-bold text-ink group-hover:text-clay transition-colors">
                            {s.sellerName}
                          </h3>
                          {s.role === "seller" && (
                            <CheckCircle2 size={16} className="text-clay shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-stone inline-flex items-center gap-1">
                          <MapPin size={13} /> {s.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-sm text-stone">
                        <span className="px-2 py-0.5 rounded-full bg-sand-dark/40 text-xs font-medium">
                          {s.role === "boutique" ? "🛍️ Boutique" : "🎨 Créateur"}
                        </span>
                        <span>{productCount} produit{productCount > 1 ? "s" : ""}</span>
                      </div>
                      <ArrowRight
                        size={18}
                        className="text-stone group-hover:text-clay group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
