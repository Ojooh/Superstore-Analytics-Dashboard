import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type { CategorySales } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";
import { ChartTooltip } from "./ChartTooltip";

export interface CategoryBreakdownCardProps {
  readonly data?: CategorySales[];
  readonly isLoading?: boolean;
}

export function CategoryBreakdownCard({
  data = [],
  isLoading = false,
}: CategoryBreakdownCardProps) {
  return (
    <Panel title={copy.sections.categoryBreakdown}>
      {isLoading && data.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : data.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <div className={dashboardTheme.chart.compactWrapper} style={{ minWidth: '100%', minHeight: '400px' }}>
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={data} margin={{ left: 0, right: 12, top: 8, bottom: 0 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="category"
                interval={0}
                tick={{ fill: "#334155", fontSize: 12 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => numberFormatter.compactCurrency(Number(value))}
                tickLine={false}
                width={74}
              />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="sales" fill="#2563eb" name={copy.tables.sales} radius={[4, 4, 0, 0]} />
              <Bar dataKey="profit" fill="#16a34a" name={copy.tables.profit} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}
