"use client";

import { useRef } from "react";
import { currencyOrder, type CurrencyCode } from "@/lib/pricing";

type CurrencyToggleProps = {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
};

export default function CurrencyToggle({ value, onChange }: CurrencyToggleProps) {
  const groupRef = useRef<HTMLDivElement>(null);

  const focusCurrency = (currency: CurrencyCode) => {
    const button = groupRef.current?.querySelector<HTMLButtonElement>(
      `[data-currency="${currency}"]`,
    );
    button?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = currencyOrder.indexOf(value);
    if (index < 0) return;

    let nextIndex = index;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % currencyOrder.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + currencyOrder.length) % currencyOrder.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = currencyOrder.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const next = currencyOrder[nextIndex];
    if (!next || next === value) return;
    onChange(next);
    focusCurrency(next);
  };

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label="Currency"
      onKeyDown={onKeyDown}
      className="inline-flex rounded-xl border border-white/10 bg-carbon-50 p-1"
    >
      {currencyOrder.map((currency) => {
        const selected = currency === value;
        return (
          <button
            key={currency}
            type="button"
            role="radio"
            data-currency={currency}
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(currency)}
            className={`inline-flex h-[44px] min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue ${
              selected
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {currency}
          </button>
        );
      })}
    </div>
  );
}
