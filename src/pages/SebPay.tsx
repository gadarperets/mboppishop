import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck, CreditCard, Lock, CheckCircle2, ArrowLeft, Loader2,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useCurrency } from "../context/CurrencyContext";

export default function SebPay() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const shipping = subtotal >= 60 ? 0 : 5.9;
  const total = subtotal + shipping;

  const [step, setStep] = useState<"shipping" | "payment" | "processing" | "success">("shipping");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");

  // Shipping fields
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");

  const formatCardNumber = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 2) return digits.slice(0, 2) + " / " + digits.slice(2);
    return digits;
  };

  const getCardBrand = () => {
    const first = cardNumber.replace(/\s/g, "")[0];
    if (first === "4") return { name: "Visa", color: "#1a1f71" };
    if (first === "5") return { name: "Mastercard", color: "#eb001b" };
    return { name: "Carte", color: "#3a3742" };
  };

  const brand = getCardBrand();
  const last4 = cardNumber.replace(/\s/g, "").slice(-4);

  const handlePayment = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      clearCart();
    }, 2500);
  };

  if (items.length === 0 && step !== "success") {
    navigate("/panier");
    return null;
  }

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        {/* SebPay Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-cream mb-4">
            <ShieldCheck size={18} className="text-clay-light" />
            <span className="font-serif font-bold text-lg">SebPay</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-ink">
            {step === "success" ? "Paiement confirmé" : "Paiement sécurisé"}
          </h1>
          <p className="text-stone text-sm mt-1">
            {step === "success" ? "Merci pour votre achat !" : `Total : ${formatPrice(total)}`}
          </p>
        </div>

        {/* Steps indicator */}
        {step !== "success" && step !== "processing" && (
          <div className="flex items-center justify-center gap-2 mb-8">
            {["Livraison", "Paiement"].map((label, i) => {
              const isActive = (step === "shipping" && i === 0) || (step === "payment" && i === 1);
              const isDone = (step === "payment" && i === 0);
              return (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    isDone ? "bg-sage text-white" : isActive ? "bg-clay text-white" : "bg-sand-dark text-stone"
                  }`}>
                    {isDone ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${isActive ? "text-ink" : "text-stone"}`}>{label}</span>
                  {i === 0 && <div className="w-8 h-px bg-sand-dark" />}
                </div>
              );
            })}
          </div>
        )}

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl bg-cream border border-sand-dark shadow-premium-lg overflow-hidden"
        >
          {/* ── Shipping step ── */}
          {step === "shipping" && (
            <div className="p-6 space-y-4">
              <h2 className="font-serif text-lg font-bold text-ink">Adresse de livraison</h2>
              <div className="space-y-3">
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Nom complet" required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Adresse" required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="Code postal" required
                    className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                  <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ville" required
                    className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                </div>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" type="email" required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
              </div>
              <button
                onClick={() => setStep("payment")}
                disabled={!fullName || !address || !postalCode || !city || !email}
                className="w-full py-3.5 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors disabled:opacity-50"
              >
                Continuer vers le paiement
              </button>
            </div>
          )}

          {/* ── Payment step ── */}
          {step === "payment" && (
            <div className="p-6 space-y-4">
              <button
                onClick={() => setStep("shipping")}
                className="flex items-center gap-1 text-sm text-stone hover:text-ink mb-2"
              >
                <ArrowLeft size={16} /> Modifier l'adresse
              </button>

              {/* Card preview */}
              <div className="relative rounded-2xl p-5 text-cream overflow-hidden" style={{ background: `linear-gradient(135deg, ${brand.color}, ${brand.color}dd)` }}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
                <p className="font-serif text-xl font-bold mb-6">SebPay</p>
                <p className="font-mono text-lg tracking-widest mb-4">
                  {cardNumber || "•••• •••• •••• ••••"}
                </p>
                <div className="flex justify-between">
                  <div>
                    <p className="text-[10px] uppercase opacity-70">Titulaire</p>
                    <p className="text-sm font-medium">{cardName || "VOTRE NOM"}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase opacity-70">Expire</p>
                    <p className="text-sm font-medium">{expiry || "MM/AA"}</p>
                  </div>
                </div>
              </div>

              <h2 className="font-serif text-lg font-bold text-ink flex items-center gap-2">
                <CreditCard size={18} className="text-clay" /> Informations de paiement
              </h2>

              <div className="space-y-3">
                <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Nom sur la carte" required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm outline-none focus:border-clay" />
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm font-mono outline-none focus:border-clay"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM / AA"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm font-mono outline-none focus:border-clay"
                  />
                  <input
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 3))}
                    placeholder="CVC"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-sand/50 border border-sand-dark text-sm font-mono outline-none focus:border-clay"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-sand/50 flex items-center gap-2 text-xs text-stone">
                <Lock size={14} className="shrink-0" />
                <span>Vos données sont chiffrées de bout en bout. SebPay ne conserve jamais vos numéros de carte.</span>
              </div>

              {/* Order summary */}
              <div className="pt-4 border-t border-sand-dark space-y-2">
                <div className="flex justify-between text-sm text-stone">
                  <span>Sous-total ({items.length} article{items.length > 1 ? "s" : ""})</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-stone">
                  <span>Livraison</span>
                  <span>{shipping === 0 ? "Offerte" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-serif font-bold text-ink pt-2 border-t border-sand-dark">
                  <span>Total</span>
                  <span className="text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={cardNumber.replace(/\s/g, "").length < 16 || !expiry || !cvc || !cardName}
                className="w-full py-3.5 rounded-xl bg-ink text-cream font-semibold hover:bg-ink-soft transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                Payer {formatPrice(total)} avec SebPay
              </button>
            </div>
          )}

          {/* ── Processing ── */}
          {step === "processing" && (
            <div className="p-12 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border-4 border-sand-dark border-t-clay mx-auto mb-6"
              />
              <p className="font-serif text-xl font-bold text-ink">Traitement en cours...</p>
              <p className="text-stone text-sm mt-2">SebPay vérifie votre paiement. Ne fermez pas cette page.</p>
            </div>
          )}

          {/* ── Success ── */}
          {step === "success" && (
            <div className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={40} className="text-sage-dark" />
              </motion.div>
              <p className="font-serif text-2xl font-bold text-ink">Paiement confirmé !</p>
              <p className="text-stone text-sm mt-2 max-w-xs mx-auto">
                Votre commande a été enregistrée. Vous recevrez un email de confirmation avec le suivi de livraison.
              </p>
              <div className="mt-6 p-4 rounded-xl bg-sand/50 text-sm">
                <p className="text-stone">Commande <span className="font-semibold text-ink">ORD-2024-{String(Math.floor(Math.random() * 900 + 100))}</span></p>
                <p className="text-stone">Paiement SebPay · {brand.name} ••{last4 || "4242"}</p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => navigate("/boutique")}
                  className="px-6 py-3 rounded-xl bg-clay text-white font-semibold hover:bg-clay-dark transition-colors"
                >
                  Continuer mes achats
                </button>
                <button
                  onClick={() => navigate("/compte")}
                  className="px-6 py-3 rounded-xl border border-ink/15 text-ink font-semibold hover:bg-ink hover:text-cream transition-colors"
                >
                  Voir mes commandes
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Trust badges */}
        {step !== "success" && (
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-stone">
            <span className="flex items-center gap-1"><Lock size={13} /> Chiffré SSL</span>
            <span className="flex items-center gap-1"><ShieldCheck size={13} /> PCI DSS</span>
            <span>3D Secure</span>
          </div>
        )}
      </div>
    </div>
  );
}
