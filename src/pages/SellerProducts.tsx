import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Pencil, Trash2, X, Search, Package, AlertCircle,
  ImagePlus, ShieldCheck, Percent, Truck, Eye, EyeOff, Tag,
  BookOpen, Store, MapPin,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import { useCurrency } from "../context/CurrencyContext";
import { categories } from "../data/products";
import SellerSidebar from "../components/SellerSidebar";
import type { Product } from "../lib/types";

export default function SellerProducts() {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const { products: allProducts, addProduct, updateProduct, deleteProduct, registerSeller, sellers } = useProducts();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  if (!user) return null;

  const isVendor = user.role === "vendor";
  const isBoutique = user.role === "boutique";
  const isCreator = user.role === "seller";
  const maxPhotos = isBoutique ? 5 : 1;

  // Register this seller in the product store (idempotent) — only for boutique & creator
  if (isBoutique || isCreator) {
    registerSeller({
      userId: user.id,
      role: user.role,
      sellerName: user.boutiqueName || user.name,
      avatarColor: user.avatarColor,
      initials: user.initials,
      location: user.boutiqueLocation || user.country,
    });
  }

  // ── VENDOR: sees ALL products from boutiques & creators (read-only) ──
  // ── BOUTIQUE/CREATOR: sees only their own products ──
  const visibleProducts = isVendor
    ? allProducts
    : allProducts.filter((p) => p.sellerId === user.id);

  const filtered = visibleProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ── VENDOR VIEW: read-only catalog ──
  if (isVendor) {
    return (
      <div className="pt-24 sm:pt-28">
        <div className="bg-sand/50 border-b border-sand-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center gap-2">
              <BookOpen size={22} className="text-clay" />
              <div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">Catalogue</h1>
                <p className="text-stone text-sm mt-1">
                  {visibleProducts.length} produit{visibleProducts.length > 1 ? "s" : ""} disponible{visibleProducts.length > 1 ? "s" : ""} · Mode Vendeur (lecture seule)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            <SellerSidebar />
            <div className="flex-1 min-w-0">
              {/* Search */}
              <div className="mb-6 relative max-w-sm">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher dans le catalogue..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-20">
                  <Package size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-xl text-ink mb-2">Aucun produit dans le catalogue</h3>
                  <p className="text-stone text-sm">
                    Les Boutiques et Créateurs n'ont pas encore ajouté de produits.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-sand-dark">
                  <table className="w-full text-sm">
                    <thead className="bg-sand/50">
                      <tr className="text-left text-stone">
                        <th className="px-4 py-3 font-semibold">Produit</th>
                        <th className="px-4 py-3 font-semibold">Vendeur</th>
                        <th className="px-4 py-3 font-semibold">Catégorie</th>
                        <th className="px-4 py-3 font-semibold">Prix</th>
                        <th className="px-4 py-3 font-semibold">Stock</th>
                        <th className="px-4 py-3 font-semibold">Commission</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-dark">
                      {filtered.map((p) => {
                        const sellerMeta = sellers.find((s) => s.userId === p.sellerId);
                        const cat = categories.find((c) => c.id === p.categoryId);
                        return (
                          <tr key={p.id} className="hover:bg-sand/30">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                                <p className="font-medium text-ink truncate max-w-[160px]">{p.name}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className={`text-xs ${sellerMeta?.role === "boutique" ? "text-clay-dark" : "text-sage-dark"}`}>
                                  {sellerMeta?.role === "boutique" ? "🛍️" : "🎨"}
                                </span>
                                <span className="text-ink-soft text-xs">{sellerMeta?.sellerName || "—"}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-stone text-xs">{cat?.name || "—"}</td>
                            <td className="px-4 py-3 text-ink-soft font-medium">{formatPrice(p.price)}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                p.stock === 0
                                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                                  : p.stock <= 5
                                  ? "bg-clay-pale text-clay-dark"
                                  : "bg-sage/20 text-sage-dark"
                              }`}>
                                {p.stock}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              {p.vendorCommission ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-clay-pale text-clay-dark text-xs font-semibold">
                                  <Percent size={11} /> {p.vendorCommission}%
                                </span>
                              ) : (
                                <span className="text-stone text-xs">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Info banner */}
              <div className="mt-6 p-4 rounded-xl bg-clay-pale/30 border border-clay/20 flex items-start gap-3">
                <AlertCircle size={18} className="text-clay-dark shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-ink">Mode Vendeur — Lecture seule</p>
                  <p className="text-xs text-stone mt-0.5">
                    Vous consultez le catalogue des produits des Boutiques et Créateurs.
                    Vous ne pouvez pas ajouter, modifier ou supprimer de produits.
                    Utilisez votre code d'affiliation pour promouvoir ces produits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── BOUTIQUE / CREATOR VIEW: manage their own products ──
  const handleDelete = (id: string) => {
    deleteProduct(id);
  };

  const handleSubmit = (data: Product) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct({
        ...data,
        id: `prod-${Date.now()}`,
        sellerId: user.id,
        rating: 0,
        reviewCount: 0,
        isNew: true,
        tags: [],
        colors: [],
        materials: data.materials || "",
      });
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">Mes produits</h1>
              <p className="text-stone text-sm mt-1">
                {visibleProducts.length} produit{visibleProducts.length > 1 ? "s" : ""} en ligne
                {isBoutique && " · Mode Boutique"}
                {isCreator && " · Mode Créateur"}
              </p>
            </div>
            <button
              onClick={() => { setEditingProduct(null); setShowForm(true); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
            >
              <Plus size={18} /> Ajouter un produit
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <SellerSidebar />
          <div className="flex-1 min-w-0">
            {/* Search */}
            <div className="mb-6 relative max-w-sm">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un produit..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Package size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-serif text-xl text-ink mb-2">Aucun produit pour le moment</h3>
                <p className="text-stone text-sm mb-6">
                  Cliquez sur « Ajouter un produit » pour publier votre première création.
                </p>
                <button
                  onClick={() => { setEditingProduct(null); setShowForm(true); }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
                >
                  <Plus size={18} /> Ajouter un produit
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-sand-dark">
                <table className="w-full text-sm">
                  <thead className="bg-sand/50">
                    <tr className="text-left text-stone">
                      <th className="px-4 py-3 font-semibold">Produit</th>
                      <th className="px-4 py-3 font-semibold">Prix</th>
                      <th className="px-4 py-3 font-semibold">Stock</th>
                      <th className="px-4 py-3 font-semibold">Commission</th>
                      <th className="px-4 py-3 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-dark">
                    {filtered.map((p) => (
                      <tr key={p.id} className="hover:bg-sand/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                            <div className="min-w-0">
                              <p className="font-medium text-ink truncate">{p.name}</p>
                              <p className="text-xs text-stone">{categories.find(c => c.id === p.categoryId)?.name || "—"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-ink-soft">{formatPrice(p.price)}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            p.stock === 0
                              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                              : p.stock <= 5
                              ? "bg-clay-pale text-clay-dark"
                              : "bg-sage/20 text-sage-dark"
                          }`}>
                            {p.stock} en stock
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {p.vendorCommission ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-clay-pale text-clay-dark text-xs font-semibold">
                              <Percent size={11} /> {p.vendorCommission}%
                            </span>
                          ) : (
                            <span className="text-stone text-xs">—</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => { setEditingProduct(p); setShowForm(true); }}
                              className="p-2 text-stone hover:text-clay transition-colors"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="p-2 text-stone hover:text-red-500 dark:hover:text-red-400 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Form modal */}
      <ProductFormModal
        open={showForm}
        onClose={() => { setShowForm(false); setEditingProduct(null); }}
        product={editingProduct}
        isBoutique={isBoutique}
        maxPhotos={maxPhotos}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

// ── Product Form Modal ──
function ProductFormModal({
  open, onClose, product, isBoutique, maxPhotos, onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  isBoutique: boolean;
  maxPhotos: number;
  onSubmit: (data: Product) => void;
}) {
  const [name, setName] = useState(product?.name || "");
  const [categoryId, setCategoryId] = useState(product?.categoryId || categories[0]?.id || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [oldPrice, setOldPrice] = useState(product?.oldPrice?.toString() || "");
  const [warranty, setWarranty] = useState(product?.warranty || "");
  const [commission, setCommission] = useState(product?.vendorCommission?.toString() || "");
  const [shippingFees, setShippingFees] = useState(product?.shippingFees?.toString() || "");
  const [stock, setStock] = useState(product?.stock?.toString() || "1");
  const [photos, setPhotos] = useState<string[]>(product?.photos || []);
  const [showCommission, setShowCommission] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const remaining = maxPhotos - photos.length;
    const toAdd = Array.from(files).slice(0, remaining);
    toAdd.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotos((prev) => {
          if (prev.length >= maxPhotos) return prev;
          return [...prev, reader.result as string];
        });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    onSubmit({
      id: product?.id || "",
      slug: product?.slug || slug,
      name,
      categoryId,
      price: parseFloat(price) || 0,
      oldPrice: oldPrice ? parseFloat(oldPrice) : undefined,
      image: photos[0] || "/images/placeholder.jpg",
      photos,
      description,
      details: [],
      sellerId: "",
      rating: product?.rating || 0,
      reviewCount: product?.reviewCount || 0,
      stock: parseInt(stock) || 0,
      tags: [],
      isNew: !product,
      isBestseller: product?.isBestseller,
      materials: "",
      colors: [],
      warranty: warranty || undefined,
      vendorCommission: commission ? parseFloat(commission) : undefined,
      shippingFees: isBoutique ? (shippingFees ? parseFloat(shippingFees) : 0) : undefined,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-x-0 bottom-0 z-[100] max-h-[90vh] overflow-y-auto rounded-t-3xl bg-cream border-t border-sand-dark shadow-premium-lg sm:inset-x-auto sm:left-1/2 sm:top-1/2 sm:bottom-auto sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-cream border-b border-sand-dark">
              <h2 className="font-serif text-lg font-bold text-ink">
                {product ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button onClick={onClose} className="p-2 text-stone hover:text-ink">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Photos */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">
                  Photos du produit (max {maxPhotos})
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {photos.map((photo, i) => (
                    <div key={i} className="relative group aspect-square rounded-xl overflow-hidden border border-sand-dark">
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                      {i === 0 && (
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-ink text-cream text-[9px] font-bold uppercase">Principale</span>
                      )}
                      <button
                        type="button"
                        onClick={() => removePhoto(i)}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-ink/70 text-cream flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  {photos.length < maxPhotos && (
                    <label className="aspect-square rounded-xl border-2 border-dashed border-sand-dark flex flex-col items-center justify-center cursor-pointer hover:border-clay hover:bg-sand/30 transition-colors">
                      <ImagePlus size={20} className="text-stone" />
                      <span className="text-[10px] text-stone mt-1">Ajouter</span>
                      <input type="file" accept="image/*" multiple={isBoutique} onChange={handlePhotoUpload} className="hidden" />
                    </label>
                  )}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Nom du produit</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ex: Vase céramique artisanal"
                  className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Catégorie</label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={3}
                  placeholder="Décrivez votre produit..."
                  className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay resize-none"
                />
              </div>

              {/* Price + Old price */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Prix de vente</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    placeholder="0.00"
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone mb-2">Prix promotionnel <span className="text-xs font-normal">(optionnel)</span></label>
                  <input
                    type="number"
                    step="0.01"
                    value={oldPrice}
                    onChange={(e) => setOldPrice(e.target.value)}
                    placeholder="—"
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>
              </div>

              {/* Warranty */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Garantie</label>
                <div className="relative">
                  <ShieldCheck size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                  <input
                    type="text"
                    value={warranty}
                    onChange={(e) => setWarranty(e.target.value)}
                    placeholder="Ex: 2 ans, Certificat d'authenticité..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>
              </div>

              {/* Commission — CONFIDENTIAL */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">
                  Commission vendeur{" "}
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 text-[9px] font-bold uppercase">
                    Confidential
                  </span>
                </label>
                <div className="relative">
                  <Percent size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                  <input
                    type="number"
                    step="0.1"
                    value={commission}
                    onChange={(e) => setCommission(e.target.value)}
                    onFocus={() => setShowCommission(true)}
                    placeholder="Ex: 10"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCommission(!showCommission)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-ink"
                  >
                    {showCommission ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
                <p className="text-[10px] text-stone mt-1">
                  Visible uniquement par vous et les Vendeurs affiliés. Ce champ n'apparaît jamais côté client.
                </p>
              </div>

              {/* Shipping fees — Boutique only */}
              {isBoutique && (
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Frais de livraison</label>
                  <div className="relative">
                    <Truck size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                    <input
                      type="number"
                      step="0.01"
                      value={shippingFees}
                      onChange={(e) => setShippingFees(e.target.value)}
                      placeholder="0.00 (gratuit si vide)"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                    />
                  </div>
                </div>
              )}

              {/* Stock */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Quantité en stock</label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                  placeholder="Ex: 10"
                  className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
              </div>

              <div className="flex gap-3 pt-2 sticky bottom-0 bg-cream pb-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl border border-sand-dark text-ink font-semibold text-sm hover:bg-sand transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
                >
                  {product ? "Enregistrer" : "Publier"}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
