import type { ReactNode } from "react";
import { dashboardTheme } from "../styles/theme";

export interface DashboardLayoutProps {
  readonly children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className={dashboardTheme.app.shell}>
      <main className={dashboardTheme.app.page}>{children}</main>
    </div>
  );
}
