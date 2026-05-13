import { CalendarDays } from "lucide-react";
import copy from "../content/en.json";
import { dashboardTheme } from "../styles/theme";
import type { DateFilterState } from "../types/filters";

export interface DashboardHeaderProps {
  readonly filters: DateFilterState;
}

export class DateScopePresenter {
  public present(filters: DateFilterState): string {
    if (filters.mode === "exact" && filters.date) {
      return filters.date;
    }

    if (filters.mode === "range") {
      const start = filters.startDate ?? "Start";
      const end = filters.endDate ?? "End";
      return `${start} to ${end}`;
    }

    return copy.dashboard.latestDateLabel;
  }
}

const dateScopePresenter = new DateScopePresenter();

export function DashboardHeader({ filters }: DashboardHeaderProps) {
  return (
    <header className={dashboardTheme.header.wrapper}>
      <div className={dashboardTheme.header.titleGroup}>
        <h1 className={dashboardTheme.header.title}>{copy.dashboard.title}</h1>
        <p className={dashboardTheme.header.subtitle}>{copy.dashboard.subtitle}</p>
      </div>
      <div className={dashboardTheme.header.badge}>
        <CalendarDays size={16} aria-hidden="true" />
        <span>{copy.dashboard.statusLabel}:</span>
        <strong>{dateScopePresenter.present(filters)}</strong>
      </div>
    </header>
  );
}
