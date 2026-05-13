import { useEffect, useMemo, useState } from "react";
import { dashboardApi, type DashboardApi } from "../api/dashboardApi";
import type { DashboardData } from "../types/dashboard";
import type { DateFilterState } from "../types/filters";

export interface DashboardDataState {
  readonly data?: DashboardData;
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
}

export function useDashboardData(
  filters: DateFilterState,
  loader?: DashboardDataLoader,
): DashboardDataState {
  const [data, setData] = useState<DashboardData | undefined>();
  const [error, setError] = useState<Error | undefined>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [version, setVersion] = useState<number>(0);
  const stableFilters = useMemo(() => filters, [filters]);
  const stableLoader = useMemo(
    () => loader ?? new DashboardDataLoader(),
    [loader],
  );

  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    setError(undefined);
    setData(undefined);

    stableLoader
      .load(stableFilters, controller.signal)
      .then((nextData) => {
        if (!controller.signal.aborted) {
          setData(nextData);
        }
      })
      .catch((nextError: unknown) => {
        if (!controller.signal.aborted) {
          setError(nextError instanceof Error ? nextError : new Error("Unknown error"));
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [stableLoader, stableFilters, version]);

  return {
    data,
    error,
    isLoading,
    reload: () => setVersion((current) => current + 1),
  };
}
