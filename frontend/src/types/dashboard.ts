export interface SalesKpis {
  readonly total_sales: number;
  readonly total_profit: number;
  readonly total_orders: number;
  readonly average_order_value: number;
  readonly profit_margin: number;
}

export interface MonthlySalesPoint {
  readonly month: string;
  readonly sales: number;
}

export interface RegionalSales {
  readonly region: string;
  readonly sales: number;
  readonly profit: number;
  readonly orders: number;
}

export interface CategorySales {
  readonly category: string;
  readonly sales: number;
  readonly profit: number;
}

export interface TopProduct {
  readonly product: string;
  readonly sales: number;
  readonly profit: number;
  readonly quantity: number;
  readonly unit_price: number;
  readonly orders: number;
}

export interface TopCustomer {
  readonly customer_id: string;
  readonly customer_name: string;
  readonly sales: number;
  readonly profit: number;
  readonly orders: number;
}

export interface DiscountProfitPoint {
  readonly discount: number;
  readonly profit: number;
  readonly sales: number;
  readonly quantity: number;
  readonly product: string;
  readonly category: string;
  readonly region: string;
}

export interface DashboardData {
  readonly kpis: SalesKpis;
  readonly monthlySalesTrend: MonthlySalesPoint[];
  readonly regionalSales: RegionalSales[];
  readonly categorySales: CategorySales[];
  readonly topProducts: TopProduct[];
  readonly topCustomers: TopCustomer[];
  readonly discountProfitPoints: DiscountProfitPoint[];
}
