"use client";

import NumberFlow from "@number-flow/react";
import { salonNumberFlowSpinTiming, salonNumberFlowTiming } from "@/lib/salon-easing";

type Props = {
  cents?: number;
  value?: number;
  currency?: string;
  prefix?: string;
  suffix?: string;
  className?: string;
};

function currencyPrefix(currency = "mop") {
  const code = currency.toLowerCase();
  if (code === "mop") return "MOP ";
  if (code === "hkd") return "HK$ ";
  return `${code.toUpperCase()} `;
}

/** Rolling salon price. Whole MOP amounts stay integers, matching formatMoney. */
export function MotionPrice({ cents, value, currency = "mop", prefix, suffix, className }: Props) {
  const amount = value ?? (typeof cents === "number" ? cents / 100 : 0);
  const integer = Number.isInteger(amount);
  return (
    <NumberFlow
      className={className}
      value={amount}
      prefix={prefix ?? (cents != null ? currencyPrefix(currency) : undefined)}
      suffix={suffix}
      locales="en-US"
      format={{
        minimumFractionDigits: integer ? 0 : 2,
        maximumFractionDigits: integer ? 0 : 2,
      }}
      transformTiming={salonNumberFlowTiming}
      spinTiming={salonNumberFlowSpinTiming}
      opacityTiming={{ duration: 280, easing: "ease-out" }}
    />
  );
}

/** Parse a price-list cell such as `$180` or a range `$430–$490`. Ranges stay plain text. */
export function PriceListAmount({ label, className }: { label: string; className?: string }) {
  const simple = label.match(/^\$(\d+)$/);
  if (!simple) {
    return <span className={className}>{label}</span>;
  }
  return <MotionPrice className={className} value={Number(simple[1])} prefix="$" />;
}
