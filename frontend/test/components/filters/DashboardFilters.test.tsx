import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import copy from "../../../src/content/en.json";
import type { DateFilterController } from "../../../src/hooks/useDateFilters";
import { DashboardFilters } from "../../../src/components/filters/DashboardFilters";

function buildController(
  overrides: Partial<DateFilterController> = {},
): DateFilterController {
  return {
    value: {
      mode: "latest",
    },
    appliedValue: {
      mode: "latest",
    },
    setMode: vi.fn(),
    setDate: vi.fn(),
    setStartDate: vi.fn(),
    setEndDate: vi.fn(),
    setRegion: vi.fn(),
    setCategory: vi.fn(),
    apply: vi.fn(),
    clear: vi.fn(),
    ...overrides,
  } as unknown as DateFilterController;
}

const options = {
  min_date: "2014-01-03",
  max_date: "2017-12-30",
  regions: ["East", "West"],
  categories: ["Furniture", "Technology"],
};

describe("DashboardFilters", () => {
  it("applies and clears filters through the controller", async () => {
    const user = userEvent.setup();
    const controller = buildController();

    render(<DashboardFilters controller={controller} options={options} />);

    await user.click(screen.getByRole("button", { name: copy.filters.applyButton }));
    await user.click(screen.getByRole("button", { name: copy.filters.clearButton }));

    expect(controller.apply).toHaveBeenCalledOnce();
    expect(controller.clear).toHaveBeenCalledOnce();
  });

  it("clamps exact dates to dataset bounds before updating the controller", () => {
    const controller = buildController({
      value: {
        mode: "exact",
        date: "",
      },
    });

    render(<DashboardFilters controller={controller} options={options} />);

    fireEvent.change(
      screen.getByLabelText(copy.filters.dateLabel),
      {
        target: {
          value: "2013-12-01",
        },
      },
    );

    expect(controller.setDate).toHaveBeenLastCalledWith(options.min_date);
  });

  it("disables apply while data is loading", () => {
    render(
      <DashboardFilters
        controller={buildController()}
        isLoading
        options={options}
      />,
    );

    expect(screen.getByRole("button", { name: copy.filters.applyButton })).toBeDisabled();
  });
});
