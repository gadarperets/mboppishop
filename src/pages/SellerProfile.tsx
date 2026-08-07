import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Package, CheckCircle2 } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

export default function SellerProfile() {
  const { id } = useParams();
  const { sellers, getBySeller } = useProducts();
  const seller = sellers.find((s) => s.userId === id);

  if (!seller) {
    return (
      <div className="pt-32 max-w-7xl mx-auto px-4 text-center py-20">
        <h1 className="font-serif text-3xl font-bold text-ink">Créateur introuvable</h1>
        <Link to="/createurs" className="inline-block mt-6 px-6 py-3 rounded-full bg-clay text-white font-medium hover:bg-clay-dark transition-colors">
          Voir tous les créateurs
        </Link>
      </div>
    );
  }

  const sellerProducts = getBySeller(seller.userId);

  return (
    <div className="pt-24 sm:pt-28">
      {/* Header */}
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav className="text-sm text-stone mb-4">
            <Link to="/" className="hover:text-clay">Accueil</Link>
            <span className="mx-2">/</span>
            <Link to="/createurs" className="hover:text-clay">Créateurs</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{seller.sellerName}</span>
          </nav>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-cream font-serif text-2xl font-bold shrink-0"
              style={{ backgroundColor: seller.avatarColor }}
            >
              {seller.initials}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                  {seller.sellerName}
                </h1>
                {seller.role === "seller" && (
                  <CheckCircle2 size={22} className="text-clay shrink-0" />
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={14} /> {seller.location}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sand-dark/40 text-xs font-medium">
                  {seller.role === "boutique" ? "🛍️ Boutique" : "🎨 Créateur"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-10 max-w-md">
          <div className="p-4 rounded-xl bg-sand/50 text-center">
            <p className="font-serif text-2xl font-bold text-ink">{sellerProducts.length}</p>
            <p className="text-xs text-stone mt-1">Création{sellerProducts.length > 1 ? "s" : ""}</p>
          </div>
          <div className="p-4 rounded-xl bg-sand/50 text-center">
            <p className="font-serif text-2xl font-bold text-ink">{seller.role === "boutique" ? "Boutique" : "Créateur"}</p>
            <p className="text-xs text-stone mt-1">Statut</p>
          </div>
        </div>

        {/* Products */}
        <h2 className="font-serif text-xl font-bold text-ink mb-6">
          {seller.role === "boutique" ? "Produits de la boutique" : "Ses créations"}
        </h2>
        {sellerProducts.length === 0 ? (
          <div className="text-center py-16">
            <Package size={40} className="text-sand-dark mx-auto mb-3" strokeWidth={1.5} />
            <p className="text-stone text-sm">Aucun produit pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {sellerProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
