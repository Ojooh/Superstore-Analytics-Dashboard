import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type {
  CategorySales,
  DiscountProfitPoint,
  RegionalSales,
  SalesKpis,
  TopProduct,
} from "../../types/dashboard";
import { insightBuilder } from "../../utils/insights";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";

export interface InsightsPanelProps {
  readonly kpis?: SalesKpis;
  readonly regions?: RegionalSales[];
  readonly categories?: CategorySales[];
  readonly products?: TopProduct[];
  readonly discountProfitPoints?: DiscountProfitPoint[];
  readonly isLoading?: boolean;
}

export function InsightsPanel({
  kpis,
  regions = [],
  categories = [],
  products = [],
  discountProfitPoints = [],
  isLoading = false,
}: InsightsPanelProps) {
  const insights = insightBuilder.build(
    kpis,
    regions,
    categories,
    products,
    discountProfitPoints,
  );

  return (
    <Panel title={copy.sections.keyInsights}>
      {isLoading && insights.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : insights.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <ul className={dashboardTheme.insights.list}>
          {insights.map((insight) => (
            <li className={dashboardTheme.insights.item} key={insight}>
              <span className={dashboardTheme.insights.marker} />
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
