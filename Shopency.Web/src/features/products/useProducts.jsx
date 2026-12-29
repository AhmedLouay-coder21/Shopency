import { useEffect, useState } from "react";

const cache = new Map();

export function useProducts(endpoint) {
  const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "") ?? "";
  const apiEndpoint = `${apiBaseUrl}${endpoint}`;
  const [result, setResult] = useState({
    endpoint: null,
    products: [],
    error: null,
  });
  const cached = cache.get(apiEndpoint);

  useEffect(() => {
    if (cache.has(apiEndpoint)) return;
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(apiEndpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Product request failed with status ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The product API returned an invalid response.");
        }

        cache.set(apiEndpoint, data);
        setResult({ endpoint, products: data, error: null });
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setResult({
            endpoint,
            products: [],
            error: "Products could not be loaded. Please try again later.",
          });
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [endpoint, apiEndpoint]);

  const isLoading = !cached && result.endpoint !== endpoint;

  return {
    products: cached ?? [],
    error: cached || isLoading ? null : result.error,
    isLoading,
  };
}
