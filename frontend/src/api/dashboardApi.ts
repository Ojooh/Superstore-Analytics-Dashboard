import { ApiClient } from "./client";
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
import type { DateFilterQuery, DateFilterState, FilterOptions } from "../types/filters";

export class DateFilterMapper {
  public static toQuery(filters: DateFilterState): DateFilterQuery {
    const sharedQuery = {
      region: filters.region,
      category: filters.category,
    };

    if (filters.mode === "exact") {
      return {
        ...sharedQuery,
        date: filters.date,
      };
    }

    if (filters.mode === "range") {
      return {
        ...sharedQuery,
        start_date: filters.startDate,
        end_date: filters.endDate,
      };
    }

    return sharedQuery;
  }
}

export class DashboardApi {
  public constructor(private readonly client: ApiClient = new ApiClient()) {}

  public getSalesKpis(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<SalesKpis> {
    return this.client.get<SalesKpis>(
      "/sales/kpis",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getMonthlySalesTrend(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<MonthlySalesPoint[]> {
    return this.client.get<MonthlySalesPoint[]>(
      "/sales/trends/monthly",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getRegionalSales(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<RegionalSales[]> {
    return this.client.get<RegionalSales[]>(
      "/regions/sales",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getCategorySales(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<CategorySales[]> {
    return this.client.get<CategorySales[]>(
      "/products/categories",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getTopProducts(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<TopProduct[]> {
    return this.client.get<TopProduct[]>(
      "/products/top",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getTopCustomers(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<TopCustomer[]> {
    return this.client.get<TopCustomer[]>(
      "/customers/top",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public getDiscountProfitPoints(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<DiscountProfitPoint[]> {
    return this.client.get<DiscountProfitPoint[]>(
      "/sales/discount-profit",
      DateFilterMapper.toQuery(filters),
      signal,
    );
  }

  public async getDashboardData(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<DashboardData> {
    const [
      kpis,
      monthlySalesTrend,
      regionalSales,
      categorySales,
      topProducts,
      topCustomers,
      discountProfitPoints,
    ] = await Promise.all([
      this.getSalesKpis(filters, signal),
      this.getMonthlySalesTrend(filters, signal),
      this.getRegionalSales(filters, signal),
      this.getCategorySales(filters, signal),
      this.getTopProducts(filters, signal),
      this.getTopCustomers(filters, signal),
      this.getDiscountProfitPoints(filters, signal),
    ]);

    return {
      kpis,
      monthlySalesTrend,
      regionalSales,
      categorySales,
      topProducts,
      topCustomers,
      discountProfitPoints,
    };
  }

  public getFilterOptions(): Promise<FilterOptions> {
    return this.client.get<FilterOptions>("/dataset/filters");
  }
}

export const dashboardApi = new DashboardApi();
