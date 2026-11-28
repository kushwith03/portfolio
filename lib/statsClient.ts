let cachedPromise: Promise<unknown> | null = null;

/**
 * Deduplicates concurrent /api/stats requests on initial page mount across
 * EngineeringStats and Footer, while allowing explicit manual refreshes.
 */
export function fetchPortfolioStats(forceRefresh = false): Promise<unknown> {
  if (!forceRefresh && cachedPromise) {
    return cachedPromise;
  }

  const req = fetch("/api/stats").then((res) => {
    if (!res.ok) throw new Error(`Stats HTTP ${res.status}`);
    return res.json();
  });

  cachedPromise = req.catch((err) => {
    cachedPromise = null;
    throw err;
  });

  return cachedPromise;
}
