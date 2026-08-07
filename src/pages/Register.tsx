import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Lock, User, Eye, EyeOff, ArrowRight, Store, UserCircle,
  Globe, ShoppingBag, Package, MapPin, Phone, Copy, CheckCircle2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { countries, getCurrencyByCountry } from "../lib/currencies";
import type { UserRole } from "../lib/types";

const roleOptions: {
  value: UserRole;
  label: string;
  desc: string;
  icon: typeof Store;
}[] = [
  { value: "customer", label: "Client", desc: "Acheter des créations", icon: UserCircle },
  { value: "seller", label: "Créateur", desc: "Vendre mes pièces", icon: Store },
  { value: "boutique", label: "Boutiques", desc: "Ma boutique en ligne", icon: ShoppingBag },
  { value: "vendor", label: "Vendeur", desc: "Distribuer des produits", icon: Package },
];

const sellerRoles: UserRole[] = ["seller", "boutique", "vendor"];

// ── Shared input component ──
function FormInput({
  label, icon: Icon, type = "text", value, onChange, placeholder, required, minLength,
}: {
  label: string;
  icon: typeof Mail;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  minLength?: number;
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-2">{label}</label>
      <div className="relative">
        <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          minLength={minLength}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-ink"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  // Common fields
  const [role, setRole] = useState<UserRole>("customer");
  const [country, setCountry] = useState("FR");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Boutique-specific
  const [boutiqueName, setBoutiqueName] = useState("");
  const [ownerContact, setOwnerContact] = useState("");
  const [boutiqueLocation, setBoutiqueLocation] = useState("");

  // UI state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [successUser, setSuccessUser] = useState<{ name: string; affiliationCode?: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCurrency = getCurrencyByCountry(country);

  const needsConfirm = role === "vendor" || role === "boutique";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Password confirmation check
    if (needsConfirm && password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }

    setLoading(true);
    const result = await register({
      name,
      email,
      password,
      role,
      country,
      boutiqueName: role === "boutique" ? boutiqueName : undefined,
      ownerContact: role === "boutique" ? ownerContact : undefined,
      boutiqueLocation: role === "boutique" ? boutiqueLocation : undefined,
    });
    setLoading(false);

    if (result) {
      if (role === "vendor") {
        // Show success screen with affiliation code
        setSuccessUser({ name: result.name, affiliationCode: result.affiliationCode });
      } else {
        navigate(sellerRoles.includes(role) ? "/vendeur" : "/");
      }
    } else {
      setError("Cet email est déjà utilisé.");
    }
  };

  const copyCode = () => {
    if (successUser?.affiliationCode) {
      navigator.clipboard.writeText(successUser.affiliationCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // ── Vendor success screen ──
  if (successUser) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center"
        >
          <div className="p-8 rounded-3xl bg-cream border border-sand-dark shadow-premium-lg">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 15, delay: 0.2 }}
              className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={32} className="text-sage-dark" />
            </motion.div>

            <h1 className="font-serif text-2xl font-bold text-ink">
              Bienvenue, {successUser.name} !
            </h1>
            <p className="mt-2 text-stone text-sm">
              Votre compte vendeur a été créé avec succès.
            </p>

            {/* Affiliation code */}
            <div className="mt-8 p-5 rounded-2xl bg-gradient-gold">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/60 mb-2">
                Votre code d'affiliation
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-3xl font-bold text-ink tracking-widest">
                  {successUser.affiliationCode}
                </span>
                <button
                  onClick={copyCode}
                  className="p-2 rounded-lg bg-ink/10 hover:bg-ink/20 transition-colors"
                  title="Copier le code"
                >
                  {copied ? <CheckCircle2 size={20} className="text-sage-dark" /> : <Copy size={20} className="text-ink" />}
                </button>
              </div>
              <p className="mt-3 text-xs text-ink/60">
                Partagez ce code pour gagner des commissions sur chaque vente référée.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => navigate("/vendeur")}
                className="w-full py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2"
              >
                Accéder à mon espace <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("/")}
                className="w-full py-2 text-stone text-sm hover:text-ink transition-colors"
              >
                Explorer la boutique
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="font-serif text-3xl font-bold text-ink">MboppiShop</Link>
          <h1 className="mt-4 font-serif text-2xl font-bold text-ink">Inscription</h1>
          <p className="mt-2 text-stone text-sm">Rejoignez la communauté MboppiShop</p>
        </div>

        <div className="p-8 rounded-3xl bg-cream border border-sand-dark shadow-premium">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* ── Role selector 2×2 ── */}
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">Je suis...</label>
              <div className="grid grid-cols-2 gap-3">
                {roleOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isActive = role === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => { setRole(opt.value); setError(""); }}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        isActive
                          ? "border-clay bg-clay-pale/30"
                          : "border-sand-dark hover:border-stone"
                      }`}
                    >
                      <Icon size={24} className={`mx-auto mb-1 ${isActive ? "text-clay" : "text-stone"}`} />
                      <p className="text-sm font-semibold text-ink">{opt.label}</p>
                      <p className="text-xs text-stone">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Country selector (all roles) ── */}
            <div>
              <label className="block text-sm font-semibold text-ink mb-2">
                <Globe size={14} className="inline mr-1" /> Pays de résidence
              </label>
              <div className="relative">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay appearance-none cursor-pointer"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-stone" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-stone">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-sand font-medium">
                  {selectedCurrency.code} {selectedCurrency.symbol}
                </span>
                <span>Les prix seront affichés en {selectedCurrency.label}</span>
              </div>
            </div>

            {/* ── Boutique-specific fields ── */}
            <AnimatePresence mode="wait">
              {role === "boutique" && (
                <motion.div
                  key="boutique-fields"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5 overflow-hidden"
                >
                  <FormInput
                    label="Nom de la Boutique"
                    icon={Store}
                    value={boutiqueName}
                    onChange={setBoutiqueName}
                    placeholder="Ex: La Maison Dorée"
                    required
                  />
                  <FormInput
                    label="Contact du propriétaire"
                    icon={Phone}
                    value={ownerContact}
                    onChange={setOwnerContact}
                    placeholder="Ex: +33 6 12 34 56 78"
                    required
                  />
                  <FormInput
                    label="Localisation de la Boutique"
                    icon={MapPin}
                    value={boutiqueLocation}
                    onChange={setBoutiqueLocation}
                    placeholder="Ex: Bordeaux, France"
                    required
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Name (all roles) ── */}
            <FormInput
              label={role === "boutique" ? "Nom complet (propriétaire)" : "Nom complet"}
              icon={User}
              value={name}
              onChange={setName}
              placeholder="Votre nom"
              required
            />

            {/* ── Email (all roles) ── */}
            <FormInput
              label="Email"
              icon={Mail}
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="votre@email.com"
              required
            />

            {/* ── Password (all roles) ── */}
            <FormInput
              label="Mot de passe"
              icon={Lock}
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="6 caractères minimum"
              required
              minLength={6}
            />

            {/* ── Confirm password (Vendeur + Boutiques) ── */}
            <AnimatePresence mode="wait">
              {needsConfirm && (
                <motion.div
                  key="confirm-pw"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <FormInput
                    label="Confirmer le mot de passe"
                    icon={Lock}
                    type="password"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    placeholder="Retapez votre mot de passe"
                    required
                    minLength={6}
                  />
                  {confirmPassword && password !== confirmPassword && (
                    <p className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                      Les mots de passe ne correspondent pas
                    </p>
                  )}
                  {confirmPassword && password === confirmPassword && (
                    <p className="mt-1.5 text-xs text-sage-dark flex items-center gap-1">
                      <CheckCircle2 size={12} /> Mots de passe identiques
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Vendor hint ── */}
            <AnimatePresence mode="wait">
              {role === "vendor" && (
                <motion.div
                  key="vendor-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-3 rounded-lg bg-clay-pale/30 border border-clay/20 text-xs text-ink-soft"
                >
                  💡 Un <strong>code d'affiliation</strong> vous sera attribué automatiquement
                  pour gagner des commissions sur les ventes référées.
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Submit ── */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Création..." : <>Créer mon compte <ArrowRight size={18} /></>}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-sm text-stone">
          Déjà un compte ?{" "}
          <Link to="/connexion" className="text-clay font-semibold hover:underline">
            Se connecter
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
