// People living in a saved City of Code: 4 per house. Only houses that fit on the 48x48 map without
// overlapping count, so an edited save cannot stack houses on one spot.
export function cityPeople(city: string | null): number {
  let blds: unknown;
  try {
    blds = JSON.parse(city ?? "").b;
  } catch {
    return 0;
  }
  if (!Array.isArray(blds)) return 0;

  const used = new Set<number>();
  let houses = 0;
  for (const b of blds) {
    const { t, x, y } = b ?? {};
    if (t !== "house" || !Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x > 46 || y > 46) continue;
    const cells = [y * 48 + x, y * 48 + x + 1, (y + 1) * 48 + x, (y + 1) * 48 + x + 1];
    if (cells.some((c) => used.has(c))) continue;
    cells.forEach((c) => used.add(c));
    houses++;
  }
  return houses * 4;
}
