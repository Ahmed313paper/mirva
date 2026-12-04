import assert from 'node:assert/strict';
import test from 'node:test';
import {
  hexToHsl,
  hslToRgb,
  recolorGreenPixel,
  recolorImageDataPixels,
  rgbToHsl,
} from './recolorPortrait';

test('preserves pure white, pure black, and grayscale pixels when recoloring', () => {
  const goldHsl = hexToHsl('#FFB800');
  assert.deepEqual(recolorGreenPixel(255, 255, 255, goldHsl), [255, 255, 255]);
  assert.deepEqual(recolorGreenPixel(0, 0, 0, goldHsl), [0, 0, 0]);
  assert.deepEqual(recolorGreenPixel(215, 215, 215, goldHsl), [215, 215, 215]);
});

test('recolors MIVRA emerald pixels accurately to Solar-Gold (#FFB800) and Electric Blue (#2563EB)', () => {
  const goldHsl = hexToHsl('#FFB800');
  const [gr, gg, gb] = recolorGreenPixel(0, 184, 124, goldHsl);
  const goldOut = rgbToHsl(gr, gg, gb);
  assert.ok(goldOut.h >= 35 && goldOut.h <= 50, `expected gold hue, got ${goldOut.h}`);
  assert.ok(goldOut.s > 0.9, `expected saturated gold, got ${goldOut.s}`);
  assert.ok(gr > 240 && gg > 165 && gb < 20, `expected warm gold RGB, got [${gr},${gg},${gb}]`);

  const blueHsl = hexToHsl('#2563EB');
  const [br, bg, bb] = recolorGreenPixel(0, 184, 124, blueHsl);
  const blueOut = rgbToHsl(br, bg, bb);
  assert.ok(blueOut.h >= 210 && blueOut.h <= 232, `expected blue hue, got ${blueOut.h}`);
  assert.ok(bb > 210 && br < 80, `expected vibrant electric blue RGB, got [${br},${bg},${bb}]`);
});

test('preserves faceted lightness hierarchy on darker and brighter emerald shades', () => {
  const goldHsl = hexToHsl('#FFB800');
  const darkFacet = recolorGreenPixel(0, 110, 72, goldHsl);
  const brightFacet = recolorGreenPixel(40, 225, 160, goldHsl);
  const darkL = rgbToHsl(...darkFacet).l;
  const brightL = rgbToHsl(...brightFacet).l;
  assert.ok(brightL > darkL + 0.1, `expected brightL (${brightL}) > darkL (${darkL})`);
});

test('recolorImageDataPixels skips transparent pixels and handles roundtrip HSL', () => {
  const buf = new Uint8ClampedArray([
    0, 184, 124, 255, // emerald -> gold
    255, 255, 255, 255, // white -> untouched
    0, 184, 124, 0, // transparent -> untouched
  ]);
  recolorImageDataPixels(buf, '#FFB800');
  assert.ok(buf[0] > 235 && buf[1] > 165 && buf[2] < 20);
  assert.deepEqual(Array.from(buf.slice(4, 8)), [255, 255, 255, 255]);
  assert.deepEqual(Array.from(buf.slice(8, 12)), [0, 184, 124, 0]);
  assert.deepEqual(hslToRgb(0, 0, 0.5), [128, 128, 128]);
});
