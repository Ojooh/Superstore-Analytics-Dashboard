import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type { DiscountProfitPoint } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";

export interface DiscountProfitScatterCardProps {
  readonly data?: DiscountProfitPoint[];
  readonly isLoading?: boolean;
}

interface ScatterTooltipProps {
  readonly active?: boolean;
  readonly payload?: Array<{
    readonly payload: DiscountProfitPoint;
  }>;
}

function ScatterTooltip({
  active = false,
  payload = [],
}: ScatterTooltipProps) {
  if (!active || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className={dashboardTheme.chart.tooltip}>
      <div className={dashboardTheme.chart.tooltipLabel}>{point.product}</div>
      <div className={dashboardTheme.chart.tooltipRow}>
        <span>{copy.tables.profit}</span>
        <strong className={dashboardTheme.chart.tooltipValue}>
          {numberFormatter.currency(point.profit)}
        </strong>
      </div>
      <div className={dashboardTheme.chart.tooltipRow}>
        <span>{copy.tables.discount}</span>
        <strong className={dashboardTheme.chart.tooltipValue}>
          {numberFormatter.percentage(point.discount * 100)}
        </strong>
      </div>
      <div className={dashboardTheme.chart.tooltipRow}>
        <span>{point.region}</span>
        <span>{point.category}</span>
      </div>
    </div>
  );
}

export function DiscountProfitScatterCard({
  data = [],
  isLoading = false,
}: DiscountProfitScatterCardProps) {
  return (
    <Panel title={copy.sections.discountProfit}>
      {isLoading && data.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : data.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <div className={dashboardTheme.chart.compactWrapper}>
          <ResponsiveContainer height="100%" width="100%">
            <ScatterChart margin={{ left: 0, right: 16, top: 12, bottom: 0 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <XAxis
                dataKey="discount"
                name={copy.tables.discount}
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => numberFormatter.percentage(Number(value) * 100)}
                tickLine={false}
                type="number"
              />
              <YAxis
                dataKey="profit"
                name={copy.tables.profit}
                tick={{ fill: "#64748b", fontSize: 12 }}
                tickFormatter={(value) => numberFormatter.compactCurrency(Number(value))}
                tickLine={false}
                type="number"
                width={74}
              />
              <ZAxis dataKey="sales" range={[40, 240]} type="number" />
              <Tooltip content={<ScatterTooltip />} />
              <Scatter data={data} fill="#7c3aed" name={copy.sections.discountProfit} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  );
}
