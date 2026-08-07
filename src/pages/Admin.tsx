import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Trash2, X, Package, ImagePlus, ShieldCheck, Percent, Truck, Eye, EyeOff, Search, CheckCircle2, Lock,
} from "lucide-react";
import { useProducts } from "../context/ProductContext";
import { useCurrency } from "../context/CurrencyContext";
import { categories } from "../data/products";
import type { Product } from "../lib/types";

const ADMIN_PASSWORD = "mboppishop2024";

export default function Admin() {
  const { formatPrice } = useCurrency();
  const { products, addProduct, deleteProduct } = useProducts();
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  // Admin products only
  const adminProducts = products.filter((p) => p.sellerId === "admin");
  const filtered = adminProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("Mot de passe incorrect.");
    }
  };

  // ── Login screen ──
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-ink text-clay flex items-center justify-center mx-auto mb-4">
              <Lock size={28} />
            </div>
            <h1 className="font-serif text-2xl font-bold text-ink">Accès Admin</h1>
            <p className="mt-2 text-stone text-sm">Zone réservée — veuillez vous authentifier.</p>
          </div>
          <div className="p-8 rounded-3xl bg-cream border border-sand-dark shadow-premium">
            <form onSubmit={handleAuth} className="space-y-5">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300 text-sm">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Mot de passe</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  autoFocus
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
              >
                Se connecter
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Admin dashboard ──
  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={22} className="text-clay" />
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">Administration</h1>
              </div>
              <p className="text-stone text-sm mt-1">
                {adminProducts.length} offre{adminProducts.length > 1 ? "s" : ""} dans la vitrine
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
            >
              <Plus size={18} /> Ajouter une offre
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-6 relative max-w-sm">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher une offre..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Package size={48} className="text-sand-dark mx-auto mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-xl text-ink mb-2">Aucune offre pour le moment</h3>
            <p className="text-stone text-sm mb-6">
              Cliquez sur « Ajouter une offre » pour publier dans la vitrine.
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-clay text-white font-semibold text-sm hover:bg-clay-dark transition-colors"
            >
              <Plus size={18} /> Ajouter une offre
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-sand-dark">
            <table className="w-full text-sm">
              <thead className="bg-sand/50">
                <tr className="text-left text-stone">
                  <th className="px-4 py-3 font-semibold">Produit</th>
                  <th className="px-4 py-3 font-semibold">Catégorie</th>
                  <th className="px-4 py-3 font-semibold">Prix</th>
                  <th className="px-4 py-3 font-semibold">Stock</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-dark">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-sand/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                        <p className="font-medium text-ink truncate max-w-[200px]">{p.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-stone text-xs">{categories.find(c => c.id === p.categoryId)?.name || "—"}</td>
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
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => deleteProduct(p.id)}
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

      {/* Form modal */}
      <AdminProductForm
        open={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={(data) => {
          addProduct({
            ...data,
            id: `admin-${Date.now()}`,
            sellerId: "admin",
            rating: 0,
            reviewCount: 0,
            isNew: true,
            tags: [],
            colors: [],
            materials: data.materials || "",
          });
          setShowForm(false);
        }}
      />
    </div>
  );
}

// ── Admin Product Form Modal ──
function AdminProductForm({
  open, onClose, onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Product) => void;
}) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [warranty, setWarranty] = useState("");
  const [shippingFees, setShippingFees] = useState("");
  const [stock, setStock] = useState("1");
  const [photos, setPhotos] = useState<string[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const remaining = 5 - photos.length;
    const toAdd = Array.from(files).slice(0, remaining);
    toAdd.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setPhotos((prev) => {
          if (prev.length >= 5) return prev;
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
    const slug = `vitrine-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
    onSubmit({
      id: "",
      slug,
      name,
      categoryId,
      price: parseFloat(price) || 0,
      oldPrice: oldPrice ? parseFloat(oldPrice) : undefined,
      image: photos[0] || "/images/placeholder.jpg",
      photos,
      description,
      details: [],
      sellerId: "admin",
      rating: 0,
      reviewCount: 0,
      stock: parseInt(stock) || 0,
      tags: [],
      isNew: true,
      materials: "",
      colors: [],
      warranty: warranty || undefined,
      shippingFees: shippingFees ? parseFloat(shippingFees) : 0,
    });
    // Reset
    setName("");
    setDescription("");
    setPrice("");
    setOldPrice("");
    setWarranty("");
    setShippingFees("");
    setStock("1");
    setPhotos([]);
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
              <h2 className="font-serif text-lg font-bold text-ink">Nouvelle offre vitrine</h2>
              <button onClick={onClose} className="p-2 text-stone hover:text-ink">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Photos */}
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Photos (max 5)</label>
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
                  {photos.length < 5 && (
                    <label className="aspect-square rounded-xl border-2 border-dashed border-sand-dark flex flex-col items-center justify-center cursor-pointer hover:border-clay hover:bg-sand/30 transition-colors">
                      <ImagePlus size={20} className="text-stone" />
                      <span className="text-[10px] text-stone mt-1">Ajouter</span>
                      <input type="file" accept="image/*" multiple onChange={handlePhotoUpload} className="hidden" />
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
                  placeholder="Ex: Offre spéciale été"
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
                  placeholder="Décrivez l'offre..."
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
                  <label className="block text-sm font-semibold text-stone mb-2">Prix promo <span className="text-xs font-normal">(optionnel)</span></label>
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
                    placeholder="Ex: 2 ans..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>
              </div>

              {/* Shipping fees */}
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
                  Publier l'offre
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
