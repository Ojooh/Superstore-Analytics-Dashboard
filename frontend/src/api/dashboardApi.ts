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

  public async getDashboardData(
    filters: DateFilterState,
    signal?: AbortSignal,
  ): Promise<DashboardData> {
    const query = DateFilterMapper.toQuery(filters);

    const [
      kpis,
      monthlySalesTrend,
      regionalSales,
      categorySales,
      topProducts,
      topCustomers,
      discountProfitPoints,
    ] = await Promise.all([
      this.client.get<SalesKpis>("/sales/kpis", query, signal),
      this.client.get<MonthlySalesPoint[]>("/sales/trends/monthly", query, signal),
      this.client.get<RegionalSales[]>("/regions/sales", query, signal),
      this.client.get<CategorySales[]>("/products/categories", query, signal),
      this.client.get<TopProduct[]>("/products/top", query, signal),
      this.client.get<TopCustomer[]>("/customers/top", query, signal),
      this.client.get<DiscountProfitPoint[]>("/sales/discount-profit", query, signal),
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
