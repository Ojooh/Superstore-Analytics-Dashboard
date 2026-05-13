export type FilterMode = "latest" | "exact" | "range";

export interface DateFilterState {
  readonly mode: FilterMode;
  readonly date?: string;
  readonly startDate?: string;
  readonly endDate?: string;
  readonly region?: string;
  readonly category?: string;
}

export interface DateFilterQuery extends Record<string, string | undefined> {
  readonly date?: string;
  readonly start_date?: string;
  readonly end_date?: string;
  readonly region?: string;
  readonly category?: string;
}

export interface FilterControllerState {
  readonly draft: DateFilterState;
  readonly applied: DateFilterState;
}

export interface FilterOptions {
  readonly min_date: string | null;
  readonly max_date: string | null;
  readonly regions: string[];
  readonly categories: string[];
}
