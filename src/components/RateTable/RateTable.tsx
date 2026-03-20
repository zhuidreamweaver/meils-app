import React from "react";
import "./RateTable.css";

export type RateTier = {
  min: number;
  max: number | null;
  /**
   * Rate value.
   * - If `rateUnit` is "%": 0.35 means 0.35% (not 35%).
   */
  rate: number;
};

export type RateTableProps = {
  tiers: RateTier[];
  amountUnit?: string;
  rateUnit?: "%" | "bps" | string;
  caption?: string;
  className?: string;
  formatAmount?: (value: number) => string;
  formatRate?: (value: number, unit: string) => string;
};

function defaultFormatAmount(value: number) {
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value);
}

function defaultFormatRate(value: number, unit: string) {
  if (unit === "%") {
    return `${value.toFixed(2)}%`;
  }
  if (unit === "bps") {
    return `${value.toFixed(0)}bps`;
  }
  return `${value}${unit}`;
}

function formatRange(
  tier: RateTier,
  amountUnit: string,
  formatAmount: (value: number) => string
) {
  const min = `${formatAmount(tier.min)}${amountUnit}`;
  if (tier.max == null) return `≥ ${min}`;
  const max = `${formatAmount(tier.max)}${amountUnit}`;
  return `[${min}, ${max})`;
}

export function RateTable({
  tiers,
  amountUnit = "",
  rateUnit = "%",
  caption = "费率表",
  className,
  formatAmount = defaultFormatAmount,
  formatRate = defaultFormatRate
}: RateTableProps) {
  const normalized = React.useMemo(() => {
    return [...tiers].sort((a, b) => a.min - b.min);
  }, [tiers]);

  return (
    <div className={["RateTable", className].filter(Boolean).join(" ")}>
      <table aria-label={caption}>
        <caption className="RateTable__caption">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">区间</th>
            <th scope="col">费率</th>
          </tr>
        </thead>
        <tbody>
          {normalized.length === 0 ? (
            <tr>
              <td colSpan={2} className="RateTable__empty">
                暂无数据
              </td>
            </tr>
          ) : (
            normalized.map((tier, idx) => (
              <tr key={`${tier.min}-${tier.max ?? "inf"}-${idx}`}>
                <td>{formatRange(tier, amountUnit, formatAmount)}</td>
                <td className="RateTable__rate">{formatRate(tier.rate, rateUnit)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

