import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const webDir = path.join(rootDir, 'website');

const checks = [];
function addCheck(name, pass, detail) {
  checks.push({ name, pass, detail });
}

// 1. Check files exist & non-empty
const reqFiles = [
  'index.html',
  'dashboard.html',
  'data.js',
  'app.js',
  'dashboard.js',
  'libs/html2canvas.min.js',
  'libs/jspdf.umd.min.js',
];
for (const rel of reqFiles) {
  const full = path.join(webDir, rel);
  const ok = fs.existsSync(full) && fs.statSync(full).size > 1000;
  addCheck(`File ${rel} exists`, ok, ok ? `${fs.statSync(full).size} bytes` : 'Missing/empty');
}

// 2. Syntax check data.js, app.js & dashboard.js
for (const jsFile of ['data.js', 'app.js', 'dashboard.js']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(webDir, jsFile)], { stdio: 'pipe' });
    addCheck(`Syntax check ${jsFile}`, true, 'Valid JS');
  } catch (err) {
    addCheck(`Syntax check ${jsFile}`, false, err.message);
  }
}

// 3. Load data.js in VM & verify 57 items, 12 quick items, 285 max score, Page 49 boundaries
const dataCode = fs.readFileSync(path.join(webDir, 'data.js'), 'utf8');
const ctx = { window: {}, globalThis: {} };
vm.createContext(ctx);
vm.runInContext(dataCode, ctx);
const D = ctx.window.MOE_SCALE_DATA;

addCheck('57 items present', D.ITEMS_57.length === 57, `${D.ITEMS_57.length} items`);
const seqIdsOk = D.ITEMS_57.every((it, idx) => it.id === idx + 1);
addCheck('Sequential IDs 1..57', seqIdsOk, seqIdsOk ? '1..57 sequential' : 'ID mismatch');

const quickItems = D.getItemsByMode('quick');
const quickFactors = new Set(quickItems.map((it) => it.factor));
addCheck(
  '12 quick items covering 6 factors',
  quickItems.length === 12 && quickFactors.size === 6,
  `${quickItems.length} items, ${quickFactors.size} factors`
);

const maxSum = D.FACTORS.reduce((acc, f) => acc + f.maxScore, 0);
addCheck('Factor max scores sum to 285', maxSum === 285, `Sum = ${maxSum}`);

const fullBounds = [
  [57, 'ضعيف جداً'],
  [102, 'ضعيف جداً'],
  [103, 'ضعيف'],
  [148, 'ضعيف'],
  [149, 'متوسط'],
  [194, 'متوسط'],
  [195, 'مرتفع'],
  [240, 'مرتفع'],
  [241, 'مرتفع جداً'],
  [285, 'مرتفع جداً'],
];
const fullPass = fullBounds.every(([s, expected]) => D.classifyScore(s, 'full').label === expected);
addCheck('Full mode Page 49 boundaries (57..285)', fullPass, fullPass ? 'All 10 boundaries match' : 'Mismatch');

const quickBounds = [
  [12, 'ضعيف جداً'],
  [21, 'ضعيف جداً'],
  [22, 'ضعيف'],
  [31, 'ضعيف'],
  [32, 'متوسط'],
  [40, 'متوسط'],
  [41, 'مرتفع'],
  [50, 'مرتفع'],
  [51, 'مرتفع جداً'],
  [60, 'مرتفع جداً'],
];
const quickPass = quickBounds.every(([s, expected]) => D.classifyScore(s, 'quick').label === expected);
addCheck('Quick mode boundaries (12..60)', quickPass, quickPass ? 'All 10 boundaries match' : 'Mismatch');

// 4. Verify updated UI requirements across website/index.html & docs/index.html
const docsDir = path.join(rootDir, 'docs');
for (const dirLabel of ['website', 'docs']) {
  const dirPath = dirLabel === 'website' ? webDir : docsDir;
  const htmlTxt = fs.readFileSync(path.join(dirPath, 'index.html'), 'utf8');
  const hasFooter = htmlTxt.includes('الموجه الطلابي : أحمد إبراهيم الريزان');
  const hasFont = htmlTxt.includes('Helvetica Neue W23 for SKY');
  const noQuick = !htmlTxt.includes('الاختبار السريع');
  const noDemoBtn = !htmlTxt.includes('تعبئة تجريبية');
  const optionalName = !htmlTxt.includes('id="student-name" type="text" placeholder="مثال: خالد بن عبدالله القحطاني" required');
  addCheck(`${dirLabel}/index.html footer & MoE font`, hasFooter && hasFont, hasFooter && hasFont ? 'Verified' : 'Missing footer/font');
  addCheck(`${dirLabel}/index.html optional name & no quick/demo`, noQuick && noDemoBtn && optionalName, noQuick && noDemoBtn && optionalName ? 'Verified' : 'Unexpected quick/demo/required');
  const dashOk = fs.existsSync(path.join(dirPath, 'dashboard.html')) && fs.existsSync(path.join(dirPath, 'dashboard.js'));
  addCheck(`${dirLabel}/dashboard.html & dashboard.js exist`, dashOk, dashOk ? 'Verified' : 'Missing');
}

for (const c of checks) {
  console.log(`[${c.pass ? 'PASS' : 'FAIL'}] ${c.name} -> ${c.detail}`);
}
if (!checks.every((c) => c.pass)) process.exit(1);
