import { Check, RotateCcw } from "lucide-react";
import type { ChangeEvent, FormEvent } from "react";
import copy from "../../content/en.json";
import { DateFilterController } from "../../hooks/useDateFilters";
import { dashboardTheme } from "../../styles/theme";
import type { FilterMode, FilterOptions } from "../../types/filters";

export interface DashboardFiltersProps {
  readonly controller: DateFilterController;
  readonly options?: FilterOptions;
  readonly isLoading?: boolean;
}

const modes: ReadonlyArray<{
  readonly value: FilterMode;
  readonly label: string;
}> = [
  { value: "latest", label: copy.filters.latestMode },
  { value: "exact", label: copy.filters.exactMode },
  { value: "range", label: copy.filters.rangeMode },
];

export function DashboardFilters({
  controller,
  options,
  isLoading = false,
}: DashboardFiltersProps) {
  const { value } = controller;
  const readValue = (
    event:
      | ChangeEvent<HTMLInputElement>
      | ChangeEvent<HTMLSelectElement>
      | FormEvent<HTMLInputElement>,
  ): string => event.currentTarget.value;
  const boundDate = (dateValue: string): string => {
    if (!dateValue) {
      return "";
    }

    if (options?.min_date && dateValue < options.min_date) {
      return options.min_date;
    }

    if (options?.max_date && dateValue > options.max_date) {
      return options.max_date;
    }

    return dateValue;
  };

  return (
    <section className={dashboardTheme.filters.wrapper}>
      <div className={dashboardTheme.filters.row}>
        {/* mode slection */}
        <div className={dashboardTheme.filters.field}>
          <label className={dashboardTheme.filters.label}>{copy.filters.modeLabel}</label>
          <div className={dashboardTheme.filters.segmented}>
            {modes.map((mode) => (
              <button
                className={[
                  dashboardTheme.filters.segment,
                  value.mode === mode.value ? dashboardTheme.filters.segmentActive : "",
                ].join(" ")}
                key={mode.value}
                onClick={() => controller.setMode(mode.value)}
                type="button"
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
          
        {/* date filter */}
        <div className={dashboardTheme.filters.field}>
          <label className={dashboardTheme.filters.label} htmlFor="date-filter">
            {copy.filters.dateLabel}
          </label>
          <input
            className={dashboardTheme.filters.input}
            disabled={value.mode !== "exact"}
            id="date-filter"
            max={options?.max_date ?? undefined}
            min={options?.min_date ?? undefined}
            onChange={(event) => controller.setDate(boundDate(readValue(event)))}
            onInput={(event) => controller.setDate(boundDate(readValue(event)))}
            type="date"
            value={value.date ?? ""}
          />
        </div>
          
          {/* date range filter */}
        <div className={dashboardTheme.filters.dateRangeGrid}>
          <div className={dashboardTheme.filters.field}>
            <label className={dashboardTheme.filters.label} htmlFor="start-date-filter">
              {copy.filters.startDateLabel}
            </label>
            <input
              className={dashboardTheme.filters.input}
              disabled={value.mode !== "range"}
              id="start-date-filter"
              max={options?.max_date ?? undefined}
              min={options?.min_date ?? undefined}
              onChange={(event) => controller.setStartDate(boundDate(readValue(event)))}
              onInput={(event) => controller.setStartDate(boundDate(readValue(event)))}
              type="date"
              value={value.startDate ?? ""}
            />
          </div>

          <div className={dashboardTheme.filters.field}>
            <label className={dashboardTheme.filters.label} htmlFor="end-date-filter">
              {copy.filters.endDateLabel}
            </label>
            <input
              className={dashboardTheme.filters.input}
              disabled={value.mode !== "range"}
              id="end-date-filter"
              max={options?.max_date ?? undefined}
              min={options?.min_date ?? undefined}
              onChange={(event) => controller.setEndDate(boundDate(readValue(event)))}
              onInput={(event) => controller.setEndDate(boundDate(readValue(event)))}
              type="date"
              value={value.endDate ?? ""}
            />
          </div>
        </div>

          {/* region filter */}
        <div className={dashboardTheme.filters.field}>
          <label className={dashboardTheme.filters.label} htmlFor="region-filter">
            {copy.filters.regionLabel}
          </label>
          <select
            className={dashboardTheme.filters.select}
            disabled={!options}
            id="region-filter"
            onChange={(event) => controller.setRegion(readValue(event))}
            value={value.region ?? ""}
          >
            <option value="">{copy.filters.allRegions}</option>
            {(options?.regions ?? []).map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

            {/* category filter */}
        <div className={dashboardTheme.filters.field}>
          <label className={dashboardTheme.filters.label} htmlFor="category-filter">
            {copy.filters.categoryLabel}
          </label>
          <select
            className={dashboardTheme.filters.select}
            disabled={!options}
            id="category-filter"
            onChange={(event) => controller.setCategory(readValue(event))}
            value={value.category ?? ""}
          >
            <option value="">{copy.filters.allCategories}</option>
            {(options?.categories ?? []).map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className={dashboardTheme.filters.actions}>
          <button
            className={dashboardTheme.filters.applyButton}
            disabled={isLoading}
            onClick={() => controller.apply()}
            type="button"
          >
            <Check size={16} aria-hidden="true" />
            {copy.filters.applyButton}
          </button>
          <button
            className={dashboardTheme.filters.clearButton}
            onClick={() => controller.clear()}
            type="button"
          >
            <RotateCcw size={16} aria-hidden="true" />
            {copy.filters.clearButton}
          </button>
        </div>
      </div>
    </section>
  );
}
