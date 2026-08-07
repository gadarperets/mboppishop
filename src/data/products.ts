import type { Seller, Product, Category } from "../lib/types";

export const sellers: Seller[] = [
  {
    id: "atelier-lumiere",
    name: "Atelier Lumière",
    handle: "atelierlumiere",
    location: "Lyon, France",
    bio: "Estampes limitées et affiches d'art contemporain, imprimées en sérigraphie sur papier d'arches.",
    longBio: "Fondé en 2019 par deux passionnés d'art graphique, l'Atelier Lumière crée des estampes limitées et des affiches d'art contemporain. Chaque pièce est imprimée en sérigraphie artisanale sur papier d'Arches 300g, dans notre atelier lyonnais. Nous collaborons avec des artistes émergents pour offrir des œuvres accessibles et singulières.",
    rating: 4.9,
    reviewCount: 312,
    joinedYear: 2019,
    avatarColor: "#b8552f",
    initials: "AL",
    verified: true,
    specialty: "Art & Estampes",
  },
  {
    id: "maison-ceramique",
    name: "Maison Céramique",
    handle: "maisonceramique",
    location: "Bordeaux, France",
    bio: "Objets de décoration faits main en céramique, laiton et fibres naturelles.",
    longBio: "Maison Céramique est née de la passion de Camille Durand pour les matières brutes et les formes organiques. Depuis son atelier bordelais, elle façonne vases, lampes et coussins qui apportent chaleur et caractère à chaque intérieur. Chaque pièce est tournée à la main, cuite à haute température et émaillée avec des oxydes naturels.",
    rating: 4.8,
    reviewCount: 187,
    joinedYear: 2020,
    avatarColor: "#7c6f5b",
    initials: "MC",
    verified: true,
    specialty: "Décoration",
  },
  {
    id: "studio-marais",
    name: "Studio Marais",
    handle: "studiomarais",
    location: "Paris, France",
    bio: "Maroquinerie minimaliste et accessoires de mode en cuir pleine fleur.",
    longBio: "Installé dans le Marais depuis 2018, le Studio Marais conçoit des sacs, montres et accessoires en cuir pleine fleur, travaillés par des artisans italiens. Notre approche : des lignes épurées, des cuirs nobles qui patinent avec le temps, et une fabrication respectueuse de l'environnement.",
    rating: 4.9,
    reviewCount: 456,
    joinedYear: 2018,
    avatarColor: "#5c4a32",
    initials: "SM",
    verified: true,
    specialty: "Mode & Cuir",
  },
  {
    id: "or-et-argile",
    name: "Or & Argile",
    handle: "oreargile",
    location: "Marseille, France",
    bio: "Bijoux artisanaux en argent martelé et or, sertis de pierres naturelles.",
    longBio: "Or & Argile est l'œuvre de Léa Fontaine, joaillière autodidacte installée à Marseille. Ses créations mêlent argent martelé, or recyclé et pierres naturelles (émeraudes, saphirs, quartz) pour des bijoux bruts et raffinés. Chaque pièce est unique, façonnée à la main dans son atelier du Panier.",
    rating: 4.7,
    reviewCount: 234,
    joinedYear: 2021,
    avatarColor: "#c9a84c",
    initials: "OA",
    verified: true,
    specialty: "Bijoux",
  },
  {
    id: "atelier-chaleureux",
    name: "L'Atelier Chaleureux",
    handle: "atelierchaleureux",
    location: "Nantes, France",
    bio: "Bougies artisanales, textiles tricotés et art de vivre scandinave.",
    longBio: "L'Atelier Chaleureux propose une sélection de bougies coulées à la main à partir de cire de soja, de plaid en laine tricotée et de services de table en céramique. Inspiré par l'art de vivre scandinave, chaque objet est pensé pour rendre le quotidien plus doux et plus beau.",
    rating: 4.8,
    reviewCount: 198,
    joinedYear: 2020,
    avatarColor: "#6b7c5e",
    initials: "AC",
    verified: true,
    specialty: "Maison",
  },
  {
    id: "memoires-vintage",
    name: "Mémoires Vintage",
    handle: "memoiresvintage",
    location: "Lille, France",
    bio: "Pièces vintage chinées et restaurées avec soin : photo, mobilier, objets d'exception.",
    longBio: "Mémoires Vintage est la chineuse de référence. Chaque semaine, Sophie Delacroix parcourt les brocantes et vide-greniers de France pour dénicher des pièces d'exception : appareils photo argentiques, valises en cuir, machines à écrire… Chaque objet est expertisé, nettoyé et mis en valeur avant de trouver un nouveau foyer.",
    rating: 4.6,
    reviewCount: 143,
    joinedYear: 2021,
    avatarColor: "#8b5e3c",
    initials: "MV",
    verified: true,
    specialty: "Vintage",
  },
];

export const categories: Category[] = [
  { id: "art", name: "Art & Estampes", slug: "art", image: "/images/cat-art.jpg", tagline: "Affiches, tableaux et gravures d'art" },
  { id: "deco", name: "Décoration", slug: "decoration", image: "/images/cat-deco.jpg", tagline: "Objets et luminaires design" },
  { id: "mode", name: "Mode & Cuir", slug: "mode", image: "/images/cat-mode.jpg", tagline: "Sacs, accessoires et prêt-à-porter" },
  { id: "bijoux", name: "Bijoux", slug: "bijoux", image: "/images/cat-bijoux.jpg", tagline: "Pièces fines et artisanales" },
  { id: "maison", name: "Maison", slug: "maison", image: "/images/cat-maison.jpg", tagline: "Textile, bougies et art de vivre" },
  { id: "vintage", name: "Vintage", slug: "vintage", image: "/images/cat-vintage.jpg", tagline: "Pièces rares et chinées" },
];

export const products: Product[] = [
  // ── Art & Estampes ──
  {
    id: "affiche-aurore", slug: "affiche-aurore-boreale", name: "Affiche « Aurore boréale »", categoryId: "art", price: 39,
    image: "/images/p-art-1.jpg",
    description: "Affiche d'art contemporain aux couleurs vibrantes, imprimée en sérigraphie sur papier d'Arches 300g. Tirage limité à 50 exemplaires, numéroté et signé.",
    details: ["Sérigraphie sur papier d'Arches 300g", "Tirage limité à 50 exemplaires", "Numéroté et signé par l'artiste", "Dimensions : 50 × 70 cm", "Livré avec certificat d'authenticité"],
    sellerId: "atelier-lumiere", rating: 4.8, reviewCount: 42, stock: 12,
    tags: ["affiche", "sérigraphie", "tirage limité"], isNew: true, isBestseller: true,
    materials: "Papier d'Arches 300g, encres sérigraphiques",
    colors: ["#3a5a40", "#588157", "#a3b18a"],
    sizes: ["30×40 cm", "50×70 cm", "70×100 cm"],
  },
  {
    id: "gravure-botanique", slug: "gravure-botanique-encadree", name: "Gravure botanique encadrée", categoryId: "art", price: 49, oldPrice: 65,
    image: "/images/p-art-2.jpg",
    description: "Gravure botanique sur papier vélin, encadrée dans un cadre en bois naturel. Un classique intemporel qui apporte une touche poétique à tout intérieur.",
    details: ["Gravure sur papier vélin 250g", "Cadre en bois naturel (hêtre)", "Vitre anti-reflet", "Dimensions : 30 × 40 cm (avec cadre)", "Prêt à accrocher"],
    sellerId: "atelier-lumiere", rating: 4.7, reviewCount: 28, stock: 8,
    tags: ["gravure", "botanique", "encadré"], isBestseller: true,
    materials: "Papier vélin 250g, bois de hêtre, vitre anti-reflet",
    colors: ["#7c6f5b", "#a3b18a", "#dad7cd"],
    sizes: ["20×30 cm", "30×40 cm"],
  },
  {
    id: "tableau-terre", slug: "tableau-abstrait-terre", name: "Tableau abstrait « Terre »", categoryId: "art", price: 189,
    image: "/images/p-art-3.jpg",
    description: "Peinture abstraite aux tons terracotta et ocre, réalisée à l'acrylique sur toile de lin tendue sur châssis. Une pièce forte pour habiller un mur avec caractère.",
    details: ["Acrylique sur toile de lin", "Châssis en sapin traité", "Dimensions : 80 × 60 cm", "Œuvre originale unique", "Livrée avec certificat d'authenticité"],
    sellerId: "atelier-lumiere", rating: 4.9, reviewCount: 15, stock: 2,
    tags: ["peinture", "abstrait", "toile"], isNew: true,
    materials: "Acrylique, toile de lin, châssis sapin",
    colors: ["#b8552f", "#d4a373", "#e9c46a"],
    sizes: ["60×80 cm"],
  },

  // ── Décoration ──
  {
    id: "vase-dune", slug: "vase-ceramique-dune", name: "Vase céramique « Dune »", categoryId: "deco", price: 68,
    image: "/images/p-deco-1.jpg",
    description: "Vase en céramique tourné à la main, émaillé d'un glacis sableux aux reflets dorés. Ses lignes organiques évoquent les dunes au crépuscule.",
    details: ["Céramique tournée à la main", "Émaillage aux oxydes naturels", "Cuisson à 1260°C", "Dimensions : H25 × Ø14 cm", "Chaque pièce est unique"],
    sellerId: "maison-ceramique", rating: 4.8, reviewCount: 34, stock: 5,
    tags: ["vase", "céramique", "fait main"], isBestseller: true,
    materials: "Grès, émail aux oxydes naturels",
    colors: ["#e6d9c4", "#d4a373", "#b8552f"],
    sizes: ["Petit (H20)", "Moyen (H25)", "Grand (H32)"],
  },
  {
    id: "lampe-halo", slug: "lampe-laiton-halo", name: "Lampe laiton « Halo »", categoryId: "deco", price: 145,
    image: "/images/p-deco-2.jpg",
    description: "Lampe de table en laiton brossé avec abat-jour en lin naturel. Son halo chaleureux crée une ambiance feutrée dans n'importe quelle pièce.",
    details: ["Laiton brossé, lin naturel", "Ampoule LED incluse (2700K)", "Variateur tactile intégré", "Dimensions : H45 × Ø22 cm", "Câble en tissu, 1,8 m"],
    sellerId: "maison-ceramique", rating: 4.6, reviewCount: 19, stock: 7,
    tags: ["lampe", "laiton", "luminaire"], isNew: true,
    materials: "Laiton brossé, lin naturel, câble tissé",
    colors: ["#c9a84c", "#e6d9c4", "#7c6f5b"],
    sizes: ["Standard"],
  },
  {
    id: "coussin-brode", slug: "coussin-lin-brode", name: "Coussin brodé en lin", categoryId: "deco", price: 45,
    image: "/images/p-deco-3.jpg",
    description: "Coussin en lin lavé, brodé d'un motif géométrique subtil en fil de coton. Garni d'un insert en duvet de canard pour un confort moelleux.",
    details: ["Lin lavé 100%, broderie coton", "Insert en duvet de canard", "Fermeture zip invisible", "Dimensions : 45 × 45 cm", "Lavable en machine à 30°C"],
    sellerId: "maison-ceramique", rating: 4.7, reviewCount: 23, stock: 15,
    tags: ["coussin", "lin", "broderie"],
    materials: "Lin lavé, coton, duvet de canard",
    colors: ["#f1e8da", "#e6d9c4", "#7c6f5b"],
    sizes: ["40×40 cm", "45×45 cm", "50×50 cm"],
  },

  // ── Mode & Cuir ──
  {
    id: "sac-voyage", slug: "sac-cuir-voyage", name: "Sac cuir « Voyage »", categoryId: "mode", price: 220, oldPrice: 280,
    image: "/images/p-mode-1.jpg",
    description: "Sac en cuir pleine fleur vintage, doublé en coton. Ses patines naturelles se bonifieront avec le temps. Un compagnon de tous les jours.",
    details: ["Cuir pleine fleur tannage végétal", "Doublure en coton enduit", "2 compartiments + poche zippée", "Dimensions : 38 × 30 × 12 cm", "Bretelle ajustable amovible"],
    sellerId: "studio-marais", rating: 4.9, reviewCount: 67, stock: 4,
    tags: ["sac", "cuir", "vintage"], isBestseller: true,
    materials: "Cuir pleine fleur, coton, laiton",
    colors: ["#8b5e3c", "#5c4a32", "#3a342e"],
    sizes: ["Unique"],
  },
  {
    id: "montre-ligne", slug: "montre-minimaliste-ligne", name: "Montre minimaliste « Ligne »", categoryId: "mode", price: 95,
    image: "/images/p-mode-2.jpg",
    description: "Montre à quartz au design épuré : boîtier acier brossé, cadran blanc laqué, bracelet cuir brun. L'essentiel, sans fioritures.",
    details: ["Boîtier acier inoxydable 316L", "Cadran blanc laqué 36mm", "Bracelet cuir de veau brun", "Mouvement à quartz Miyota", "Étanche 3 ATM"],
    sellerId: "studio-marais", rating: 4.8, reviewCount: 53, stock: 20,
    tags: ["montre", "minimaliste", "acier"], isNew: true,
    materials: "Acier 316L, cuir de veau, quartz",
    colors: ["#5c4a32", "#c0c0c0", "#1c1815"],
    sizes: ["36 mm", "40 mm"],
  },
  {
    id: "foulard-soie", slug: "foulard-soie-imprime", name: "Foulard soie imprimé", categoryId: "mode", price: 58,
    image: "/images/p-mode-3.jpg",
    description: "Foulard en soie twill, imprimé d'un motif abstrait aux couleurs vibrantes. Finitions roulottées main. Portez-le au cou, dans les cheveux ou en pochette.",
    details: ["Soie twill 100%", "Impression digitale", "Roulotté main", "Dimensions : 70 × 70 cm", "Livré en pochette cadeau"],
    sellerId: "studio-marais", rating: 4.6, reviewCount: 31, stock: 18,
    tags: ["foulard", "soie", "imprimé"],
    materials: "Soie twill 100%",
    colors: ["#b8552f", "#e9c46a", "#588157"],
    sizes: ["50×50 cm", "70×70 cm", "90×90 cm"],
  },

  // ── Bijoux ──
  {
    id: "collier-argent", slug: "collier-argent-martele", name: "Collier argent martelé", categoryId: "bijoux", price: 79,
    image: "/images/p-bijoux-1.jpg",
    description: "Collier en argent 925 martelé à la main, avec pendentif organique. Un bijou brut et raffiné qui capte la lumière avec élégance.",
    details: ["Argent 925 (sterling)", "Pendentif martelé à la main", "Chaîne ajustable 42-45 cm", "Fermoir mousqueton", "Livré en écrin en lin"],
    sellerId: "or-et-argile", rating: 4.7, reviewCount: 38, stock: 9,
    tags: ["collier", "argent", "martelé"], isBestseller: true,
    materials: "Argent 925",
    colors: ["#c0c0c0", "#e6d9c4"],
    sizes: ["40 cm", "45 cm", "50 cm"],
  },
  {
    id: "boucles-dorees", slug: "boucles-oreilles-dorees", name: "Boucles d'oreilles dorées", categoryId: "bijoux", price: 54,
    image: "/images/p-bijoux-2.jpg",
    description: "Boucles d'oreilles en laiton doré à l'or fin, forme créole minimaliste. Légères et confortables, elles se portent du bureau au cocktail.",
    details: ["Laiton doré à l'or fin 3 microns", "Créole Ø 25 mm", "Fermeture à cliquet", "Hypoallergénique", "Livré en pochette organza"],
    sellerId: "or-et-argile", rating: 4.5, reviewCount: 22, stock: 14,
    tags: ["boucles", "doré", "créole"], isNew: true,
    materials: "Laiton doré or fin 3µ",
    colors: ["#c9a84c", "#e9c46a"],
    sizes: ["20 mm", "25 mm", "30 mm"],
  },
  {
    id: "bague-emeraude", slug: "bague-sertie-emeraude", name: "Bague sertie émeraude", categoryId: "bijoux", price: 128,
    image: "/images/p-bijoux-3.jpg",
    description: "Bague en or recyclé 18K, sertie d'une émeraude naturelle de Colombie. Un bijou d'exception pour les grandes occasions — ou pour le quotidien, si le cœur vous en dit.",
    details: ["Or recyclé 18K (750)", "Émeraude naturelle 0,30 ct", "Serti griffe", "Disponible du 48 au 58", "Livré en écrin en velours"],
    sellerId: "or-et-argile", rating: 4.9, reviewCount: 11, stock: 3,
    tags: ["bague", "émeraude", "or"],
    materials: "Or 18K, émeraude naturelle",
    colors: ["#c9a84c", "#588157"],
    sizes: ["48", "50", "52", "54", "56", "58"],
  },

  // ── Maison ──
  {
    id: "bougie-artisanale", slug: "bougie-parfumee-artisanale", name: "Bougie parfumée artisanale", categoryId: "maison", price: 32,
    image: "/images/p-maison-1.jpg",
    description: "Bougie en cire de soja coulée à la main dans un contenant en béton ciré. Parfum « Bois de cèdre & Vanille » — 45h de combustion.",
    details: ["Cire de soja 100% naturelle", "Mèche en coton sans plomb", "Parfum Bois de cèdre & Vanille", "45h de combustion", "Contenant en béton ciré réutilisable"],
    sellerId: "atelier-chaleureux", rating: 4.8, reviewCount: 56, stock: 30,
    tags: ["bougie", "soja", "artisanal"], isBestseller: true,
    materials: "Cire de soja, béton ciré, coton",
    colors: ["#e6d9c4", "#7c6f5b", "#3a342e"],
    sizes: ["180g", "300g"],
  },
  {
    id: "plaid-laine", slug: "plaid-laine-tricote", name: "Plaid laine tricoté", categoryId: "maison", price: 89,
    image: "/images/p-maison-2.jpg",
    description: "Plaid en laine mérinos tricoté main, aux couleurs terracotta et crème. Chaud, doux et élégant — parfait pour les soirées d'hiver.",
    details: ["Laine mérinos 100%", "Tricot main", "Dimensions : 130 × 170 cm", "Couleurs terracotta & crème", "Nettoyage à sec recommandé"],
    sellerId: "atelier-chaleureux", rating: 4.7, reviewCount: 29, stock: 6,
    tags: ["plaid", "laine", "tricot"], isNew: true,
    materials: "Laine mérinos 100%",
    colors: ["#b8552f", "#f1e8da", "#7c6f5b"],
    sizes: ["130×170 cm", "150×200 cm"],
  },
  {
    id: "service-the", slug: "service-the-ceramique", name: "Service à thé céramique", categoryId: "maison", price: 110,
    image: "/images/p-maison-3.jpg",
    description: "Service à thé en céramique mate : théière et 4 tasses avec soucoupes. Émaillage terre de sigillée, cuisson à 1280°C. Un art de vivre à la japonaise.",
    details: ["Grès haute température 1280°C", "Théière + 4 tasses avec soucoupes", "Émaillage terre de sigillée", "Passe au lave-vaisselle", "Chaque pièce est unique"],
    sellerId: "atelier-chaleureux", rating: 4.6, reviewCount: 17, stock: 4,
    tags: ["thé", "céramique", "service"],
    materials: "Grès, émail terre de sigillée",
    colors: ["#7c6f5b", "#3a342e", "#e6d9c4"],
    sizes: ["5 pièces", "7 pièces"],
  },

  // ── Vintage ──
  {
    id: "appareil-photo", slug: "appareil-photo-argentique", name: "Appareil photo argentique", categoryId: "vintage", price: 240,
    image: "/images/p-vintage-1.jpg",
    description: "Appareil photo argentique des années 70, entièrement révisé et fonctionnel. Objectif 50mm f/1.8 — parfait pour redécouvrir la pellicule.",
    details: ["Années 70, entièrement révisé", "Objectif 50mm f/1.8 inclus", "Obturateur testé à toutes les vitesses", "Posemètre fonctionnel", "Livré avec courroie en cuir"],
    sellerId: "memoires-vintage", rating: 4.8, reviewCount: 12, stock: 1,
    tags: ["photo", "argentique", "vintage"], isBestseller: true,
    materials: "Métal chromé, cuir, verre optique",
    colors: ["#3a342e", "#7c6f5b", "#c0c0c0"],
    sizes: ["Unique"],
  },
  {
    id: "valise-vintage", slug: "valise-cuir-vintage", name: "Valise cuir vintage", categoryId: "vintage", price: 175,
    image: "/images/p-vintage-2.jpg",
    description: "Valise en cuir patiné des années 60, doublée en soie à motifs. Fermetures laiton d'origine, coins renforcés. Un objet de décor autant qu'un bagage.",
    details: ["Cuir pleine fleur patiné", "Doublure en soie à motifs", "Fermetures laiton d'origine", "Coins renforcés", "Dimensions : 55 × 35 × 20 cm"],
    sellerId: "memoires-vintage", rating: 4.5, reviewCount: 8, stock: 1,
    tags: ["valise", "cuir", "années 60"], isNew: true,
    materials: "Cuir pleine fleur, soie, laiton",
    colors: ["#8b5e3c", "#5c4a32", "#c9a84c"],
    sizes: ["Unique"],
  },
  {
    id: "machine-ecrire", slug: "machine-a-ecrire-vintage", name: "Machine à écrire vintage", categoryId: "vintage", price: 195,
    image: "/images/p-vintage-3.jpg",
    description: "Machine à écrire des années 50, entièrement nettoyée et fonctionnelle. Le charme désuet du ruban encreur, le cliquetis des touches — l'écriture retrouve son âme.",
    details: ["Années 50, entièrement révisée", "Toutes les touches fonctionnelles", "Ruban encreur neuf installé", "Carrosserie chromée impeccable", "Livrée avec housse de protection"],
    sellerId: "memoires-vintage", rating: 4.7, reviewCount: 6, stock: 1,
    tags: ["machine", "écrire", "vintage"],
    materials: "Acier, chrome, bakélite",
    colors: ["#3a342e", "#7c6f5b", "#c0c0c0"],
    sizes: ["Unique"],
  },
];

// ── Helpers ──
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getSellerById = (id: string) => sellers.find((s) => s.id === id);
export const getCategoryById = (id: string) => categories.find((c) => c.id === id);
export const getCategoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const getProductsByCategory = (categoryId: string) => products.filter((p) => p.categoryId === categoryId);
export const getProductsBySeller = (sellerId: string) => products.filter((p) => p.sellerId === sellerId);
export const getBestsellers = () => products.filter((p) => p.isBestseller);
export const getNewArrivals = () => products.filter((p) => p.isNew);

// ── Option D: Recommendations ──
export function getRecommendations(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return getBestsellers().slice(0, limit);

  const scored = products
    .filter((p) => p.id !== productId)
    .map((p) => {
      let score = 0;
      if (p.categoryId === product.categoryId) score += 3;
      if (p.sellerId === product.sellerId) score += 2;
      const sharedTags = p.tags.filter((t) => product.tags.includes(t)).length;
      score += sharedTags * 1.5;
      const sharedColors = p.colors.filter((c) => product.colors.includes(c)).length;
      score += sharedColors * 0.8;
      score += p.rating * 0.3;
      if (p.price <= product.price * 1.5 && p.price >= product.price * 0.5) score += 1;
      return { product: p, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.product);
}

// ── All unique colors for filter ──
export const allColors = Array.from(new Set(products.flatMap((p) => p.colors)));
export const allMaterials = Array.from(
  new Set(products.map((p) => p.materials.split(",")[0].trim()))
);
export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes || [])));
