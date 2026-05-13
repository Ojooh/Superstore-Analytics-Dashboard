import { useEffect, useMemo, useState } from "react";
import { dashboardApi, type DashboardApi } from "../api/dashboardApi";
import type { FilterOptions } from "../types/filters";

export interface FilterOptionsState {
  readonly data?: FilterOptions;
  readonly isLoading: boolean;
  readonly error?: Error;
}

export class FilterOptionsLoader {
  public constructor(private readonly api: DashboardApi = dashboardApi) {}

  public load(): Promise<FilterOptions> {
    return this.api.getFilterOptions();
  }
}

export function useFilterOptions(
  loader?: FilterOptionsLoader,
): FilterOptionsState {
  const [data, setData] = useState<FilterOptions | undefined>();
  const [error, setError] = useState<Error | undefined>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const stableLoader = useMemo(
    () => loader ?? new FilterOptionsLoader(),
    [loader],
  );

  useEffect(() => {
    let isMounted = true;

    stableLoader
      .load()
      .then((nextData) => {
        if (isMounted) {
          setData(nextData);
        }
      })
      .catch((nextError: unknown) => {
        if (isMounted) {
          setError(nextError instanceof Error ? nextError : new Error("Unknown error"));
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [stableLoader]);

  return {
    data,
    error,
    isLoading,
  };
}
