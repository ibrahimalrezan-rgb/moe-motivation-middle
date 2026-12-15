import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mupdf from 'mupdf';
import { PNG } from 'pngjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  return [
    Math.round(lerp(c1[0], c2[0], t)),
    Math.round(lerp(c1[1], c2[1], t)),
    Math.round(lerp(c1[2], c2[2], t)),
  ];
}

function multiStopRgb(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= stops[0].pos) return stops[0].rgb;
  if (clamped >= stops[stops.length - 1].pos) return stops[stops.length - 1].rgb;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (clamped >= a.pos && clamped <= b.pos) {
      const localT = (clamped - a.pos) / (b.pos - a.pos);
      return lerpRgb(a.rgb, b.rgb, localT);
    }
  }
  return stops[0].rgb;
}

async function savePng(png, outPath) {
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(outPath);
    png.pack().pipe(stream);
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

async function extractMoeLogos() {
  const pdfPath = path.join(assetsDir, 'brand_guide.pdf');
  const pdfBuf = fs.readFileSync(pdfPath);
  const doc = mupdf.Document.openDocument(pdfBuf, 'application/pdf');
  const page = doc.loadPage(10); // Page 11 ("الشعار / Logo")
  const scale = 2.5;
  const pixmap = page.toPixmap(mupdf.Matrix.scale(scale, scale), mupdf.ColorSpace.DeviceRGB, false);

  const width = pixmap.getWidth();
  const height = pixmap.getHeight();
  const pixels = pixmap.getPixels();
  const n = pixmap.getNumberOfComponents(); // 3 for RGB

  const roiX0 = Math.floor(450 * scale);
  const roiX1 = Math.floor(940 * scale);
  const roiY0 = Math.floor(350 * scale);
  const roiY1 = Math.floor(740 * scale);

  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;

  for (let y = roiY0; y < roiY1; y++) {
    for (let x = roiX0; x < roiX1; x++) {
      const idx = (y * width + x) * n;
      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];
      if (r < 242 || g < 242 || b < 242) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (minX >= maxX || minY >= maxY) {
    throw new Error('Could not locate MoE logo bounding box on page 11.');
  }

  const pad = 16;
  const cropX0 = Math.max(0, minX - pad);
  const cropY0 = Math.max(0, minY - pad);
  const cropX1 = Math.min(width - 1, maxX + pad);
  const cropY1 = Math.min(height - 1, maxY + pad);
  const cropW = cropX1 - cropX0 + 1;
  const cropH = cropY1 - cropY0 + 1;

  const colorPng = new PNG({ width: cropW, height: cropH });
  const whitePng = new PNG({ width: cropW, height: cropH });

  for (let y = 0; y < cropH; y++) {
    for (let x = 0; x < cropW; x++) {
      const srcIdx = ((cropY0 + y) * width + (cropX0 + x)) * n;
      const r = pixels[srcIdx];
      const g = pixels[srcIdx + 1];
      const b = pixels[srcIdx + 2];

      const minC = Math.min(r, g, b);
      let alpha = 0;
      if (minC < 246) {
        const rawA = (255 - minC) / 255;
        alpha = Math.max(0, Math.min(1, rawA * 1.4));
      }

      const dstIdx = (y * cropW + x) * 4;
      const alphaByte = Math.round(alpha * 255);

      if (alphaByte === 0) {
        colorPng.data[dstIdx] = 0;
        colorPng.data[dstIdx + 1] = 0;
        colorPng.data[dstIdx + 2] = 0;
        colorPng.data[dstIdx + 3] = 0;

        whitePng.data[dstIdx] = 255;
        whitePng.data[dstIdx + 1] = 255;
        whitePng.data[dstIdx + 2] = 255;
        whitePng.data[dstIdx + 3] = 0;
      } else {
        const ur = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alpha)) / alpha)));
        const ug = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alpha)) / alpha)));
        const ub = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alpha)) / alpha)));

        colorPng.data[dstIdx] = ur;
        colorPng.data[dstIdx + 1] = ug;
        colorPng.data[dstIdx + 2] = ub;
        colorPng.data[dstIdx + 3] = alphaByte;

        whitePng.data[dstIdx] = 255;
        whitePng.data[dstIdx + 1] = 255;
        whitePng.data[dstIdx + 2] = 255;
        whitePng.data[dstIdx + 3] = alphaByte;
      }
    }
  }

  await savePng(colorPng, path.join(assetsDir, 'moe_logo_color.png'));
  await savePng(whitePng, path.join(assetsDir, 'moe_logo_white.png'));

  console.log(`Extracted logo dimensions: ${cropW}x${cropH} (aspect=${(cropW / cropH).toFixed(4)})`);
}

async function generateGradients() {
  // 1. Horizontal MoE gradient bar (1600x24) — v1.4 exact palette (#4D7DB3 -> #3CB5B1 -> #4BA46E)
  const barW = 1600;
  const barH = 24;
  const barPng = new PNG({ width: barW, height: barH });
  const barStops = [
    { pos: 0.0, rgb: hexToRgb('#4D7DB3') },
    { pos: 0.5, rgb: hexToRgb('#3CB5B1') },
    { pos: 1.0, rgb: hexToRgb('#4BA46E') },
  ];
  for (let x = 0; x < barW; x++) {
    const rgb = multiStopRgb(barStops, x / (barW - 1));
    for (let y = 0; y < barH; y++) {
      const idx = (y * barW + x) * 4;
      barPng.data[idx] = rgb[0];
      barPng.data[idx + 1] = rgb[1];
      barPng.data[idx + 2] = rgb[2];
      barPng.data[idx + 3] = 255;
    }
  }
  await savePng(barPng, path.join(assetsDir, 'grad_bar.png'));

  // 2. Dark Card Diagonal Gradient (1200x400) — #1D2739 -> #4D7DB3 -> #4BA46E
  const cardW = 1200;
  const cardH = 400;
  const cardPng = new PNG({ width: cardW, height: cardH });
  const cardStops = [
    { pos: 0.0, rgb: hexToRgb('#1D2739') },
    { pos: 0.58, rgb: hexToRgb('#4D7DB3') },
    { pos: 1.0, rgb: hexToRgb('#4BA46E') },
  ];
  for (let y = 0; y < cardH; y++) {
    for (let x = 0; x < cardW; x++) {
      const t = (x / cardW) * 0.7 + (y / cardH) * 0.3;
      const rgb = multiStopRgb(cardStops, t);
      const idx = (y * cardW + x) * 4;
      cardPng.data[idx] = rgb[0];
      cardPng.data[idx + 1] = rgb[1];
      cardPng.data[idx + 2] = rgb[2];
      cardPng.data[idx + 3] = 255;
    }
  }
  await savePng(cardPng, path.join(assetsDir, 'dark_card_grad.png'));

  // 3. Executive Cover/Closing Background (1920x1080) — #1D2739 base
  const covW = 1920;
  const covH = 1080;
  const covPng = new PNG({ width: covW, height: covH });
  const navy = hexToRgb('#1D2739');
  const deepNavy = hexToRgb('#121A28');
  const turquoise = hexToRgb('#3CB5B1');
  const emerald = hexToRgb('#4BA46E');
  const blue = hexToRgb('#4D7DB3');

  for (let y = 0; y < covH; y++) {
    for (let x = 0; x < covW; x++) {
      const nx = x / covW;
      const ny = y / covH;

      let base = lerpRgb(navy, deepNavy, ny * 0.65 + nx * 0.25);

      const d1 = Math.hypot((nx - 0.88) * 1.1, (ny - 0.14) * 0.9);
      const g1 = Math.max(0, 1 - d1 / 0.62) ** 2 * 0.22;
      base = lerpRgb(base, turquoise, g1);

      const d2 = Math.hypot((nx - 0.12) * 1.0, (ny - 0.88) * 0.9);
      const g2 = Math.max(0, 1 - d2 / 0.65) ** 2 * 0.24;
      base = lerpRgb(base, emerald, g2);

      const d3 = Math.hypot((nx - 0.5) * 0.9, (ny - 0.5) * 1.2);
      const g3 = Math.max(0, 1 - d3 / 0.55) ** 2 * 0.08;
      base = lerpRgb(base, blue, g3);

      const idx = (y * covW + x) * 4;
      covPng.data[idx] = base[0];
      covPng.data[idx + 1] = base[1];
      covPng.data[idx + 2] = base[2];
      covPng.data[idx + 3] = 255;
    }
  }

  function drawDot(cx, cy, radius, rgb, opacity) {
    const x0 = Math.max(0, Math.floor(cx - radius - 1));
    const x1 = Math.min(covW - 1, Math.ceil(cx + radius + 1));
    const y0 = Math.max(0, Math.floor(cy - radius - 1));
    const y1 = Math.min(covH - 1, Math.ceil(cy + radius + 1));
    for (let py = y0; py <= y1; py++) {
      for (let px = x0; px <= x1; px++) {
        const dist = Math.hypot(px - cx, py - cy);
        if (dist <= radius + 0.8) {
          const aa = Math.max(0, Math.min(1, radius + 0.8 - dist));
          const a = opacity * aa;
          const idx = (py * covW + px) * 4;
          covPng.data[idx] = Math.round(lerp(covPng.data[idx], rgb[0], a));
          covPng.data[idx + 1] = Math.round(lerp(covPng.data[idx + 1], rgb[1], a));
          covPng.data[idx + 2] = Math.round(lerp(covPng.data[idx + 2], rgb[2], a));
        }
      }
    }
  }

  // Bottom-left gentle dot wave
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 12; col++) {
      const cx = 70 + col * 36;
      const wave = Math.sin(col * 0.45) * 26;
      const cy = covH - 180 + row * 28 + wave;
      const r = 4.5 + (4 - row) * 0.6;
      const alpha = 0.07 + (1 - col / 12) * 0.09;
      drawDot(cx, cy, r, [138, 211, 208], alpha);
    }
  }

  // Top-right gentle dot wave
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      const cx = covW - 70 - col * 34;
      const wave = Math.cos(col * 0.45) * 20;
      const cy = 90 + row * 26 + wave;
      const r = 4 + (3 - row) * 0.5;
      const alpha = 0.06 + (1 - col / 10) * 0.08;
      drawDot(cx, cy, r, [75, 164, 110], alpha);
    }
  }

  await savePng(covPng, path.join(assetsDir, 'cover_bg.png'));
  console.log('Generated v1.4 gradient assets successfully.');
}

await extractMoeLogos();
await generateGradients();
