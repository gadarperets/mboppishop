import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useAuth } from "./AuthContext";
import { getCurrencyByCountry, getCurrencyByCode, type CurrencyInfo } from "../lib/currencies";

interface CurrencyContextValue {
  currency: CurrencyInfo;
  formatPrice: (priceEUR: number) => string;
  convertPrice: (priceEUR: number) => number;
  countryCode: string;
  setCountryManually: (countryCode: string) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  // Manual override for non-authenticated users (stored in localStorage)
  const [manualCountry, setManualCountry] = useState<string>(() =>
    loadFromStorage<string>("mboppishop-country", "FR")
  );

  // The effective country: user's profile country takes priority, then manual, then FR
  const countryCode = user?.country || manualCountry || "FR";
  const currency = getCurrencyByCountry(countryCode);

  useEffect(() => {
    localStorage.setItem("mboppishop-country", JSON.stringify(manualCountry));
  }, [manualCountry]);

  const convertPrice = useCallback(
    (priceEUR: number): number => {
      const converted = priceEUR * currency.rateFromEUR;
      // Round nicely based on currency
      if (currency.code === "XOF" || currency.code === "XAF" || currency.code === "DZD") {
        return Math.round(converted / 5) * 5; // round to nearest 5
      }
      if (currency.code === "MAD" || currency.code === "TND") {
        return Math.round(converted * 100) / 100;
      }
      return Math.round(converted * 100) / 100;
    },
    [currency]
  );

  const formatPrice = useCallback(
    (priceEUR: number): string => {
      const converted = convertPrice(priceEUR);
      const noDecimals =
        currency.code === "XOF" ||
        currency.code === "XAF" ||
        currency.code === "DZD" ||
        converted % 1 === 0;
      return new Intl.NumberFormat(currency.locale, {
        style: "currency",
        currency: currency.code,
        minimumFractionDigits: noDecimals ? 0 : 2,
        maximumFractionDigits: noDecimals ? 0 : 2,
      }).format(converted);
    },
    [convertPrice, currency]
  );

  const setCountryManually = useCallback((code: string) => {
    setManualCountry(code);
  }, []);

  return (
    <CurrencyContext.Provider
      value={{ currency, formatPrice, convertPrice, countryCode, setCountryManually }}
    >
      {children}
    </CurrencyContext.Provider>
  );

  // Reference to suppress unused warning — getCurrencyByCode used externally
  void getCurrencyByCode;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
