export class ApiClient {
  public constructor(
    private readonly baseUrl: string = ApiClient.resolveBaseUrl(),
  ) {}

  private static resolveBaseUrl(): string {
    const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;

    if (configuredBaseUrl) {
      return configuredBaseUrl;
    }

    if (
      typeof window !== "undefined" &&
      (
        window.location.origin.includes("localhost") ||
        window.location.origin.includes("127.0.0.1")
      )
    ) {
      return "http://localhost:8000";
    }

    else if (typeof window !== "undefined") {
      return window.location.origin;
    }

    return "http://localhost:8000";
  }

  public async get<TResponse>(
    path: string,
    query: Record<string, string | undefined> = {},
    signal?: AbortSignal,
  ): Promise<TResponse> {
    const url = new URL(path, this.baseUrl);

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, value);
      }
    });

    const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new Error(`Request failed with ${response.status}: ${url.pathname}`);
    }

    return response.json() as Promise<TResponse>;
  }
}
