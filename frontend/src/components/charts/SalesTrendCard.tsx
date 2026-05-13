import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type { MonthlySalesPoint } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";
import { ChartTooltip } from "./ChartTooltip";

export interface SalesTrendCardProps {
  readonly data?: MonthlySalesPoint[];
  readonly isLoading?: boolean;
}

export function SalesTrendCard({
  data = [],
  isLoading = false,
}: SalesTrendCardProps) {
  return (
    <Panel title={copy.sections.salesTrend}>
      {isLoading && data.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : data.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <div className={dashboardTheme.chart.wrapper}>
          <ResponsiveContainer height="100%" width="100%">
            <AreaChart data={data} margin={{ left: 0, right: 12, top: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="salesTrendFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} tickLine={false} />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => numberFormatter.compactCurrency(Number(value))}
                tickLine={false}
                width={74}
              />
              <Tooltip content={<ChartTooltip />} />
              <Area
                dataKey="sales"
                fill="url(#salesTrendFill)"
                name={copy.tables.sales}
                stroke="#2563eb"
                strokeWidth={2}
                type="monotone"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}
