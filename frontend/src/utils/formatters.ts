export class NumberFormatter {
  private readonly currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  private readonly compactCurrencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  });

  private readonly integerFormatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  });

  public currency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  public compactCurrency(value: number): string {
    return this.compactCurrencyFormatter.format(value);
  }

  public integer(value: number): string {
    return this.integerFormatter.format(value);
  }

  public percentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }
}

export const numberFormatter = new NumberFormatter();
