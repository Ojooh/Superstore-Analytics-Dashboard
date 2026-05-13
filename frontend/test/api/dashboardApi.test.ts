import { describe, expect, it } from "vitest";
import { DateFilterMapper } from "../../src/api/dashboardApi";

describe("DateFilterMapper", () => {
  it("maps latest mode to shared filters only", () => {
    expect(
      DateFilterMapper.toQuery({
        mode: "latest",
        region: "West",
        category: "Furniture",
      }),
    ).toEqual({
      region: "West",
      category: "Furniture",
    });
  });

  it("maps exact date filters to the API date alias", () => {
    expect(
      DateFilterMapper.toQuery({
        mode: "exact",
        date: "2017-12-30",
      }),
    ).toEqual({
      region: undefined,
      category: undefined,
      date: "2017-12-30",
    });
  });

  it("maps date ranges to backend query parameter names", () => {
    expect(
      DateFilterMapper.toQuery({
        mode: "range",
        startDate: "2017-11-01",
        endDate: "2017-12-30",
      }),
    ).toEqual({
      region: undefined,
      category: undefined,
      start_date: "2017-11-01",
      end_date: "2017-12-30",
    });
  });
});
