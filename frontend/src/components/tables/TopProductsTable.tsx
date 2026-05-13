import copy from "../../content/en.json";
import { dashboardTheme } from "../../styles/theme";
import type { TopProduct } from "../../types/dashboard";
import { numberFormatter } from "../../utils/formatters";
import { Panel } from "../ui/Panel";
import { StateBlock } from "../ui/StateBlock";

export interface TopProductsTableProps {
  readonly data?: TopProduct[];
  readonly isLoading?: boolean;
}

export function TopProductsTable({
  data = [],
  isLoading = false,
}: TopProductsTableProps) {
  return (
    <Panel title={copy.sections.topProducts}>
      {isLoading && data.length === 0 ? (
        <StateBlock kind="loading" message={copy.states.loading} />
      ) : data.length === 0 ? (
        <StateBlock message={copy.states.empty} />
      ) : (
        <div className={dashboardTheme.table.wrapper}>
          <table className={dashboardTheme.table.table}>
            <thead className={dashboardTheme.table.head}>
              <tr>
                <th className={dashboardTheme.table.headCell}>{copy.tables.product}</th>
                <th className={dashboardTheme.table.headCell}>{copy.tables.sales}</th>
                <th className={dashboardTheme.table.headCell}>{copy.tables.profit}</th>
                <th className={dashboardTheme.table.headCell}>{copy.tables.quantity}</th>
                <th className={dashboardTheme.table.headCell}>{copy.tables.unitPrice}</th>
                <th className={dashboardTheme.table.headCell}>{copy.tables.orders}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr className={dashboardTheme.table.row} key={item.product}>
                  <td className={dashboardTheme.table.primaryCell}>{item.product}</td>
                  <td className={dashboardTheme.table.cell}>
                    {numberFormatter.currency(item.sales)}
                  </td>
                  <td className={dashboardTheme.table.cell}>
                    <span
                      className={
                        item.profit >= 0
                          ? dashboardTheme.table.positiveValue
                          : dashboardTheme.table.negativeValue
                      }
                    >
                      {numberFormatter.currency(item.profit)}
                    </span>
                  </td>
                  <td className={dashboardTheme.table.cell}>
                    {numberFormatter.integer(item.quantity)}
                  </td>
                  <td className={dashboardTheme.table.cell}>
                    {numberFormatter.currency(item.unit_price)}
                  </td>
                  <td className={dashboardTheme.table.cell}>
                    {numberFormatter.integer(item.orders)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
