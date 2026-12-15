import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pptxPath = path.join(rootDir, 'تنمية_الدافعية_لرفع_المستوى_التحصيلي.pptx');

const EMU_PER_INCH = 914400;
const ARABIC_RE = /[\u0600-\u06FF]/;

function check(name, pass, detail) {
  return { name, pass, detail };
}

async function main() {
  const results = [];

  const exists = fs.existsSync(pptxPath);
  const size = exists ? fs.statSync(pptxPath).size : 0;
  results.push(check('File exists & non-empty', exists && size > 10000, `${size} bytes`));
  if (!exists) {
    console.table(results);
    process.exit(1);
  }

  const buf = fs.readFileSync(pptxPath);
  const zip = await JSZip.loadAsync(buf);

  // Slide count
  const slideFiles = Object.keys(zip.files)
    .filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f))
    .sort((a, b) => {
      const na = parseInt(a.match(/\d+/)[0], 10);
      const nb = parseInt(b.match(/\d+/)[0], 10);
      return na - nb;
    });
  results.push(check('Slide count == 14', slideFiles.length === 14, `${slideFiles.length} slides`));

  // presentation.xml rtl="1"
  const presXml = await zip.file('ppt/presentation.xml')?.async('string');
  const presHasRtl = /<p:presentation[^>]*\brtl="1"/.test(presXml || '');
  results.push(check('presentation.xml rtl="1"', presHasRtl, presHasRtl ? 'Present' : 'Missing'));

  let totalArabicParas = 0;
  let rtlArabicParas = 0;
  let totalArabicRuns = 0;
  let validArabicRuns = 0;
  const outOfBounds = [];
  const brokenRefs = [];

  for (const slideFile of slideFiles) {
    const slideName = path.basename(slideFile);
    const xml = await zip.file(slideFile).async('string');

    // Check paragraphs with Arabic
    const paraMatches = xml.match(/<a:p\b[^>]*>[\s\S]*?<\/a:p>/g) || [];
    for (const p of paraMatches) {
      const texts = (p.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g) || []).join('');
      if (ARABIC_RE.test(texts)) {
        totalArabicParas++;
        if (/<a:pPr[^>]*\brtl="1"/.test(p)) {
          rtlArabicParas++;
        }
      }
    }

    // Check runs with Arabic
    const runMatches = xml.match(/<a:r\b[^>]*>[\s\S]*?<\/a:r>/g) || [];
    for (const r of runMatches) {
      const tMatch = r.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/);
      if (tMatch && ARABIC_RE.test(tMatch[1])) {
        totalArabicRuns++;
        const hasLang = /<a:rPr[^>]*\blang="ar-SA"/.test(r);
        const hasCs = /<a:cs[^>]*typeface="Segoe UI"/.test(r);
        if (hasLang && hasCs) {
          validArabicRuns++;
        }
      }
    }

    // Check bounding boxes of shapes and pics (<p:sp> and <p:pic>)
    const elemMatches = xml.match(/<p:(?:sp|pic)\b[\s\S]*?<\/p:(?:sp|pic)>/g) || [];
    for (const el of elemMatches) {
      const xfrmMatch = el.match(/<a:xfrm[^>]*>[\s\S]*?<\/a:xfrm>/);
      if (!xfrmMatch) continue;
      const offMatch = xfrmMatch[0].match(/<a:off\s+x="(-?\d+)"\s+y="(-?\d+)"/);
      const extMatch = xfrmMatch[0].match(/<a:ext\s+cx="(-?\d+)"\s+cy="(-?\d+)"/);
      if (offMatch && extMatch) {
        const x = parseInt(offMatch[1], 10) / EMU_PER_INCH;
        const y = parseInt(offMatch[2], 10) / EMU_PER_INCH;
        const w = parseInt(extMatch[1], 10) / EMU_PER_INCH;
        const h = parseInt(extMatch[2], 10) / EMU_PER_INCH;
        if (x < -0.01 || y < -0.01 || x + w > 13.34 || y + h > 7.51) {
          outOfBounds.push(`${slideName}: x=${x.toFixed(2)}, y=${y.toFixed(2)}, w=${w.toFixed(2)}, h=${h.toFixed(2)}`);
        }
      }
    }

    // Check image rIds resolve to ppt/media/*
    const relsPath = `ppt/slides/_rels/${slideName}.rels`;
    const relsXml = (await zip.file(relsPath)?.async('string')) || '';
    const blipIds = [...xml.matchAll(/r:embed="(rId\d+)"/g)].map((m) => m[1]);
    for (const rid of blipIds) {
      const relRegex = new RegExp(`Id="${rid}"[^>]*Target="([^"]+)"`);
      const relMatch = relsXml.match(relRegex);
      if (!relMatch) {
        brokenRefs.push(`${slideName}: missing ${rid} in rels`);
      } else {
        const target = relMatch[1].replace(/^\.\.\//, 'ppt/');
        if (!zip.file(target)) {
          brokenRefs.push(`${slideName}: missing target ${target}`);
        }
      }
    }
  }

  results.push(
    check(
      '100% Arabic paragraphs have rtl="1"',
      totalArabicParas > 0 && rtlArabicParas === totalArabicParas,
      `${rtlArabicParas}/${totalArabicParas}`
    )
  );
  results.push(
    check(
      '100% Arabic runs have lang="ar-SA" & cs="Segoe UI"',
      totalArabicRuns > 0 && validArabicRuns === totalArabicRuns,
      `${validArabicRuns}/${totalArabicRuns}`
    )
  );
  results.push(
    check(
      'All shapes/pics within 13.34x7.51 in bounds',
      outOfBounds.length === 0,
      outOfBounds.length === 0 ? 'All in bounds' : outOfBounds.join('; ')
    )
  );
  results.push(
    check(
      'All image rIds resolve in ppt/media/',
      brokenRefs.length === 0,
      brokenRefs.length === 0 ? 'All resolved' : brokenRefs.join('; ')
    )
  );

  for (const r of results) {
    console.log(`[${r.pass ? 'PASS' : 'FAIL'}] ${r.name} -> ${r.detail}`);
  }

  const allPassed = results.every((r) => r.pass);
  if (!allPassed) process.exit(1);
}

await main();
