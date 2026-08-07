import type { Review } from "../lib/types";

export const reviews: Review[] = [
  // ── Affiche Aurore ──
  { id: "r1", productId: "affiche-aurore", authorName: "Émilie R.", authorInitials: "ÉR", authorColor: "#b8552f", rating: 5, title: "Magnifique !", comment: "Les couleurs sont encore plus belles en vrai. Le papier d'Arches donne une texture incroyable. Je l'ai accrochée dans mon salon, tout le monde la remarque.", date: "2024-11-15", verified: true, helpful: 12 },
  { id: "r2", productId: "affiche-aurore", authorName: "Thomas D.", authorInitials: "TD", authorColor: "#5c4a32", rating: 4, title: "Très belle affiche", comment: "Qualité d'impression au rendez-vous. Le cadre n'est pas inclus, il faut le commander à part. Mais l'affiche en elle-même est superbe.", date: "2024-10-22", verified: true, helpful: 5 },
  { id: "r3", productId: "affiche-aurore", authorName: "Sophie M.", authorInitials: "SM", authorColor: "#7c6f5b", rating: 5, title: "Coup de foudre", comment: "J'ai offert cette affiche à ma sœur, elle était ravie. Le certificat d'authenticité est un vrai plus.", date: "2024-09-30", verified: true, helpful: 8 },

  // ── Vase Dune ──
  { id: "r4", productId: "vase-dune", authorName: "Camille B.", authorInitials: "CB", authorColor: "#6b7c5e", rating: 5, title: "Un vase qui en jette", comment: "Tourné à la main, on le sent. Les reflets dorés de l'émail changent selon la lumière. Un objet d'art autant qu'un vase.", date: "2024-12-01", verified: true, helpful: 9 },
  { id: "r5", productId: "vase-dune", authorName: "Marc L.", authorInitials: "ML", authorColor: "#8b5e3c", rating: 4, title: "Beau mais fragile", comment: "Très beau vase, mais il faut le manipuler avec précaution. L'emballage était impeccable, aucune casse à la livraison.", date: "2024-11-18", verified: true, helpful: 3 },

  // ── Sac Voyage ──
  { id: "r6", productId: "sac-voyage", authorName: "Julie P.", authorInitials: "JP", authorColor: "#c9a84c", rating: 5, title: "Mon sac de tous les jours", comment: "Le cuir est déjà magnifique et je sais qu'il va encore s'embellir. Les compartiments sont bien pensés. Je l'adore.", date: "2024-12-05", verified: true, helpful: 15 },
  { id: "r7", productId: "sac-voyage", authorName: "Antoine G.", authorInitials: "AG", authorColor: "#5c4a32", rating: 5, title: "Qualité exceptionnelle", comment: "On sent le travail artisanal. Le cuir est épais et souple à la fois. La doublure est soignée. Rapport qualité-prix imbattable.", date: "2024-11-28", verified: true, helpful: 11 },
  { id: "r8", productId: "sac-voyage", authorName: "Léa F.", authorInitials: "LF", authorColor: "#b8552f", rating: 4, title: "Très beau sac", comment: "Le sac est magnifique. Seul bémol : la bretelle est un peu raide au début, mais elle s'assouplit avec le temps.", date: "2024-10-15", verified: true, helpful: 4 },

  // ── Collier Argent ──
  { id: "r9", productId: "collier-argent", authorName: "Marie C.", authorInitials: "MC", authorColor: "#7c6f5b", rating: 5, title: "Élégant et brut", comment: "Le martelage donne un aspect vivant au pendentif. Il capte la lumière de façon sublime. L'écrin en lin est un beau détail.", date: "2024-11-20", verified: true, helpful: 7 },
  { id: "r10", productId: "collier-argent", authorName: "Paul R.", authorInitials: "PR", authorColor: "#3a342e", rating: 4, title: "Beau collier", comment: "Offert à ma femme, elle le porte tous les jours. La chaîne est ajustable, c'est pratique.", date: "2024-10-08", verified: true, helpful: 6 },

  // ── Bougie ──
  { id: "r11", productId: "bougie-artisanale", authorName: "Isabelle N.", authorInitials: "IN", authorColor: "#6b7c5e", rating: 5, title: "Parfum envoûtant", comment: "Le parfum cèdre-vanille est addictif. La cire de soja brûle proprement, pas de suie. Et le contenant en béton est stylé.", date: "2024-12-02", verified: true, helpful: 10 },
  { id: "r12", productId: "bougie-artisanale", authorName: "David H.", authorInitials: "DH", authorColor: "#8b5e3c", rating: 4, title: "Bonne bougie", comment: "45h de combustion comme promis. Le parfum est subtil sans être entêtant. J'en ai racheté deux.", date: "2024-11-10", verified: true, helpful: 4 },
  { id: "r13", productId: "bougie-artisanale", authorName: "Anne V.", authorInitials: "AV", authorColor: "#c9a84c", rating: 5, title: "Ma bougie préférée", comment: "J'ai testé beaucoup de bougies artisanales, celle-ci est la meilleure. Le contenant est réutilisable en pot à plante.", date: "2024-10-25", verified: true, helpful: 8 },

  // ── Montre Ligne ──
  { id: "r14", productId: "montre-ligne", authorName: "Lucas T.", authorInitials: "LT", authorColor: "#5c4a32", rating: 5, title: "Minimalisme parfait", comment: "Exactement ce que je cherchais : pas de fioritures, juste l'heure. Le cadran blanc est lumineux, le bracelet cuir est souple.", date: "2024-11-30", verified: true, helpful: 6 },
  { id: "r15", productId: "montre-ligne", authorName: "Claire D.", authorInitials: "CD", authorColor: "#b8552f", rating: 4, title: "Belle montre", comment: "Le design est épuré et élégant. Le boîtier 36mm est parfait pour mon poignet. Seul regret : pas de dateur.", date: "2024-11-05", verified: true, helpful: 3 },

  // ── Appareil photo ──
  { id: "r16", productId: "appareil-photo", authorName: "Nicolas B.", authorInitials: "NB", authorColor: "#3a342e", rating: 5, title: "Retour à l'argentique", comment: "L'appareil est impeccable, entièrement révisé. L'obturateur fonctionne parfaitement. Un bonheur de shooter en pellicule.", date: "2024-12-08", verified: true, helpful: 5 },

  // ── Tableau Terre ──
  { id: "r17", productId: "tableau-terre", authorName: "Frédérique A.", authorInitials: "FA", authorColor: "#b8552f", rating: 5, title: "Pièce forte", comment: "Les couleurs terracotta réchauffent tout le mur. C'est une œuvre originale, on sent le geste de l'artiste. Le certificat rassure.", date: "2024-11-25", verified: true, helpful: 7 },

  // ── Gravure Botanique ──
  { id: "r18", productId: "gravure-botanique", authorName: "Aurélie K.", authorInitials: "AK", authorColor: "#6b7c5e", rating: 4, title: "Poétique", comment: "La gravure est délicate et le cadre en hêtre est bien fini. La vitre anti-reflet est un vrai plus. Prêt à accrocher, c'est pratique.", date: "2024-10-30", verified: true, helpful: 4 },
  { id: "r19", productId: "gravure-botanique", authorName: "Romain S.", authorInitials: "RS", authorColor: "#7c6f5b", rating: 5, title: "Cadeau réussi", comment: "Offert pour un emménagement, effet garanti. Le motif botanique est intemporel.", date: "2024-09-20", verified: true, helpful: 6 },

  // ── Lampe Halo ──
  { id: "r20", productId: "lampe-halo", authorName: "Véronique M.", authorInitials: "VM", authorColor: "#c9a84c", rating: 4, title: "Lumière d'ambiance", comment: "Le variateur tactile est génial. La lumière est chaude et tamisée. Parfaite pour la table de chevet.", date: "2024-11-12", verified: true, helpful: 3 },

  // ── Bague Émeraude ──
  { id: "r21", productId: "bague-emeraude", authorName: "Christelle O.", authorInitials: "CO", authorColor: "#588157", rating: 5, title: "Bijou d'exception", comment: "L'émeraude est d'un vert profond, la serti griffe la met en valeur. L'écrin en velours ajoute une touche de luxe.", date: "2024-12-03", verified: true, helpful: 9 },

  // ── Plaid Laine ──
  { id: "r22", productId: "plaid-laine", authorName: "Stéphanie J.", authorInitials: "SJ", authorColor: "#b8552f", rating: 5, title: "Doudou d'adulte", comment: "Ce plaid est d'une douceur... La laine mérinos ne gratte pas du tout. Les couleurs terracotta sont top.", date: "2024-11-08", verified: true, helpful: 7 },

  // ── Foulard Soie ──
  { id: "r23", productId: "foulard-soie", authorName: "Amandine L.", authorInitials: "AL", authorColor: "#c9a84c", rating: 4, title: "Soie fluide", comment: "Le tissu est d'une fluidité incroyable. Les couleurs sont vives. Je le porte en bandeau, ça change du classique.", date: "2024-10-18", verified: true, helpful: 2 },

  // ── Coussin Brodé ──
  { id: "r24", productId: "coussin-brode", authorName: "Benoît W.", authorInitials: "BW", authorColor: "#7c6f5b", rating: 4, title: "Qualité lin", comment: "Le lin lavé est très agréable au toucher. La broderie est discrète et élégante. L'insert en duvet est moelleux.", date: "2024-11-02", verified: true, helpful: 3 },

  // ── Service à Thé ──
  { id: "r25", productId: "service-the", authorName: "Yuki T.", authorInitials: "YT", authorColor: "#3a342e", rating: 5, title: "Art de vivre", comment: "La céramique mate est superbe. Le service à thé a une vraie âme japonaise. La théière verse parfaitement.", date: "2024-10-05", verified: true, helpful: 5 },

  // ── Valise Vintage ──
  { id: "r26", productId: "valise-vintage", authorName: "Hugo P.", authorInitials: "HP", authorColor: "#8b5e3c", rating: 4, title: "Objet de décor", comment: "La valise est magnifique. Le cuir patiné a du caractère. Je l'utilise comme table basse dans mon entrée.", date: "2024-09-28", verified: true, helpful: 4 },

  // ── Boucles Dorées ──
  { id: "r27", productId: "boucles-dorees", authorName: "Nathalie E.", authorInitials: "NE", authorColor: "#c9a84c", rating: 4, title: "Légères et brillantes", comment: "Les créoles sont légères, on les oublie. La dorure est belle, pas de réaction allergique.", date: "2024-11-14", verified: true, helpful: 2 },

  // ── Machine à Écrire ──
  { id: "r28", productId: "machine-ecrire", authorName: "Gaspard U.", authorInitials: "GU", authorColor: "#3a342e", rating: 5, title: "Nostalgie pure", comment: "Le cliquetis des touches, l'odeur du ruban... C'est magique. Toutes les touches fonctionnent, la révision est impeccable.", date: "2024-12-06", verified: true, helpful: 6 },
];

export const getReviewsByProduct = (productId: string) =>
  reviews.filter((r) => r.productId === productId);

export const getAverageRating = (productId: string) => {
  const productReviews = getReviewsByProduct(productId);
  if (productReviews.length === 0) return 0;
  return productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
};
