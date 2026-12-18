// All mounted sections share the same request. A reload fetches fresh data.
async function fetchStats() {
  const response = await fetch("/api/stats");
  if (!response.ok) throw new Error("Stats unavailable");
  const data = await response.json();
  if (!data || data.error) throw new Error("Stats unavailable");
  return data;
}

let request: ReturnType<typeof fetchStats> | undefined;

export function getStats() {
  return request ??= fetchStats();
}
