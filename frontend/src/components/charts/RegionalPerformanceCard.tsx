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
import type { RegionalSales } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";
import { ChartTooltip } from "./ChartTooltip";

export interface RegionalPerformanceCardProps {
  readonly data?: RegionalSales[];
  readonly isLoading?: boolean;
}

export function RegionalPerformanceCard({
  data = [],
  isLoading = false,
}: RegionalPerformanceCardProps) {
  return (
    <Panel title={copy.sections.regionalPerformance}>
      {isLoading && data.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : data.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <div className={dashboardTheme.chart.wrapper}>
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 10, right: 12 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" horizontal={false} />
              <XAxis
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => numberFormatter.compactCurrency(Number(value))}
                tickLine={false}
                type="number"
              />
              <YAxis
                dataKey="region"
                tick={{ fill: "#334155", fontSize: 12 }}
                tickLine={false}
                type="category"
                width={72}
              />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="sales" fill="#0f766e" name={copy.tables.sales} radius={[0, 4, 4, 0]} />
              <Bar dataKey="profit" fill="#64748b" name={copy.tables.profit} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}
