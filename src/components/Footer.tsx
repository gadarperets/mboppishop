import { Link } from "react-router-dom";
import { Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="section-dark mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="font-serif text-2xl font-bold" style={{ color: "var(--color-cream-fixed)" }}>
              MboppiShop
            </Link>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "rgba(245,243,239,0.6)" }}>
              La marketplace qui rapproche créateurs et amateurs de beau.
              Chaque pièce est unique, chaque achat a du sens.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-clay transition-colors" style={{ background: "rgba(245,243,239,0.1)" }}>
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-clay transition-colors" style={{ background: "rgba(245,243,239,0.1)" }}>
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif font-semibold mb-4" style={{ color: "var(--color-cream-fixed)" }}>Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/boutique", "Boutique"],
                ["/createurs", "Créateurs"],
                ["/a-propos", "À propos"],
                ["/favoris", "Favoris"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-clay-light transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif font-semibold mb-4" style={{ color: "var(--color-cream-fixed)" }}>Catégories</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/boutique/art", "Art & Estampes"],
                ["/boutique/decoration", "Décoration"],
                ["/boutique/mode", "Mode & Cuir"],
                ["/boutique/bijoux", "Bijoux"],
                ["/boutique/maison", "Maison"],
                ["/boutique/vintage", "Vintage"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-clay-light transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-semibold mb-4" style={{ color: "var(--color-cream-fixed)" }}>Newsletter</h4>
            <p className="text-sm mb-4" style={{ color: "rgba(245,243,239,0.6)" }}>
              Recevez nos coups de cœur et nouveautés chaque semaine.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border text-sm focus:outline-none focus:border-clay placeholder:opacity-30"
                style={{ background: "rgba(245,243,239,0.1)", borderColor: "rgba(245,243,239,0.1)", color: "var(--color-cream-fixed)" }}
              />
              <button className="px-4 py-2 rounded-lg bg-clay text-white text-sm font-medium hover:bg-clay-dark transition-colors shrink-0">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: "rgba(245,243,239,0.1)", color: "rgba(245,243,239,0.4)", borderTopWidth: 1 }}>
          <p>© {new Date().getFullYear()} MboppiShop. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <span>Paiement sécurisé</span>
            <span>·</span>
            <span>Livraison soignée</span>
            <span>·</span>
            <span>Retours 14 jours</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
