import copy from "../content/en.json";
import type {
  CategorySales,
  DiscountProfitPoint,
  RegionalSales,
  SalesKpis,
  TopProduct,
} from "../types/dashboard";

export class InsightBuilder {
  public build(
    kpis?: SalesKpis,
    regions: readonly RegionalSales[] = [],
    categories: readonly CategorySales[] = [],
    products: readonly TopProduct[] = [],
    discounts: readonly DiscountProfitPoint[] = [],
  ): string[] {
    const insights: string[] = [];

    if (kpis) {
      if (kpis.total_orders === 0) {
        return insights;
      }

      if (kpis.total_profit < 0) {
        insights.push(copy.insights.negativeProfit);
      } else if (kpis.profit_margin >= 15) {
        insights.push(copy.insights.healthyMargin);
      } else {
        insights.push(copy.insights.thinMargin);
      }
    }

    const leadingRegion = this.maxBy(regions, (item) => item.sales);
    if (leadingRegion) {
      insights.push(
        copy.insights.leadingRegion.replace("{region}", leadingRegion.region),
      );
    }

    const leadingCategory = this.maxBy(categories, (item) => item.sales);
    if (leadingCategory) {
      insights.push(
        copy.insights.leadingCategory.replace("{category}", leadingCategory.category),
      );
    }

    const leadingProduct = this.maxBy(products, (item) => item.sales);
    if (leadingProduct) {
      insights.push(
        copy.insights.leadingProduct.replace("{product}", leadingProduct.product),
      );
    }

    const lossDiscount = this.minDiscountWithLoss(discounts);
    if (lossDiscount !== undefined) {
      insights.push(
        copy.insights.discountLosses.replace(
          "{discount}",
          Math.round(lossDiscount * 100).toString(),
        ),
      );
    }

    return insights;
  }

  private maxBy<TItem>(
    items: readonly TItem[],
    selector: (item: TItem) => number,
  ): TItem | undefined {
    return items.reduce<TItem | undefined>((winner, item) => {
      if (!winner || selector(item) > selector(winner)) {
        return item;
      }

      return winner;
    }, undefined);
  }

  private minDiscountWithLoss(
    items: readonly DiscountProfitPoint[],
  ): number | undefined {
    const lossMakingDiscounts = items
      .filter((item) => item.profit < 0 && item.discount > 0)
      .map((item) => item.discount);

    if (lossMakingDiscounts.length === 0) {
      return undefined;
    }

    return Math.min(...lossMakingDiscounts);
  }
}

export const insightBuilder = new InsightBuilder();
