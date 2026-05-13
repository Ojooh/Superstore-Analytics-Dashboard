import { dashboardTheme } from "../../styles/theme";
import { numberFormatter } from "../../utils/formatters";

interface TooltipPayload {
  readonly name?: string;
  readonly value?: number;
  readonly color?: string;
}

export interface ChartTooltipProps {
  readonly active?: boolean;
  readonly label?: string;
  readonly payload?: TooltipPayload[];
}

export function ChartTooltip({
  active = false,
  label,
  payload = [],
}: ChartTooltipProps) {
  if (!active || payload.length === 0) {
    return null;
  }

  return (
    <div className={dashboardTheme.chart.tooltip}>
      {label ? <div className={dashboardTheme.chart.tooltipLabel}>{label}</div> : null}
      {payload.map((item) => (
        <div className={dashboardTheme.chart.tooltipRow} key={item.name}>
          <span
            className={dashboardTheme.chart.tooltipSwatch}
            style={{ backgroundColor: item.color }}
          />
          <span>{item.name}</span>
          <strong className={dashboardTheme.chart.tooltipValue}>
            {numberFormatter.compactCurrency(item.value ?? 0)}
          </strong>
        </div>
      ))}
    </div>
  );
}
