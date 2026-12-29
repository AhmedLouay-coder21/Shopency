import { useEffect, useState } from "react";

export function useProduct(id) {
  const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "") ?? "";
  const [result, setResult] = useState({
    requestedId: null,
    product: null,
    error: null,
    notFound: false,
  });

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    async function loadProduct() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/products/${id}`, {
          signal: controller.signal,
        });
        if (response.status === 404) {
          setResult({ requestedId: id, product: null, error: null, notFound: true });
          return;
        }
        if (!response.ok) {
          throw new Error(`Product request failed with status ${response.status}.`);
        }

        const data = await response.json();
        setResult({ requestedId: id, product: data, error: null, notFound: false });
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setResult({
            requestedId: id,
            product: null,
            error: "Product could not be loaded. Please try again later.",
            notFound: false,
          });
        }
      }
    }

    loadProduct();
    return () => controller.abort();
  }, [id, apiBaseUrl]);

  const isLoading = result.requestedId !== id;

  return {
    product: isLoading ? null : result.product,
    error: isLoading ? null : result.error,
    notFound: isLoading ? false : result.notFound,
    isLoading,
  };
}
