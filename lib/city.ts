// People living in a saved City of Code: 4 per house. Only houses that fit on the map without
// overlapping count, so an edited save cannot stack houses on one spot.
export function cityPeople(city: string | null): number {
  let blds: unknown;
  let size = 48; // the map was 48 wide at first and is 80 now; the saved terrain says which
  try {
    const save = JSON.parse(city ?? "");
    blds = save.b;
    if (save.t?.length === 80 * 80) size = 80;
  } catch {
    return 0;
  }
  if (!Array.isArray(blds)) return 0;

  const used = new Set<number>();
  let houses = 0;
  for (const b of blds) {
    const { t, x, y } = b ?? {};
    if (t !== "house" || !Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x > size - 2 || y > size - 2) continue;
    const cells = [y * size + x, y * size + x + 1, (y + 1) * size + x, (y + 1) * size + x + 1];
    if (cells.some((c) => used.has(c))) continue;
    cells.forEach((c) => used.add(c));
    houses++;
  }
  return houses * 4;
}
