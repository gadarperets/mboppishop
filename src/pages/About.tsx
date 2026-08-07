import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, Leaf, Sparkles, Heart, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 sm:pt-28">
      {/* Hero */}
      <div className="bg-sand/50 border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-clay text-sm font-semibold uppercase tracking-wider">Notre histoire</p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight">
              MboppiShop, la marketplace qui a du cœur.
            </h1>
            <p className="mt-6 text-lg text-ink-soft leading-relaxed">
              Fondée en 2023, MboppiShop est née d'un constat simple : les créateurs français méritent une vitrine à la hauteur de leur talent. Et les amateurs de beau méritent de trouver des pièces authentiques, sans intermédiaire.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-serif text-3xl font-bold text-ink mb-4">
              Du savoir-faire à portée de clic
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              Chaque jour, des centaines de créateurs travaillent avec passion dans leurs ateliers. Vases tournés à la main, bijoux martelés, sacs cousus point par point — ces pièces portent la trace de celui ou celle qui les a faits.
            </p>
            <p className="text-ink-soft leading-relaxed">
              MboppiShop les réunit sur une seule plateforme, pour que vous puissiez découvrir, choisir et commander directement auprès d'eux. Pas de fast-fashion, pas de production de masse. Juste du beau, du vrai, du fait-main.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img src="/images/hero.jpg" alt="Atelier" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Values */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-clay text-sm font-semibold uppercase tracking-wider">Nos valeurs</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
            Ce qui nous anime
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            [ShieldCheck, "Transparence", "Chaque créateur est vérifié. Chaque produit est décrit avec honnêteté. Pas de surprise, que du bonheur."],
            [Leaf, "Durabilité", "Nous privilégions les matières naturelles, le circuit court et le fait-main — gage de longévité."],
            [Heart, "Proximité", "Acheter sur MboppiShop, c'est soutenir un créateur de sa région. Le contraire de l'anonymat."],
            [Sparkles, "Originalité", "Des pièces uniques ou en édition limitée, que vous ne trouverez dans aucun centre commercial."],
          ].map(([Icon, title, desc], i) => {
            const I = Icon as typeof ShieldCheck;
            return (
              <motion.div
                key={title as string}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-sand/50 border border-sand-dark/40 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-clay/10 flex items-center justify-center mx-auto mb-4">
                  <I size={22} className="text-clay" />
                </div>
                <h3 className="font-serif text-lg font-bold text-ink">{title as string}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{desc as string}</p>
              </motion.div>
            );
          })}
        </div>

        {/* How it works */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-clay text-sm font-semibold uppercase tracking-wider">Comment ça marche</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
            Simple comme bonjour
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {[
            ["1", "Explorez", "Parcourez nos catégories et découvrez les créations de nos vendeurs vérifiés."],
            ["2", "Choisissez", "Lisez les descriptions, matières et avis. Ajoutez vos coups de cœur au panier."],
            ["3", "Commandez", "Payez en toute sécurité. Le créateur expédie votre pièce avec soin."],
          ].map(([num, title, desc]) => (
            <div key={num} className="text-center">
              <div className="w-14 h-14 rounded-full bg-clay text-white font-serif text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                {num}
              </div>
              <h3 className="font-serif text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="rounded-3xl section-dark p-10 sm:p-14 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Prêt à découvrir ?
          </h2>
          <p className="mt-3 max-w-md mx-auto" style={{ color: "rgba(245,243,239,0.7)" }}>
            Rejoignez les milliers d'amateurs de beau qui font confiance à MboppiShop.
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 mt-6 px-7 py-3.5 rounded-full bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
          >
            Explorer la boutique <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
