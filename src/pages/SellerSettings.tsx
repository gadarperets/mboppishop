import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Store, MapPin, Globe, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../context/ProductContext";
import SellerSidebar from "../components/SellerSidebar";

export default function SellerSettings() {
  const { user } = useAuth();
  const { sellers } = useProducts();
  const [saved, setSaved] = useState(false);

  if (!user) return null;
  const sellerMeta = sellers.find((s) => s.userId === user.id);

  const [name, setName] = useState(sellerMeta?.sellerName || user.boutiqueName || user.name);
  const [location, setLocation] = useState(sellerMeta?.location || user.boutiqueLocation || "");
  const [bio, setBio] = useState("");
  const [longBio, setLongBio] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="pt-24 sm:pt-28">
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">Paramètres</h1>
          <p className="text-stone text-sm mt-1">Gérez les informations de votre profil vendeur.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <SellerSidebar />
          <div className="flex-1 min-w-0">
            <div className="p-8 rounded-2xl bg-cream border border-sand-dark shadow-premium">
              {saved && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-sage/20 text-sage-dark text-sm font-medium"
                >
                  <CheckCircle2 size={18} /> Modifications enregistrées avec succès !
                </motion.div>
              )}

              <form onSubmit={handleSave} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    <Store size={16} className="inline mr-1.5 -mt-0.5" />
                    Nom de la boutique / atelier
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    <MapPin size={16} className="inline mr-1.5 -mt-0.5" />
                    Localisation
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ville, Pays"
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Courte bio</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={2}
                    placeholder="Décrivez votre activité en une phrase..."
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Bio détaillée</label>
                  <textarea
                    value={longBio}
                    onChange={(e) => setLongBio(e.target.value)}
                    rows={4}
                    placeholder="Racontez votre histoire, votre savoir-faire..."
                    className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">
                    <Globe size={16} className="inline mr-1.5 -mt-0.5" />
                    Réseaux sociaux
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="Instagram" className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                    <input placeholder="Site web" className="w-full px-4 py-2.5 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
                >
                  <Save size={18} /> Enregistrer les modifications
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
