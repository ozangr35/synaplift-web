"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import CurrencyToggle from "@/components/CurrencyToggle";
import {
  BillingInterval,
  CurrencyCode,
  formatAmount,
  freePriceLabel,
  PlanFeature,
  planFeatures,
  pricingCurrencyNote,
  pricingPlans,
  pricingSubscribeNote,
  pricingTrustNotes,
  proPrices,
  readStoredCurrency,
  saveBadge,
  storeCurrency,
} from "@/lib/pricing";
import { motionInView } from "@/lib/motion";

type PricingProps = {
  /** When true, omit outer section padding (embedded on home). */
  embedded?: boolean;
};

export default function Pricing({ embedded = false }: PricingProps) {
  const [interval, setInterval] = useState<BillingInterval>("yearly");
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const pro = pricingPlans.pro;
  const prices = proPrices[currency];
  const price = interval === "yearly" ? prices.yearly : prices.monthly;
  const priceLabel = formatAmount(price.amount, currency);
  const monthlyLabel = formatAmount(prices.monthly.amount, currency);
  const yearlyLabel = formatAmount(prices.yearly.amount, currency);
  const badge = saveBadge(prices.monthly.amount, prices.yearly.amount);

  useEffect(() => {
    const stored = readStoredCurrency();
    if (stored) setCurrency(stored);
  }, []);

  const chooseCurrency = (next: CurrencyCode) => {
    setCurrency(next);
    storeCurrency(next);
  };

  const Heading = embedded ? "h2" : "h1";

  return (
    <section
      id="pricing"
      className={
        embedded
          ? "relative scroll-mt-24 border-t border-white/8 py-20 sm:py-28"
          : "relative scroll-mt-24 pt-28 pb-20 sm:pt-32 sm:pb-28"
      }
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div {...motionInView.header} className="mb-10 text-center sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon-blue">
            Pricing
          </p>
          <Heading className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Train free.{" "}
            <span className="text-gradient-neon">Go Pro for AI.</span>
          </Heading>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Workout logging, templates and history are free, with 1 lifetime AI
            Coach message. SynapLift Pro is {monthlyLabel} per month or{" "}
            {yearlyLabel} per year, and unlocks full AI Coach access and Scan
            AI (fair-use limits apply).
          </p>
        </motion.div>

        <motion.div
          {...motionInView.card(0.05)}
          className="mx-auto mb-10 flex w-full max-w-md flex-col items-center gap-3"
        >
          <CurrencyToggle value={currency} onChange={chooseCurrency} />
          <div
            role="tablist"
            aria-label="Billing interval"
            className="grid w-full grid-cols-2 rounded-xl border border-white/10 bg-carbon-50 p-1 sm:inline-flex sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={interval === "monthly"}
              onClick={() => setInterval("monthly")}
              className={`rounded-lg px-3 py-2.5 text-sm font-bold transition sm:px-5 ${
                interval === "monthly"
                  ? "bg-white/10 text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={interval === "yearly"}
              onClick={() => setInterval("yearly")}
              className={`rounded-lg px-3 py-2.5 text-sm font-bold transition sm:px-5 ${
                interval === "yearly"
                  ? "bg-gradient-to-r from-neon-blue/20 to-neon-green/20 text-white ring-1 ring-neon-green/30"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <span className="block sm:inline">Yearly</span>
              <span className="mt-0.5 block text-[10px] font-black uppercase tracking-wide text-neon-green sm:mt-0 sm:ml-1.5 sm:inline">
                {badge}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plan cards | Free + Pro (two-tier + highlighted Pro) */}
        <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.article
            {...motionInView.card(0.08)}
            className="flex flex-col rounded-3xl border border-white/8 bg-carbon-50 p-6 sm:p-8"
          >
            <p className="text-sm font-bold text-gray-400">
              {pricingPlans.free.name}
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-black text-white">
                {freePriceLabel(currency)}
              </span>
              <span className="text-sm text-gray-500">
                / {pricingPlans.free.periodLabel}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-400">
              {pricingPlans.free.tagline}
            </p>
            <PlanFeatureList plan="free" />
            <Link
              href="/download"
              className="mt-8 block rounded-xl border border-white/10 bg-carbon py-3.5 text-center text-sm font-bold text-white transition hover:border-neon-blue/40"
            >
              {pricingPlans.free.cta}
            </Link>
          </motion.article>

          <motion.article
            {...motionInView.card(0.12)}
            className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-neon-green/40 bg-gradient-to-b from-neon-green/8 to-carbon-50 p-6 shadow-neon-green sm:p-8"
          >
            {interval === "yearly" ? (
              <div className="mb-3 flex flex-wrap items-center gap-2 lg:absolute lg:top-4 lg:right-4 lg:mb-0">
                <span className="inline-flex items-center rounded-full bg-neon-green/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-neon-green ring-1 ring-neon-green/30">
                  {badge}
                </span>
              </div>
            ) : null}
            <p className="text-sm font-bold text-neon-green">{pro.name}</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-4xl font-black text-white">
                {priceLabel}
              </span>
              <span className="text-sm text-gray-400">/{price.period}</span>
            </div>
            <p className="mt-2 text-sm text-gray-400">{pro.tagline}</p>
            <PlanFeatureList plan="pro" />
            <div className="mt-8">
              <span
                aria-disabled="true"
                className="block cursor-default rounded-xl bg-gradient-to-r from-neon-blue to-neon-green py-3.5 text-center text-sm font-bold text-carbon opacity-80"
              >
                Coming soon
              </span>
              <p className="mt-3 text-center text-xs text-gray-400">
                {pricingSubscribeNote}
              </p>
            </div>
          </motion.article>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-gray-400">
          {pricingCurrencyNote(currency)}
        </p>

        {/* Feature comparison table */}
        <motion.div
          {...motionInView.panel}
          className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-2xl border border-white/8 bg-carbon-50"
        >
          <div className="grid grid-cols-[1fr_auto_auto] gap-0 border-b border-white/8 bg-white/[0.03] px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-500 sm:px-6">
            <span>Feature</span>
            <span className="w-16 text-center sm:w-20">Free</span>
            <span className="w-16 text-center text-neon-green sm:w-20">Pro</span>
          </div>
          {[
            ["Workout logging & templates", true, true],
            ["Rest timers & 1RM charts", true, true],
            ["AI Coach messages", "1 lifetime", "Fair use"],
            ["Scan AI physique analysis", false, true],
            ["Coach uses your lift history", true, true],
          ].map(([label, freeVal, proVal]) => (
            <div
              key={String(label)}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-0 border-b border-white/6 px-4 py-3.5 last:border-0 sm:px-6"
            >
              <span className="text-sm text-gray-300">{label}</span>
              <span className="flex w-16 justify-center sm:w-20">
                {freeVal === true ? (
                  <Check className="h-4 w-4 text-neon-blue" aria-label="Included" />
                ) : freeVal === false ? (
                  <X className="h-4 w-4 text-gray-600" aria-label="Not included" />
                ) : (
                  <span className="text-xs font-semibold text-gray-400">
                    {freeVal}
                  </span>
                )}
              </span>
              <span className="flex w-16 justify-center sm:w-20">
                {proVal === true ? (
                  <Check className="h-4 w-4 text-neon-green" aria-label="Included" />
                ) : (
                  <span className="text-xs font-semibold text-neon-green">
                    {proVal}
                  </span>
                )}
              </span>
            </div>
          ))}
        </motion.div>

        <ul className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 text-center text-xs text-gray-500 sm:text-sm">
          {pricingTrustNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PlanFeatureList({ plan }: { plan: "free" | "pro" }) {
  const checkColor = plan === "pro" ? "text-neon-green" : "text-neon-blue";
  return (
    <ul className="mt-6 flex-1 space-y-3">
      {planFeatures.map((feature: PlanFeature) => {
        const included = feature[plan];
        const label = (plan === "pro" && feature.proLabel) || feature.label;
        const note = plan === "free" ? feature.freeNote : undefined;
        return (
          <li
            key={feature.label}
            className={`flex items-start gap-2.5 text-sm ${
              included
                ? plan === "pro"
                  ? "text-gray-200"
                  : "text-gray-300"
                : "text-gray-500"
            }`}
          >
            {included ? (
              <Check
                className={`mt-0.5 h-4 w-4 shrink-0 ${checkColor}`}
                aria-hidden
              />
            ) : (
              <X className="mt-0.5 h-4 w-4 shrink-0 text-gray-600" aria-hidden />
            )}
            <span>
              <span className="sr-only">
                {included ? "Included: " : "Not included: "}
              </span>
              {label}
              {note ? (
                <span className="mt-0.5 block text-xs text-gray-500">{note}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
