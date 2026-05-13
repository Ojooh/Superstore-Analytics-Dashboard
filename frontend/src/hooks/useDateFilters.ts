import { useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { DateFilterMapper } from "../api/dashboardApi";
import type {
  DateFilterState,
  FilterControllerState,
  FilterMode,
} from "../types/filters";

const defaultFilters: DateFilterState = {
  mode: "latest",
};

class FilterUrlState {
  public static fromLocation(): DateFilterState {
    const params = new URLSearchParams(window.location.search);
    const date = params.get("date") ?? undefined;
    const startDate = params.get("start_date") ?? undefined;
    const endDate = params.get("end_date") ?? undefined;

    return {
      mode: date ? "exact" : startDate || endDate ? "range" : "latest",
      date,
      startDate,
      endDate,
      region: params.get("region") ?? undefined,
      category: params.get("category") ?? undefined,
    };
  }

  public static write(filters: DateFilterState): void {
    const query = DateFilterMapper.toQuery(filters);
    const params = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      }
    });

    const queryString = params.toString();
    const nextUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.pushState({}, "", nextUrl);
  }
}

export class DateFilterController {
  public constructor(
    public readonly value: DateFilterState,
    public readonly appliedValue: DateFilterState,
    private readonly setValue: Dispatch<SetStateAction<FilterControllerState>>,
  ) {}

  public setMode(mode: FilterMode): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        region: current.draft.region,
        category: current.draft.category,
        mode,
      },
    }));
  }

  public setDate(date: string): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        region: current.draft.region,
        category: current.draft.category,
        mode: "exact",
        date,
      },
    }));
  }

  public setStartDate(startDate: string): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        ...current.draft,
        mode: "range",
        startDate,
      },
    }));
  }

  public setEndDate(endDate: string): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        ...current.draft,
        mode: "range",
        endDate,
      },
    }));
  }

  public setRegion(region: string): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        ...current.draft,
        region: region || undefined,
      },
    }));
  }

  public setCategory(category: string): void {
    this.setValue((current) => ({
      ...current,
      draft: {
        ...current.draft,
        category: category || undefined,
      },
    }));
  }

  public apply(): void {
    this.setValue((current) => {
      FilterUrlState.write(current.draft);

      return {
        draft: current.draft,
        applied: current.draft,
      };
    });
  }

  public clear(): void {
    this.setValue({
      draft: defaultFilters,
      applied: defaultFilters,
    });
    FilterUrlState.write(defaultFilters);
  }
}

export function useDateFilters(): DateFilterController {
  const initialFilters = useMemo(
    () => FilterUrlState.fromLocation(),
    [],
  );
  const [value, setValue] = useState<FilterControllerState>({
    draft: initialFilters,
    applied: initialFilters,
  });

  return useMemo(
    () => new DateFilterController(
      value.draft,
      value.applied,
      setValue,
    ),
    [value],
  );
}
