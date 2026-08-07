import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "./ProductCard";

export default function Recommendations({ productId }: { productId: string }) {
  const { products } = useProducts();

  // Simple recommendation: same category, different product
  const current = products.find((p) => p.id === productId);
  if (!current) return null;

  const recommended = products
    .filter((p) => p.id !== productId && p.categoryId === current.categoryId)
    .slice(0, 4);

  if (recommended.length === 0) return null;

  return (
    <div className="mt-20">
      <div className="flex items-center gap-2 mb-8">
        <Sparkles size={22} className="text-clay" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Vous aimerez aussi
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {recommended.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </div>
  );
}
