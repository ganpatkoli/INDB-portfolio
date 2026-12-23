/** How many records sit under each status, for the filter buttons. */
export function countByStatus(items: ReadonlyArray<{ status: string }>): Record<string, number> {
  const counts: Record<string, number> = { all: items.length };
  for (const item of items) counts[item.status] = (counts[item.status] ?? 0) + 1;
  return counts;
}
