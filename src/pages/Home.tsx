import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Leaf,
  Star,
  Quote,
} from "lucide-react";
import {
  categories,
} from "../data/products";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import StarRating from "../components/StarRating";
import { useCurrency } from "../context/CurrencyContext";

export default function Home() {
  const { formatPrice } = useCurrency();
  const { getBestsellers, getNewArrivals, products: allProducts, sellers, getBySeller } = useProducts();
  // Exclude admin products from home (they appear only in Vitrine)
  const products = allProducts.filter((p) => p.sellerId !== "admin");
  const bestsellers = getBestsellers().filter((p) => p.sellerId !== "admin").slice(0, 4);
  const newArrivals = getNewArrivals().filter((p) => p.sellerId !== "admin").slice(0, 4);
  const featuredSellers = sellers.filter((s) => getBySeller(s.userId).length > 0).slice(0, 3);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 -right-24 w-[28rem] h-[28rem] rounded-full bg-clay-pale/50 blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-sand-dark/50 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-clay-pale/70 text-clay-dark text-xs font-semibold uppercase tracking-wider">
                <Sparkles size={14} /> Marketplace de créateurs
              </span>
              <h1 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-ink leading-[1.04] text-balance">
                L'artisanat français,{" "}
                <span className="text-clay italic">à portée de clic.</span>
              </h1>
              <p className="mt-6 text-lg text-ink-soft max-w-md leading-relaxed">
                MboppiShop réunit des créateurs indépendants de toute la France.
                Découvrez des pièces uniques, faites main, et soutenez le
                savoir-faire local.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/boutique"
                  className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
                >
                  Explorer la boutique
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  to="/createurs"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-ink/15 text-ink font-semibold hover:bg-ink hover:text-cream transition-colors"
                >
                  Nos créateurs
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-8">
                {[
                  ["200+", "Créateurs"],
                  ["5 000+", "Pièces uniques"],
                  ["4.8/5", "Note moyenne"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-serif text-3xl font-bold text-ink">{n}</p>
                    <p className="text-sm text-stone">{l}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                <img
                  src="/images/hero.jpg"
                  alt="Créations MboppiShop"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating card — rating */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -left-4 sm:-left-8 top-10 bg-cream rounded-2xl shadow-xl p-3 pr-4 flex items-center gap-3 max-w-[15rem]"
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <img
                    src="/images/p-bijoux-1.jpg"
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-clay text-clay" />
                    <span className="text-xs font-bold text-ink">4.9</span>
                  </div>
                  <p className="text-xs text-stone leading-tight mt-0.5">
                    Collier argent martelé
                  </p>
                  <p className="text-sm font-semibold text-clay">
                    {formatPrice(79)}
                  </p>
                </div>
              </motion.div>

              {/* Floating card — delivery */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="absolute -right-3 sm:-right-6 bottom-10 section-dark rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-clay/20 flex items-center justify-center">
                  <Truck size={18} className="text-clay-light" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Livraison offerte</p>
                  <p className="text-xs text-cream/60">dès 60 € d'achat</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ── */}
      <section className="border-y border-sand-dark bg-sand/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              [ShieldCheck, "Créateurs vérifiés"],
              [Truck, "Livraison soignée"],
              [Leaf, "Soutien local"],
              [Sparkles, "Pièces uniques"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof ShieldCheck;
              return (
                <div
                  key={label as string}
                  className="flex items-center gap-3 justify-center md:justify-start"
                >
                  <I size={20} className="text-clay shrink-0" />
                  <span className="text-sm font-medium text-ink-soft">
                    {label as string}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-clay text-sm font-semibold uppercase tracking-wider">
              Explorer
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
              Nos univers
            </h2>
          </div>
          <Link
            to="/boutique"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-clay transition-colors"
          >
            Tout voir <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link
                to={`/boutique/${c.slug}`}
                className="group relative block aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream">
                    {c.name}
                  </h3>
                  <p className="text-cream/70 text-sm mt-1 line-clamp-1">
                    {c.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-cream/90 text-sm font-medium opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Découvrir <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Bestsellers ── */}
      {bestsellers.length > 0 && (
      <section className="bg-sand/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-clay text-sm font-semibold uppercase tracking-wider">
                Les coups de cœur
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
                Best-sellers
              </h2>
            </div>
            <Link
              to="/boutique"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-clay transition-colors"
            >
              Tout voir <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestsellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ── Values ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-clay text-sm font-semibold uppercase tracking-wider">
            Pourquoi MboppiShop
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
            Une autre façon de consommer
          </h2>
          <p className="mt-4 text-ink-soft">
            Chaque achat sur MboppiShop soutient directement un créateur
            indépendant. Fini la fast-mode, place à l'authentique.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            [ShieldCheck, "Créateurs vérifiés", "Chaque vendeur est sélectionné et son savoir-faire authentifié avant de rejoindre la marketplace."],
            [Leaf, "Éco-responsable", "Des matières naturelles, du fait-main et du circuit court pour réduire l'empreinte."],
            [Truck, "Livraison soignée", "Emballage protecteur et expédition rapide, avec suivi de votre commande."],
            [Sparkles, "Pièces uniques", "Des éditions limitées et des créations originales que vous ne trouverez nulle part ailleurs."],
          ].map(([Icon, title, desc], i) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <motion.div
                key={title as string}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-sand/50 border border-sand-dark/40"
              >
                <div className="w-12 h-12 rounded-xl bg-clay/10 flex items-center justify-center mb-4">
                  <I size={22} className="text-clay" />
                </div>
                <h3 className="font-serif text-lg font-bold text-ink">
                  {title as string}
                </h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                  {desc as string}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── New arrivals ── */}
      {newArrivals.length > 0 && (
      <section className="section-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-clay-light text-sm font-semibold uppercase tracking-wider">
                Fraîchement arrivés
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold">
                Nouveautés
              </h2>
            </div>
            <Link
              to="/boutique"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-cream/70 hover:text-clay-light transition-colors"
            >
              Tout voir <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ── Featured creators ── */}
      {featuredSellers.length > 0 && (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-clay text-sm font-semibold uppercase tracking-wider">
            Ils créent pour vous
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
            Créateurs à la une
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSellers.map((s, i) => (
            <motion.div
              key={s.userId}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                to={`/createur/${s.userId}`}
                className="group block p-6 rounded-2xl bg-sand/50 border border-sand-dark/40 hover:bg-sand transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-cream font-serif text-xl font-bold shrink-0"
                    style={{ backgroundColor: s.avatarColor }}
                  >
                    {s.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-bold text-ink group-hover:text-clay transition-colors">
                      {s.sellerName}
                    </h3>
                    <p className="text-sm text-stone">{s.location}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-sand-dark/40 text-xs font-medium">
                    {s.role === "boutique" ? "🛍️ Boutique" : "🎨 Créateur"}
                  </span>
                  <span className="text-sm font-semibold text-clay group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Voir <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
      )}

      {/* ── Testimonial ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative rounded-3xl bg-clay text-cream overflow-hidden p-10 sm:p-16">
          <Quote
            size={120}
            className="absolute -top-4 -left-2 text-cream/10"
            strokeWidth={1}
          />
          <div className="relative max-w-3xl">
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={20}
                  className="fill-cream text-cream"
                />
              ))}
            </div>
            <p className="font-serif text-2xl sm:text-3xl leading-snug">
              « J'ai découvert sur MboppiShop des créateurs que je ne connaissais
              pas. La qualité est exceptionnelle et on sent qu'il y a une
              vraie personne derrière chaque pièce. »
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-cream/20 flex items-center justify-center font-serif font-bold">
                É
              </div>
              <div>
                <p className="font-semibold">Émilie R.</p>
                <p className="text-cream/70 text-sm">Cliente depuis 2022</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-sand border border-sand-dark p-10 sm:p-14 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            Rejoignez le cercle MboppiShop
          </h2>
          <p className="mt-3 text-ink-soft max-w-md mx-auto">
            Recevez nos coups de cœur, nouveautés et offres exclusives chaque
            semaine. Et -10% sur votre première commande.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="votre@email.com"
              className="flex-1 px-5 py-3 rounded-full bg-cream border border-sand-dark text-ink placeholder:text-stone/60 outline-none focus:border-clay"
            />
            <button className="px-7 py-3 rounded-full bg-ink text-cream font-semibold hover:bg-clay transition-colors">
              Je m'inscris
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
