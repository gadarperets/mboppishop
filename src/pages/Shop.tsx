import { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, Search, PackageOpen } from "lucide-react";
import { categories, getCategoryBySlug } from "../data/products";
import { useProducts } from "../context/ProductContext";
import { useCurrency } from "../context/CurrencyContext";
import ProductCard from "../components/ProductCard";

type SortKey = "pertinence" | "price-asc" | "price-desc" | "rating" | "new";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "pertinence", label: "Pertinence" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
  { value: "rating", label: "Mieux notés" },
  { value: "new", label: "Nouveautés" },
];

export default function Shop() {
  const { categorySlug } = useParams();
  const { products: allProducts, allColors, allMaterials, allSizes } = useProducts();
  // Exclude admin products (they appear only in Vitrine)
  const products = allProducts.filter((p) => p.sellerId !== "admin");
  const { formatPrice } = useCurrency();
  const activeCategory = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(300);
  const [sort, setSort] = useState<SortKey>("pertinence");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  useEffect(() => {
    setQuery("");
    setMaxPrice(300);
    setSelectedColors([]);
    setSelectedMaterials([]);
    setSelectedSizes([]);
  }, [categorySlug]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory) {
      list = list.filter((p) => p.categoryId === activeCategory.id);
    }
    if (query) {
      list = list.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );
    }
    list = list.filter((p) => p.price <= maxPrice);
    if (inStockOnly) list = list.filter((p) => p.stock > 0);
    if (selectedColors.length > 0)
      list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
    if (selectedMaterials.length > 0)
      list = list.filter((p) => selectedMaterials.includes(p.materials.split(",")[0].trim()));
    if (selectedSizes.length > 0)
      list = list.filter((p) => p.sizes?.some((s) => selectedSizes.includes(s)));

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      case "new": list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }
    return list;
  }, [products, activeCategory, query, maxPrice, inStockOnly, sort, selectedColors, selectedMaterials, selectedSizes]);

  const FilterPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-ink mb-3">Catégories</h3>
        <div className="space-y-1.5">
          <Link
            to="/boutique"
            className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
              !activeCategory ? "bg-clay text-white" : "text-ink-soft hover:bg-sand"
            }`}
          >
            Toutes les catégories
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/boutique/${c.slug}`}
              className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
                activeCategory?.id === c.id ? "bg-clay text-white" : "text-ink-soft hover:bg-sand"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-sm font-semibold text-ink mb-3">Prix maximum</h3>
        <input
          type="range"
          min="0"
          max="300"
          step="10"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-clay"
        />
        <div className="flex justify-between text-xs text-stone mt-1">
          <span>0</span>
          <span className="font-semibold text-ink">{formatPrice(maxPrice)}</span>
        </div>
      </div>

      {/* Stock */}
      <div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-clay"
          />
          <span className="text-sm text-ink-soft">En stock uniquement</span>
        </label>
      </div>

      {/* Colors */}
      {allColors.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-ink mb-3">Couleurs</h3>
          <div className="flex flex-wrap gap-2">
            {allColors.map((color) => {
              const active = selectedColors.includes(color);
              return (
                <button
                  key={color}
                  onClick={() =>
                    setSelectedColors((prev) =>
                      active ? prev.filter((c) => c !== color) : [...prev, color]
                    )
                  }
                  className={`w-7 h-7 rounded-full border-2 transition-all ${
                    active ? "border-clay scale-110" : "border-sand-dark"
                  }`}
                  style={{ backgroundColor: color }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Materials */}
      {allMaterials.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-ink mb-3">Matières</h3>
          <div className="flex flex-wrap gap-1.5">
            {allMaterials.map((mat) => {
              const active = selectedMaterials.includes(mat);
              return (
                <button
                  key={mat}
                  onClick={() =>
                    setSelectedMaterials((prev) =>
                      active ? prev.filter((m) => m !== mat) : [...prev, mat]
                    )
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? "bg-clay text-white" : "bg-sand text-ink-soft hover:bg-sand-dark"
                  }`}
                >
                  {mat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes */}
      {allSizes.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-ink mb-3">Tailles / Formats</h3>
          <div className="flex flex-wrap gap-1.5">
            {allSizes.slice(0, 12).map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  onClick={() =>
                    setSelectedSizes((prev) =>
                      active ? prev.filter((s) => s !== size) : [...prev, size]
                    )
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active ? "bg-clay text-white" : "bg-sand text-ink-soft hover:bg-sand-dark"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={() => {
          setQuery("");
          setMaxPrice(300);
          setInStockOnly(false);
          setSelectedColors([]);
          setSelectedMaterials([]);
          setSelectedSizes([]);
        }}
        className="w-full py-2 rounded-lg border border-sand-dark text-sm text-ink-soft hover:bg-sand transition-colors"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );

  return (
    <div className="pt-24 sm:pt-28">
      {/* Header */}
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <nav className="text-sm text-stone mb-3">
            <Link to="/" className="hover:text-clay">Accueil</Link>
            <span className="mx-2">/</span>
            <Link to="/boutique" className="hover:text-clay">Boutique</Link>
            {activeCategory && (
              <>
                <span className="mx-2">/</span>
                <span className="text-ink">{activeCategory.name}</span>
              </>
            )}
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            {activeCategory ? activeCategory.name : "Toute la boutique"}
          </h1>
          <p className="mt-2 text-ink-soft">
            {activeCategory
              ? activeCategory.tagline
              : "Découvrez les pièces uniques de nos créateurs et boutiques."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28">
              <div className="p-5 rounded-2xl bg-sand/50 border border-sand-dark">
                {FilterPanel}
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1 min-w-0">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sand-dark text-sm font-medium"
                >
                  <SlidersHorizontal size={16} /> Filtres
                </button>
                <span className="text-sm text-stone">{filtered.length} produit{filtered.length > 1 ? "s" : ""}</span>
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="px-4 py-2 rounded-full bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* Search */}
            <div className="mb-6 relative max-w-md">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <PackageOpen size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-xl text-ink mb-2">Aucun produit trouvé</h3>
                <p className="text-stone text-sm">
                  {products.length === 0
                    ? "Les boutiques et créateurs n'ont pas encore ajouté de produits."
                    : "Essayez de modifier vos filtres."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filters */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-cream overflow-y-auto"
          >
            <div className="flex items-center justify-between p-5 border-b border-sand-dark">
              <h2 className="font-serif text-lg font-bold text-ink">Filtres</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-2 text-stone hover:text-ink">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{FilterPanel}</div>
            <div className="p-5 border-t border-sand-dark">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 rounded-full bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
              >
                Voir {filtered.length} produit{filtered.length > 1 ? "s" : ""}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
