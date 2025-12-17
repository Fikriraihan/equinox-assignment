export interface FetchParams {
  baseUrl: string;
  queryParams?: Record<string, string | number | boolean | undefined | null>;
  urlParams?: (string | number)[];
  options?: RequestInit;
}

export const apiCall = async <T>({
  baseUrl,
  queryParams,
  urlParams,
  options,
}: FetchParams): Promise<T> => {
  let urlString = baseUrl;

  if (urlParams?.length) {
    // Remove trailing slash from baseUrl if present to avoid double slashes
    const cleanBaseUrl = urlString.replace(/\/+$/, "");
    urlString = `${cleanBaseUrl}/${urlParams.join("/")}`;
  }

  // Check if it's a relative URL (doesn't start with http/https)
  // If it is, we might need to handle it differently or assume it's relative to the current origin if running in browser
  // But for new URL(), if it's relative, we need a base.
  // However, usually for API calls we might want to allow relative URLs for internal API routes.

  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    // If urlString is relative, use window.location.origin as base if available (client-side)
    // or a dummy base if we just want to construct the search params string.
    // But fetch handles relative URLs fine. The issue is URL() constructor.
    if (typeof window !== "undefined") {
      url = new URL(urlString, window.location.origin);
    } else {
      // Server-side relative URL handling might need a base URL env var
      // For now, let's assume if it fails it might be a relative path and we try with a dummy base to extract search params
      // then append them back? No, that's messy.
      // Let's assume absolute URLs for external APIs or properly formatted relative URLs that work with fetch.
      // But to use url.searchParams, we need a URL object.
      url = new URL(urlString, "http://localhost");
    }
  }

  if (queryParams) {
    Object.entries(queryParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  // If we used a dummy base for relative URL, we need to extract the path and query
  const finalUrl = urlString.startsWith("http")
    ? url.toString()
    : `${url.pathname}${url.search}`;

  const response = await fetch(finalUrl, options);

  if (!response.ok) {
    throw new Error(`API call failed: ${response.statusText}`);
  }

  return response.json();
};
