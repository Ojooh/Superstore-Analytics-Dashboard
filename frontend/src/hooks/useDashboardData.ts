import { useEffect, useMemo, useState } from "react";
import { dashboardApi, type DashboardApi } from "../api/dashboardApi";
import type {
  CategorySales,
  DashboardData,
  DiscountProfitPoint,
  MonthlySalesPoint,
  RegionalSales,
  SalesKpis,
  TopCustomer,
  TopProduct,
} from "../types/dashboard";
import type { DateFilterState } from "../types/filters";

export interface DashboardResourceState<TData> {
  readonly data?: TData;
  readonly isLoading: boolean;
  readonly error?: Error;
}

export interface DashboardResources {
  readonly kpis: DashboardResourceState<SalesKpis>;
  readonly monthlySalesTrend: DashboardResourceState<MonthlySalesPoint[]>;
  readonly regionalSales: DashboardResourceState<RegionalSales[]>;
  readonly categorySales: DashboardResourceState<CategorySales[]>;
  readonly topProducts: DashboardResourceState<TopProduct[]>;
  readonly topCustomers: DashboardResourceState<TopCustomer[]>;
  readonly discountProfitPoints: DashboardResourceState<DiscountProfitPoint[]>;
}

export interface DashboardDataState {
  readonly data: Partial<DashboardData>;
  readonly resources: DashboardResources;
  readonly isLoading: boolean;
  readonly error?: Error;
  readonly reload: () => void;
}

export class DashboardDataLoader {
  public constructor(private readonly api: DashboardApi = dashboardApi) {}

  public load(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<DashboardData> {
    return this.api.getDashboardData(filters, signal);
  }

  public loadKpis(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<SalesKpis> {
    return this.api.getSalesKpis(filters, signal);
  }

  public loadMonthlySalesTrend(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<MonthlySalesPoint[]> {
    return this.api.getMonthlySalesTrend(filters, signal);
  }

  public loadRegionalSales(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<RegionalSales[]> {
    return this.api.getRegionalSales(filters, signal);
  }

  public loadCategorySales(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<CategorySales[]> {
    return this.api.getCategorySales(filters, signal);
  }

  public loadTopProducts(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<TopProduct[]> {
    return this.api.getTopProducts(filters, signal);
  }

  public loadTopCustomers(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<TopCustomer[]> {
    return this.api.getTopCustomers(filters, signal);
  }

  public loadDiscountProfitPoints(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<DiscountProfitPoint[]> {
    return this.api.getDiscountProfitPoints(filters, signal);
  }
}

const createLoadingResources = (): DashboardResources => ({
  kpis: { isLoading: true },
  monthlySalesTrend: { isLoading: true },
  regionalSales: { isLoading: true },
  categorySales: { isLoading: true },
  topProducts: { isLoading: true },
  topCustomers: { isLoading: true },
  discountProfitPoints: { isLoading: true },
});

const toError = (error: unknown): Error => (
  error instanceof Error
    ? error
    : new Error("Unknown error")
);

export function useDashboardData(
  filters: DateFilterState,
  loader?: DashboardDataLoader,
): DashboardDataState {
  const [resources, setResources] = useState<DashboardResources>(
    createLoadingResources,
  );
  const [version, setVersion] = useState<number>(0);
  const stableFilters = useMemo(() => filters, [filters]);
  const stableLoader = useMemo(
    () => loader ?? new DashboardDataLoader(),
    [loader],
  );

  useEffect(() => {
    const controller = new AbortController();

    setResources(createLoadingResources());

    const loadResource = <TKey extends keyof DashboardResources>(
      key: TKey,
      request: Promise<DashboardResources[TKey]["data"]>,
    ) => {
      request
        .then((data) => {
          if (!controller.signal.aborted) {
            setResources((current) => ({
              ...current,
              [key]: {
                data,
                isLoading: false,
              },
            }));
          }
        })
        .catch((error: unknown) => {
          if (!controller.signal.aborted) {
            setResources((current) => ({
              ...current,
              [key]: {
                error: toError(error),
                isLoading: false,
              },
            }));
          }
        });
    };

    loadResource(
      "kpis",
      stableLoader.loadKpis(stableFilters, controller.signal),
    );
    loadResource(
      "monthlySalesTrend",
      stableLoader.loadMonthlySalesTrend(stableFilters, controller.signal),
    );
    loadResource(
      "regionalSales",
      stableLoader.loadRegionalSales(stableFilters, controller.signal),
    );
    loadResource(
      "categorySales",
      stableLoader.loadCategorySales(stableFilters, controller.signal),
    );
    loadResource(
      "topProducts",
      stableLoader.loadTopProducts(stableFilters, controller.signal),
    );
    loadResource(
      "topCustomers",
      stableLoader.loadTopCustomers(stableFilters, controller.signal),
    );
    loadResource(
      "discountProfitPoints",
      stableLoader.loadDiscountProfitPoints(stableFilters, controller.signal),
    );

    return () => {
      controller.abort();
    };
  }, [stableLoader, stableFilters, version]);

  const data = useMemo<Partial<DashboardData>>(
    () => ({
      kpis: resources.kpis.data,
      monthlySalesTrend: resources.monthlySalesTrend.data,
      regionalSales: resources.regionalSales.data,
      categorySales: resources.categorySales.data,
      topProducts: resources.topProducts.data,
      topCustomers: resources.topCustomers.data,
      discountProfitPoints: resources.discountProfitPoints.data,
    }),
    [resources],
  );

  const resourceList = Object.values(resources);
  const isLoading = resourceList.some((resource) => resource.isLoading);
  const error = resourceList.find((resource) => resource.error)?.error;

  return {
    data,
    resources,
    error,
    isLoading,
    reload: () => setVersion((current) => current + 1),
  };
}
