export interface CurrencyInfo {
  code: string;
  symbol: string;
  locale: string;
  rateFromEUR: number;
  label: string;
}

export interface CountryInfo {
  code: string;
  name: string;
  flag: string;
  currency: string;
}

// ── Currency definitions (rates relative to EUR) ──
export const currencies: Record<string, CurrencyInfo> = {
  EUR: { code: "EUR", symbol: "€", locale: "fr-FR", rateFromEUR: 1, label: "Euro" },
  USD: { code: "USD", symbol: "$", locale: "en-US", rateFromEUR: 1.08, label: "Dollar américain" },
  GBP: { code: "GBP", symbol: "£", locale: "en-GB", rateFromEUR: 0.85, label: "Livre sterling" },
  CHF: { code: "CHF", symbol: "CHF", locale: "fr-CH", rateFromEUR: 0.96, label: "Franc suisse" },
  CAD: { code: "CAD", symbol: "$", locale: "fr-CA", rateFromEUR: 1.47, label: "Dollar canadien" },
  MAD: { code: "MAD", symbol: "DH", locale: "fr-MA", rateFromEUR: 10.8, label: "Dirham marocain" },
  TND: { code: "TND", symbol: "DT", locale: "fr-TN", rateFromEUR: 3.3, label: "Dinar tunisien" },
  DZD: { code: "DZD", symbol: "DA", locale: "fr-DZ", rateFromEUR: 146, label: "Dinar algérien" },
  XOF: { code: "XOF", symbol: "FCFA", locale: "fr-SN", rateFromEUR: 655.96, label: "Franc CFA (Ouest)" },
  XAF: { code: "XAF", symbol: "FCFA", locale: "fr-CM", rateFromEUR: 655.96, label: "Franc CFA (Centre)" },
};

// ── Country list ──
export const countries: CountryInfo[] = [
  { code: "FR", name: "France", flag: "🇫🇷", currency: "EUR" },
  { code: "BE", name: "Belgique", flag: "🇧🇪", currency: "EUR" },
  { code: "LU", name: "Luxembourg", flag: "🇱🇺", currency: "EUR" },
  { code: "CH", name: "Suisse", flag: "🇨🇭", currency: "CHF" },
  { code: "CA", name: "Canada", flag: "🇨🇦", currency: "CAD" },
  { code: "US", name: "États-Unis", flag: "🇺🇸", currency: "USD" },
  { code: "GB", name: "Royaume-Uni", flag: "🇬🇧", currency: "GBP" },
  { code: "MA", name: "Maroc", flag: "🇲🇦", currency: "MAD" },
  { code: "TN", name: "Tunisie", flag: "🇹🇳", currency: "TND" },
  { code: "DZ", name: "Algérie", flag: "🇩🇿", currency: "DZD" },
  { code: "SN", name: "Sénégal", flag: "🇸🇳", currency: "XOF" },
  { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮", currency: "XOF" },
  { code: "CM", name: "Cameroun", flag: "🇨🇲", currency: "XAF" },
  { code: "DE", name: "Allemagne", flag: "🇩🇪", currency: "EUR" },
  { code: "ES", name: "Espagne", flag: "🇪🇸", currency: "EUR" },
  { code: "IT", name: "Italie", flag: "🇮🇹", currency: "EUR" },
  { code: "PT", name: "Portugal", flag: "🇵🇹", currency: "EUR" },
  { code: "NL", name: "Pays-Bas", flag: "🇳🇱", currency: "EUR" },
];

export const getCountryByCode = (code: string): CountryInfo | undefined =>
  countries.find((c) => c.code === code);

export const getCurrencyByCountry = (countryCode: string): CurrencyInfo => {
  const country = getCountryByCode(countryCode);
  const currencyCode = country?.currency || "EUR";
  return currencies[currencyCode] || currencies.EUR;
};

export const getCurrencyByCode = (code: string): CurrencyInfo =>
  currencies[code] || currencies.EUR;
