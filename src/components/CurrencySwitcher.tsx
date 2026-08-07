import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";
import { countries, getCurrencyByCountry } from "../lib/currencies";

export default function CurrencySwitcher() {
  const { currency, countryCode, setCountryManually } = useCurrency();
  const [open, setOpen] = useState(false);

  const currentCountry = countries.find((c) => c.code === countryCode);

  // Group countries by currency for quick switching
  const popularCurrencies = ["EUR", "USD", "GBP", "CAD", "CHF", "MAD", "XOF"];
  const quickCountries = popularCurrencies
    .map((cur) => countries.find((c) => c.currency === cur))
    .filter(Boolean) as typeof countries;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm text-ink-soft hover:bg-sand hover:text-ink transition-colors"
        aria-label="Changer la devise"
      >
        <span className="text-base leading-none">{currentCountry?.flag || "🌍"}</span>
        <span className="font-semibold text-xs hidden sm:inline">{currency.code}</span>
        <span className="font-medium text-xs hidden md:inline">{currency.symbol}</span>
        <ChevronDown size={12} className="hidden sm:block" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-[55]" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-64 bg-cream rounded-2xl shadow-premium-lg border border-sand-dark overflow-hidden z-[56]"
            >
              <div className="p-3 border-b border-sand-dark">
                <p className="text-xs font-semibold text-stone uppercase tracking-wider flex items-center gap-1.5">
                  <Globe size={13} /> Devise & région
                </p>
              </div>

              {/* Quick currency switch */}
              <div className="p-3 border-b border-sand-dark">
                <p className="text-[10px] font-semibold text-stone uppercase tracking-wider mb-2">Devises fréquentes</p>
                <div className="flex flex-wrap gap-1">
                  {quickCountries.map((c) => {
                    const cur = getCurrencyByCountry(c.code);
                    const isActive = c.code === countryCode;
                    return (
                      <button
                        key={c.code}
                        onClick={() => { setCountryManually(c.code); setOpen(false); }}
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                          isActive
                            ? "bg-clay text-white"
                            : "bg-sand text-ink-soft hover:bg-sand-dark"
                        }`}
                      >
                        <span className="text-sm">{c.flag}</span>
                        {cur.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Full country list */}
              <div className="max-h-52 overflow-y-auto p-1">
                {countries.map((c) => {
                  const cur = getCurrencyByCountry(c.code);
                  const isActive = c.code === countryCode;
                  return (
                    <button
                      key={c.code}
                      onClick={() => { setCountryManually(c.code); setOpen(false); }}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                        isActive
                          ? "bg-clay/10 text-ink font-medium"
                          : "text-ink-soft hover:bg-sand"
                      }`}
                    >
                      <span className="text-base">{c.flag}</span>
                      <span className="flex-1">{c.name}</span>
                      <span className={`text-xs ${isActive ? "text-clay font-semibold" : "text-stone"}`}>
                        {cur.symbol}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="px-3 py-2 border-t border-sand-dark text-[10px] text-stone text-center">
                Taux de change indicatifs · Base EUR
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
