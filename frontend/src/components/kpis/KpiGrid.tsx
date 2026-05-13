import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type { SalesKpis } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { StateBlock } from "../ui/StateBlock";
import { KpiCard } from "./KpiCard";

export interface KpiGridProps {
  readonly data?: SalesKpis;
  readonly isLoading?: boolean;
}

export function KpiGrid({ data, isLoading = false }: KpiGridProps) {
  if (isLoading && !data) {
    return <StateBlock kind="loading" message={copy.states.loading} />;
  }

  if (!data) {
    return <StateBlock message={copy.states.empty} />;
  }

  return (
    <section className={dashboardTheme.kpi.grid}>
      <KpiCard label={copy.kpis.totalSales} value={numberFormatter.currency(data.total_sales)} />
      <KpiCard
        label={copy.kpis.totalProfit}
        tone={data.total_profit >= 0 ? "positive" : "negative"}
        value={numberFormatter.currency(data.total_profit)}
      />
      <KpiCard label={copy.kpis.totalOrders} value={numberFormatter.integer(data.total_orders)} />
      <KpiCard
        label={copy.kpis.profitMargin}
        tone={data.profit_margin >= 0 ? "positive" : "negative"}
        value={numberFormatter.percentage(data.profit_margin)}
      />
      <KpiCard
        label={copy.kpis.averageOrderValue}
        value={numberFormatter.currency(data.average_order_value)}
      />
    </section>
  );
}
