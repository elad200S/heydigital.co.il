export const mk = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

// Colours of the dye, taken from the reference: black, deep blue, cobalt, teal, peach, orange, crimson, black.
const STOPS: [number, [number, number, number]][] = [
  [0.0, [0, 0, 0]],
  [0.14, [6, 14, 92]],
  [0.28, [24, 64, 255]],
  [0.4, [20, 196, 205]],
  [0.5, [255, 214, 190]],
  [0.62, [255, 128, 46]],
  [0.76, [214, 18, 44]],
  [0.9, [60, 8, 60]],
  [1.0, [10, 4, 30]],
];
// The same colours without the black, for light backgrounds where black would read as a dirty smudge.
const STOPS_LIGHT: typeof STOPS = [
  [0.0, [38, 84, 255]],
  [0.2, [24, 200, 215]],
  [0.38, [255, 214, 190]],
  [0.55, [255, 136, 60]],
  [0.72, [232, 36, 70]],
  [0.86, [190, 60, 230]],
  [1.0, [38, 84, 255]],
];
const palette = (t: number, stops = STOPS): [number, number, number] => {
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const [t0, c0] = stops[i - 1];
      const [t1, c1] = stops[i];
      const k = (t - t0) / (t1 - t0);
      const e = k * k * (3 - 2 * k);
      return [c0[0] + (c1[0] - c0[0]) * e, c0[1] + (c1[1] - c0[1]) * e, c0[2] + (c1[2] - c0[2]) * e];
    }
  }
  return [0, 0, 0];
};

// A smooth marbled field: coordinates are bent by sine waves a few times, then run through the palette.
export const makeOil = (w: number, h: number, light = false) => {
  const c = mk(w, h);
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let u = (x / w) * 3.4;
      let v = (y / h) * 2.4;
      for (let k = 0; k < 3; k++) {
        u += 0.85 * Math.sin(v * 1.6 + k * 1.7);
        v += 0.85 * Math.sin(u * 1.3 + k * 2.3);
      }
      const f = 0.5 + 0.5 * Math.sin(u * 1.15 + v * 0.7);
      const [r, g, b] = palette(f, light ? STOPS_LIGHT : STOPS);
      const i = (y * w + x) * 4;
      img.data[i] = r;
      img.data[i + 1] = g;
      img.data[i + 2] = b;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
};

