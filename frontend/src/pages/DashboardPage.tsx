import { lazy, Suspense } from "react";
import { AlertTriangle } from "lucide-react";
import { DashboardFilters } from "../components/filters/DashboardFilters";
import { DashboardHeader } from "../components/DashboardHeader";
import { KpiGrid } from "../components/kpis/KpiGrid";
import copy from "../content/en.json";
import { useDashboardData } from "../hooks/useDashboardData";
import { useDateFilters } from "../hooks/useDateFilters";
import { useFilterOptions } from "../hooks/useFilterOptions";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { dashboardTheme } from "../styles/theme";

const SalesTrendCard = lazy(() =>
  import("../components/charts/SalesTrendCard").then((module) => ({
    default: module.SalesTrendCard,
  })),
);

const RegionalPerformanceCard = lazy(() =>
  import("../components/charts/RegionalPerformanceCard").then((module) => ({
    default: module.RegionalPerformanceCard,
  })),
);

const CategoryBreakdownCard = lazy(() =>
  import("../components/charts/CategoryBreakdownCard").then((module) => ({
    default: module.CategoryBreakdownCard,
  })),
);

const DiscountProfitScatterCard = lazy(() =>
  import("../components/charts/DiscountProfitScatterCard").then((module) => ({
    default: module.DiscountProfitScatterCard,
  })),
);

const InsightsPanel = lazy(() =>
  import("../components/insights/InsightsPanel").then((module) => ({
    default: module.InsightsPanel,
  })),
);

const TopProductsTable = lazy(() =>
  import("../components/tables/TopProductsTable").then((module) => ({
    default: module.TopProductsTable,
  })),
);

const TopCustomersTable = lazy(() =>
  import("../components/tables/TopCustomersTable").then((module) => ({
    default: module.TopCustomersTable,
  })),
);

export function DashboardPage() {
  const filters = useDateFilters();
  const filterOptions = useFilterOptions();
  const dashboard = useDashboardData(filters.appliedValue);
  const isFilterLoading = dashboard.isLoading || filterOptions.isLoading;

  return (
    <DashboardLayout>
      <DashboardHeader filters={filters.appliedValue} />

      <DashboardFilters
        controller={filters}
        isLoading={isFilterLoading}
        options={filterOptions.data}
      />

      {dashboard.error || filterOptions.error ? (
        <div className={dashboardTheme.states.error}>
          <div className={dashboardTheme.states.errorTitle}>
            <AlertTriangle size={16} aria-hidden="true" />
            {copy.states.errorTitle}
          </div>
          <button
            className={dashboardTheme.states.retryButton}
            onClick={dashboard.reload}
            type="button"
          >
            {copy.states.retry}
          </button>
        </div>
      ) : null}

      <KpiGrid data={dashboard.data?.kpis} isLoading={dashboard.isLoading} />

      <Suspense fallback={null}>
        <div className={dashboardTheme.app.twoColumn}>
          <SalesTrendCard
            data={dashboard.data?.monthlySalesTrend}
            isLoading={dashboard.isLoading}
          />
          <RegionalPerformanceCard
            data={dashboard.data?.regionalSales}
            isLoading={dashboard.isLoading}
          />
        </div>

        <div className={dashboardTheme.app.balancedTwoColumn}>
          <CategoryBreakdownCard
            data={dashboard.data?.categorySales}
            isLoading={dashboard.isLoading}
          />
          <InsightsPanel
            categories={dashboard.data?.categorySales}
            isLoading={dashboard.isLoading}
            kpis={dashboard.data?.kpis}
            products={dashboard.data?.topProducts}
            regions={dashboard.data?.regionalSales}
            discountProfitPoints={dashboard.data?.discountProfitPoints}
          />
        </div>

        <DiscountProfitScatterCard
          data={dashboard.data?.discountProfitPoints}
          isLoading={dashboard.isLoading}
        />

        <div className={dashboardTheme.app.balancedTwoColumn}>
          <TopProductsTable data={dashboard.data?.topProducts} isLoading={dashboard.isLoading} />
          <TopCustomersTable data={dashboard.data?.topCustomers} isLoading={dashboard.isLoading} />
        </div>
      </Suspense>
    </DashboardLayout>
  );
}
