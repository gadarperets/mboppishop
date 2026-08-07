import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate(from);
    } else {
      setError("Email ou mot de passe incorrect.");
    }
  };

  const fillDemo = (type: "customer" | "seller" | "boutique" | "vendor") => {
    if (type === "customer") {
      setEmail("emilie@example.com");
      setPassword("demo123");
    } else if (type === "seller") {
      setEmail("atelier@lumiere.fr");
      setPassword("demo123");
    } else if (type === "boutique") {
      setEmail("boutique@mboppishop.com");
      setPassword("demo123");
    } else {
      setEmail("vendeur@mboppishop.com");
      setPassword("demo123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="font-serif text-3xl font-bold text-ink">MboppiShop</Link>
          <h1 className="mt-4 font-serif text-2xl font-bold text-ink">Connexion</h1>
          <p className="mt-2 text-stone text-sm">Bon retour parmi nous !</p>
        </div>

        <div className="p-8 rounded-3xl bg-cream border border-sand-dark shadow-premium">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-ink mb-2">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="votre@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-ink mb-2">Mot de passe</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone hover:text-ink"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Connexion..." : <>Se connecter <ArrowRight size={18} /></>}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-sand-dark">
            <p className="text-xs text-stone text-center mb-3">Comptes de démonstration :</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => fillDemo("customer")}
                className="py-2 px-3 rounded-lg bg-sand text-xs text-ink-soft hover:bg-sand-dark transition-colors"
              >
                👤 Client
              </button>
              <button
                onClick={() => fillDemo("seller")}
                className="py-2 px-3 rounded-lg bg-sand text-xs text-ink-soft hover:bg-sand-dark transition-colors"
              >
                🎨 Créateur
              </button>
              <button
                onClick={() => fillDemo("boutique")}
                className="py-2 px-3 rounded-lg bg-sand text-xs text-ink-soft hover:bg-sand-dark transition-colors"
              >
                🛍️ Boutique
              </button>
              <button
                onClick={() => fillDemo("vendor")}
                className="py-2 px-3 rounded-lg bg-sand text-xs text-ink-soft hover:bg-sand-dark transition-colors"
              >
                📦 Vendeur
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-stone">
          Pas encore de compte ? {""}
          <Link to="/inscription" className="text-clay font-semibold hover:underline">
            Créer un compte
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
