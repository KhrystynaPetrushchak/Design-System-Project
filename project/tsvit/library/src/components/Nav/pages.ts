/** Page numbers to show. A gap is null. Always first, last, current and its neighbours. */
export function visiblePages(page: number, count: number): (number | null)[] {
  if (count <= 5) return Array.from({ length: count }, (_, index) => index + 1);
  const start = Math.max(2, Math.min(page - 1, count - 3));
  const middle = [start, start + 1, start + 2].filter((n) => n < count);
  return [
    1,
    ...(start > 2 ? [null] : []),
    ...middle,
    ...(start + 2 < count - 1 ? [null] : []),
    count,
  ];
}
