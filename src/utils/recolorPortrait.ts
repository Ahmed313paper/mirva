export interface HslColor {
  h: number; // [0, 360]
  s: number; // [0, 1]
  l: number; // [0, 1]
}

const portraitRecolorCache = new Map<string, string>();

export function rgbToHsl(r: number, g: number, b: number): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return {h: 0, s: 0, l};
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  switch (max) {
    case rn:
      h = (gn - bn) / d + (gn < bn ? 6 : 0);
      break;
    case gn:
      h = (bn - rn) / d + 2;
      break;
    default:
      h = (rn - gn) / d + 4;
      break;
  }
  h *= 60;

  return {h, s, l};
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s <= 0) {
    const v = Math.round(Math.max(0, Math.min(1, l)) * 255);
    return [v, v, v];
  }

  const hueNorm = (((h % 360) + 360) % 360) / 360;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  const hue2rgb = (t: number): number => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  return [
    Math.round(hue2rgb(hueNorm + 1 / 3) * 255),
    Math.round(hue2rgb(hueNorm) * 255),
    Math.round(hue2rgb(hueNorm - 1 / 3) * 255),
  ];
}

export function hexToHsl(hex: string): HslColor {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const intVal = Number.parseInt(full, 16);
  const r = (intVal >> 16) & 255;
  const g = (intVal >> 8) & 255;
  const b = intVal & 255;
  return rgbToHsl(r, g, b);
}

/**
 * Recolors only MIVRA emerald/green pixels (`s > 0.12 && h >= 105 && h <= 195`)
 * toward `targetHsl`, preserving pure white, pure black, and faceted shading.
 */
export function recolorGreenPixel(
  r: number,
  g: number,
  b: number,
  targetHsl: HslColor
): [number, number, number] {
  const {h, s, l} = rgbToHsl(r, g, b);
  if (s <= 0.12 || h < 105 || h > 195) {
    return [r, g, b];
  }

  const newS = Math.min(1, s * (targetHsl.s / 0.95));
  const deltaL = l - 0.36;
  const newL = Math.max(0.05, Math.min(0.95, targetHsl.l + deltaL * 0.85));

  return hslToRgb(targetHsl.h, newS, newL);
}

export function recolorImageDataPixels(
  data: Uint8ClampedArray,
  targetHex: string
): Uint8ClampedArray {
  const targetHsl = hexToHsl(targetHex);
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a === 0) continue;
    const [nr, ng, nb] = recolorGreenPixel(data[i], data[i + 1], data[i + 2], targetHsl);
    data[i] = nr;
    data[i + 1] = ng;
    data[i + 2] = nb;
  }
  return data;
}

export function getCachedRecoloredPortrait(src: string, targetHex: string): string | undefined {
  return portraitRecolorCache.get(`${src}::${targetHex.toLowerCase()}`);
}

export async function generateRecoloredPortrait(src: string, targetHex: string): Promise<string> {
  const cacheKey = `${src}::${targetHex.toLowerCase()}`;
  const cached = portraitRecolorCache.get(cacheKey);
  if (cached) return cached;

  return new Promise<string>((resolve) => {
    if (typeof window === 'undefined' || typeof Image === 'undefined') {
      resolve(src);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxDim = 512;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const w = Math.max(1, Math.round((img.naturalWidth || maxDim) * scale));
        const h = Math.max(1, Math.round((img.naturalHeight || maxDim) * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', {willReadFrequently: true});
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        recolorImageDataPixels(imageData.data, targetHex);
        ctx.putImageData(imageData, 0, 0);

        const dataUrl = canvas.toDataURL('image/png');
        portraitRecolorCache.set(cacheKey, dataUrl);
        resolve(dataUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}
