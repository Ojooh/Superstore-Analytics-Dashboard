import { describe, expect, it, vi } from "vitest";
import { ApiClient } from "../../src/api/client";

describe("ApiClient", () => {
  it("passes query parameters and abort signals to fetch", async () => {
    const signal = new AbortController().signal;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    vi.stubGlobal("fetch", fetchMock);

    const client = new ApiClient("http://localhost:8000");

    await expect(
      client.get("/sales/kpis", { region: "West", category: "" }, signal),
    ).resolves.toEqual({ ok: true });

    const [url, options] = fetchMock.mock.calls[0];

    expect(url.toString()).toBe("http://localhost:8000/sales/kpis?region=West");
    expect(options).toEqual({ signal });

    vi.unstubAllGlobals();
  });

  it("raises a useful error for unsuccessful responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    const client = new ApiClient("http://localhost:8000");

    await expect(client.get("/sales/kpis")).rejects.toThrow(
      "Request failed with 500: /sales/kpis",
    );

    vi.unstubAllGlobals();
  });
});
