/**
 * Značka „X" z loga Nexari, převedená z originálního loga (public/logo/nexari-wordmark.png)
 * na vektorové polygony. Používá se všude, kde se ukazuje samotné X: favicon,
 * Apple ikona, sdílecí obrázek, stránka 404.
 */
export const X_COLOR = "#7DF2E1";
export const X_BG = "#003249";

/** Rozměry vykreslované oblasti v souřadnicích polygonů. */
export const X_BOX = { x: 226, y: 6.2, width: 170.5, height: 159.8 };
export const X_VIEWBOX = `${X_BOX.x} ${X_BOX.y} ${X_BOX.width} ${X_BOX.height}`;
export const X_ASPECT = X_BOX.width / X_BOX.height;

export const X_POLYGONS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [[228.5, 6.2], [269.6, 6.2], [334.0, 84.5], [265.4, 166.0], [226.0, 166.0], [292.5, 86.0]],
  [[395.8, 6.2], [357.5, 6.2], [320.9, 49.5], [340.4, 72.9]],
  [[396.5, 166.0], [341.2, 97.2], [320.4, 121.1], [357.3, 166.0]],
];

export const X_POINTS: readonly string[] = X_POLYGONS.map((poly) => poly.map(([x, y]) => `${x},${y}`).join(" "));
