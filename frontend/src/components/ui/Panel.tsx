import type { ReactNode } from "react";
import { dashboardTheme } from "../../styles/theme";

export interface PanelProps {
  readonly title: string;
  readonly action?: ReactNode;
  readonly children: ReactNode;
}

export function Panel({ title, action, children }: PanelProps) {
  return (
    <section className={dashboardTheme.panel.base}>
      <header className={dashboardTheme.panel.header}>
        <h2 className={dashboardTheme.panel.title}>{title}</h2>
        {action}
      </header>
      <div className={dashboardTheme.panel.body}>{children}</div>
    </section>
  );
}
