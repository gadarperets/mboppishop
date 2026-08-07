import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, Settings, Store, BookOpen, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function SellerSidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const isVendor = user?.role === "vendor";

  const navItems = [
    { to: "/vendeur", label: "Tableau de bord", icon: LayoutDashboard, end: true },
    { to: "/vendeur/produits", label: isVendor ? "Catalogue" : "Mes produits", icon: isVendor ? BookOpen : Package },
    { to: "/vendeur/commandes", label: "Commandes", icon: ShoppingBag },
    { to: "/vendeur/parametres", label: "Paramètres", icon: Settings },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="lg:sticky lg:top-28">
        <div className="flex items-center gap-2 px-4 py-3 mb-2">
          <Store size={18} className="text-clay" />
          <span className="font-serif font-bold text-ink">
            {isVendor ? "Espace vendeur" : "Espace créateur"}
          </span>
        </div>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
          {navItems.map((item) => {
            const isActive = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-clay text-white"
                    : "text-ink-soft hover:bg-sand"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link
          to="/boutique"
          className="hidden lg:flex items-center gap-2 px-4 py-2.5 mt-4 text-sm text-stone hover:text-clay transition-colors"
        >
          <ArrowLeft size={16} /> Retour à la boutique
        </Link>
      </div>
    </aside>
  );
}
