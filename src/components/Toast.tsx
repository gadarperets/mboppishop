import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Toast() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80]"
        >
          <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-ink text-cream shadow-xl">
            <ShoppingBag size={16} className="text-clay-light" />
            <span className="text-sm font-medium">{toast}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
