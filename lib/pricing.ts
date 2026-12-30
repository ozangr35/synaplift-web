/**
 * SynapLift Pro plan copy and prices.
 * Product ids match the app entitlement `pro`.
 * EUR is the default. USD matches Apple's US storefront.
 */
export const storeProductIds = {
  monthly: "myon_pro_monthly",
  annual: "myon_pro_annual",
  entitlement: "pro",
} as const;

export type BillingInterval = "monthly" | "yearly";

export type CurrencyCode = "EUR" | "USD";

export const currencyOrder = ["EUR", "USD"] as const satisfies readonly CurrencyCode[];

export const currencyStorageKey = "synaplift-currency";

export const pricingPlans = {
  free: {
    id: "free",
    name: "Free",
    tagline: "Everything you need to log and progress",
    periodLabel: "Free forever",
    cta: "Coming soon",
    highlighted: false,
  },
  pro: {
    id: "pro",
    name: "SynapLift Pro",
    tagline: "AI Coach and Scan AI · fair-use limits apply",
    cta: "Get SynapLift Pro",
    highlighted: true,
  },
} as const;

type IntervalPrice = {
  amount: number;
  period: "month" | "year";
};

export const proPrices: Record<
  CurrencyCode,
  { monthly: IntervalPrice; yearly: IntervalPrice }
> = {
  EUR: {
    monthly: { amount: 8.99, period: "month" },
    yearly: { amount: 96.99, period: "year" },
  },
  USD: {
    monthly: { amount: 7.99, period: "month" },
    yearly: { amount: 85.99, period: "year" },
  },
};

export type PlanFeature = {
  label: string;
  free: boolean;
  pro: boolean;
  /** Short note shown under the label on the Free card. */
  freeNote?: string;
  /** Replaces the label on the Pro card. */
  proLabel?: string;
};

/** One list for both plan cards, so each card shows every row with ✓ or ✗. */
export const planFeatures: readonly PlanFeature[] = [
  { label: "Unlimited workout logging", free: true, pro: true },
  { label: "Custom templates & rest timers", free: true, pro: true },
  { label: "PR detection & volume totals", free: true, pro: true },
  { label: "1RM and body weight charts", free: true, pro: true },
  { label: "Coach reads your lift history", free: true, pro: true },
  {
    label: "Full AI Coach access",
    free: false,
    pro: true,
    freeNote: "1 lifetime message included",
    proLabel: "Full AI Coach access (fair use)",
  },
  { label: "Scan AI physique analysis", free: false, pro: true },
];

export const pricingTrustNotes = [
  "Cancel anytime in App Store subscription settings",
  "Restore Purchases available in the app",
  "Deleting your account does not cancel billing",
] as const;

/** Kept on every currency. The App Store bills in the shopper's local currency. */
export const appStoreLocalCurrencyLine =
  "The App Store shows the price in your local currency.";

export const pricingSubscribeNote =
  "Subscribe in the app once it's on the App Store.";

export function isCurrencyCode(value: string | null): value is CurrencyCode {
  return value === "EUR" || value === "USD";
}

export function currencySymbol(currency: CurrencyCode): string {
  switch (currency) {
    case "EUR":
      return "€";
    case "USD":
      return "$";
    default: {
      const exhaustive: never = currency;
      return exhaustive;
    }
  }
}

export function formatAmount(amount: number, currency: CurrencyCode): string {
  return `${currencySymbol(currency)}${amount.toFixed(2)}`;
}

export function freePriceLabel(currency: CurrencyCode): string {
  return `${currencySymbol(currency)}0`;
}

/** Whole-percent savings of the yearly price versus twelve monthly payments. */
export function yearlySavingsPercent(monthly: number, yearly: number): number {
  const fullYearCents = Math.round(monthly * 100) * 12;
  const yearlyCents = Math.round(yearly * 100);
  if (fullYearCents <= 0) return 0;
  return Math.round(((fullYearCents - yearlyCents) / fullYearCents) * 100);
}

export function saveBadge(monthly: number, yearly: number): string {
  return `Save ${yearlySavingsPercent(monthly, yearly)}%`;
}

export function pricingCurrencyNote(currency: CurrencyCode): string {
  return `Prices in ${currency}. ${appStoreLocalCurrencyLine}`;
}

export function readStoredCurrency(): CurrencyCode | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(currencyStorageKey);
    return isCurrencyCode(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function storeCurrency(currency: CurrencyCode): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(currencyStorageKey, currency);
  } catch {
    // Storage can be blocked. The in-page choice still applies.
  }
}
