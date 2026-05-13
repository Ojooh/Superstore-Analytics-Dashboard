import { dashboardTheme } from "../../styles/theme";

export interface KpiCardProps {
  readonly label: string;
  readonly value: string;
  readonly helperText?: string;
  readonly tone?: "neutral" | "positive" | "negative";
}

export function KpiCard({
  label,
  value,
  helperText,
  tone = "neutral",
}: KpiCardProps) {
  const toneClass = dashboardTheme.kpi[tone];

  return (
    <article className={dashboardTheme.kpi.card}>
      <div className={dashboardTheme.kpi.label}>{label}</div>
      <div className={`${dashboardTheme.kpi.value} ${toneClass}`}>{value}</div>
      {helperText ? <div className={dashboardTheme.kpi.helper}>{helperText}</div> : null}
    </article>
  );
}
