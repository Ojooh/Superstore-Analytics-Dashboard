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
  const { resources } = dashboard;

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

      <KpiGrid
        data={resources.kpis.data}
        isLoading={resources.kpis.isLoading}
      />

      <Suspense fallback={null}>
        <div className={dashboardTheme.app.twoColumn}>
          <SalesTrendCard
            data={resources.monthlySalesTrend.data}
            isLoading={resources.monthlySalesTrend.isLoading}
          />
          <RegionalPerformanceCard
            data={resources.regionalSales.data}
            isLoading={resources.regionalSales.isLoading}
          />
        </div>

        <div className={dashboardTheme.app.balancedTwoColumn}>
          <CategoryBreakdownCard
            data={resources.categorySales.data}
            isLoading={resources.categorySales.isLoading}
          />
          <InsightsPanel
            categories={resources.categorySales.data}
            isLoading={
              resources.kpis.isLoading
              || resources.categorySales.isLoading
              || resources.topProducts.isLoading
              || resources.regionalSales.isLoading
              || resources.discountProfitPoints.isLoading
            }
            kpis={resources.kpis.data}
            products={resources.topProducts.data}
            regions={resources.regionalSales.data}
            discountProfitPoints={resources.discountProfitPoints.data}
          />
        </div>

        <DiscountProfitScatterCard
          data={resources.discountProfitPoints.data}
          isLoading={resources.discountProfitPoints.isLoading}
        />

        <div className={dashboardTheme.app.balancedTwoColumn}>
          <TopProductsTable
            data={resources.topProducts.data}
            isLoading={resources.topProducts.isLoading}
          />
          <TopCustomersTable
            data={resources.topCustomers.data}
            isLoading={resources.topCustomers.isLoading}
          />
        </div>
      </Suspense>
    </DashboardLayout>
  );
}
