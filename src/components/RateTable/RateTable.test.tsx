import React from "react";
import { render, screen, within } from "@testing-library/react";
import { RateTable, type RateTier } from "./RateTable";

describe("RateTable", () => {
  test("renders empty state when no tiers", () => {
    render(<RateTable tiers={[]} caption="我的费率表" />);

    expect(screen.getByRole("table", { name: "我的费率表" })).toBeInTheDocument();
    expect(screen.getByText("暂无数据")).toBeInTheDocument();
  });

  test("sorts tiers by min and formats range + rate", () => {
    const tiers: RateTier[] = [
      { min: 10_000, max: null, rate: 0.18 },
      { min: 0, max: 1000, rate: 0.35 },
      { min: 1000, max: 10_000, rate: 0.25 }
    ];

    render(<RateTable tiers={tiers} caption="费率表" amountUnit="元" rateUnit="%" />);

    const table = screen.getByRole("table", { name: "费率表" });
    const rows = within(table).getAllByRole("row");
    // rows[0] is header, so data rows start at 1
    expect(within(rows[1]).getByText("[0元, 1,000元)")).toBeInTheDocument();
    expect(within(rows[1]).getByText("0.35%")).toBeInTheDocument();

    expect(within(rows[2]).getByText("[1,000元, 10,000元)")).toBeInTheDocument();
    expect(within(rows[2]).getByText("0.25%")).toBeInTheDocument();

    expect(within(rows[3]).getByText("≥ 10,000元")).toBeInTheDocument();
    expect(within(rows[3]).getByText("0.18%")).toBeInTheDocument();
  });
});

