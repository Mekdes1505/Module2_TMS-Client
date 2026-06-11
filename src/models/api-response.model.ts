import { Temporal } from "@js-temporal/polyfill";

// Generic API response wrapper
export type ApiResponse<T> =
  | { status: "loading" }
  | { status: "success"; data: T; fetchedAt: Temporal.Instant }
  | { status: "error"; message: string; statusCode: number };

// Render function with exhaustive switch
export function renderResponse<T>(
  response: ApiResponse<T>,
  formatter: (data: T) => string,
): string {
  switch (response.status) {
    case "loading":
      return "Loading...";
    case "success":
      return `Fetched at ${response.fetchedAt.toString()} → ${formatter(response.data)}`;
    case "error":
      return `Error ${response.statusCode}: ${response.message}`;
    default: {
      const _exhaustiveCheck: never = response;
      return _exhaustiveCheck;
    }
  }
}
