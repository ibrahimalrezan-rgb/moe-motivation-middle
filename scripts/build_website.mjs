import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const outPath = path.join(rootDir, 'website', 'index.html');

function toDataUri(file) {
  const buf = fs.readFileSync(path.join(assetsDir, file));
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const LOGO_COLOR = toDataUri('moe_logo_color.png');
const LOGO_WHITE = toDataUri('moe_logo_white.png');
const GRAD_BAR = toDataUri('grad_bar.png');
const COVER_BG = toDataUri('cover_bg.png');

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>مقياس الدافعية للتعلّم — المرحلة المتوسطة | وزارة التعليم</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  @font-face {
    font-family: 'Helvetica Neue W23 for SKY';
    src: local('Helvetica Neue W23 for SKY'),
         local('HelveticaNeueW23forSKY-Reg'),
         url('./fonts/HelveticaNeueW23forSKY-Reg.woff2') format('woff2'),
         url('./fonts/HelveticaNeueW23forSKY-Reg.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Helvetica Neue W23 for SKY';
    src: local('Helvetica Neue W23 for SKY Bold'),
         local('HelveticaNeueW23forSKY-Bd'),
         url('./fonts/HelveticaNeueW23forSKY-Bd.woff2') format('woff2'),
         url('./fonts/HelveticaNeueW23forSKY-Bd.ttf') format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }

  :root {
    --navy: #1D2739;
    --green: #4BA46E;
    --blue: #4D7DB3;
    --turq: #3CB5B1;
    --turq-light: #8AD3D0;
    --turq-tint: #D8F0EF;
    --gold: #BEB39A;
    --gold-tint: #F2F0EB;
    --purple: #7B57EA;
    --bg: #F4F7FA;
    --card: #FFFFFF;
    --border: #DCE4EC;
    --text-body: #334155;
    --text-muted: #64748B;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body {
    overflow-x: hidden;
    max-width: 100%;
  }

  body {
    font-family: 'Helvetica Neue W23 for SKY', 'HelveticaNeueW23forSKY', 'IBM Plex Sans Arabic', Arial, sans-serif;
    background: var(--bg);
    color: var(--navy);
    line-height: 1.6;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .top-grad-strip {
    height: 7px;
    width: 100%;
    background: url("${GRAD_BAR}") center/100% 100% no-repeat;
  }

  /* Header */
  .site-header {
    background: #FFFFFF;
    border-bottom: 1.5px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 40;
  }
  .header-inner {
    max-width: 1080px;
    margin: 0 auto;
    padding: 12px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .brand-title {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .brand-sub {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--turq);
  }
  .brand-main {
    font-size: 20px;
    font-weight: 700;
    color: var(--navy);
  }
  .header-logo {
    height: 54px;
    width: auto;
    object-fit: contain;
    flex-shrink: 0;
  }

  /* Main Container */
  .container {
    max-width: 1040px;
    width: 100%;
    margin: 0 auto;
    padding: 24px 18px 48px 18px;
    flex: 1;
    min-width: 0;
  }

  .screen { display: none; }
  .screen.active { display: block; }

  .card {
    background: var(--card);
    border: 1.5px solid var(--border);
    border-radius: 14px;
    box-shadow: 0 6px 22px rgba(29,39,57,0.05);
    min-width: 0;
  }

  /* Hero Banner */
  .welcome-hero {
    background: var(--navy) url("${COVER_BG}") center/cover no-repeat;
    color: #FFFFFF;
    border-radius: 16px;
    padding: 32px 28px;
    margin-bottom: 22px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
  }
  .hero-badge {
    display: inline-block;
    background: rgba(60,181,177,0.18);
    border: 1px solid var(--turq);
    color: var(--turq-light);
    padding: 4px 14px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 10px;
  }
  .welcome-hero h1 {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .welcome-hero p {
    font-size: 15.5px;
    color: #D8E6F0;
    max-width: 640px;
  }
  .hero-logo {
    height: 92px;
    width: auto;
  }

  /* Form Grid */
  .form-card { padding: 26px; }
  .section-heading {
    font-size: 18px;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .section-heading::before {
    content: "";
    display: inline-block;
    width: 6px;
    height: 22px;
    border-radius: 4px;
    background: linear-gradient(180deg, var(--blue), var(--green));
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    margin-bottom: 20px;
  }
  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .field.full { grid-column: 1 / -1; }
  .field label {
    font-size: 14px;
    font-weight: 700;
    color: var(--navy);
  }
  .field input, .field select {
    padding: 11px 14px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: inherit;
    font-size: 15px;
    color: var(--navy);
    background: #FAFBFD;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }
  .field input:focus, .field select:focus {
    outline: none;
    border-color: var(--turq);
    background: #FFFFFF;
    box-shadow: 0 0 0 3px rgba(60,181,177,0.16);
  }

  details.extra-fields {
    background: #F8FAFC;
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 12px 16px;
    margin-bottom: 22px;
  }
  details.extra-fields summary {
    cursor: pointer;
    font-size: 14px;
    font-weight: 700;
    color: var(--blue);
  }
  details.extra-fields .form-grid {
    margin-top: 14px;
    margin-bottom: 4px;
  }

  /* Mode Cards */
  .mode-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 22px;
  }
  .mode-card {
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 18px;
    cursor: pointer;
    transition: all 0.16s ease;
    background: #FAFBFD;
    position: relative;
  }
  .mode-card:hover {
    border-color: var(--blue);
    transform: translateY(-2px);
  }
  .mode-card.selected {
    border-color: var(--green);
    background: #E8F5ED;
    box-shadow: 0 6px 18px rgba(75,164,110,0.14);
  }
  .mode-pill {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 999px;
    margin-bottom: 8px;
    color: #fff;
  }
  .mode-card h3 { font-size: 17px; margin-bottom: 4px; color: var(--navy); }
  .mode-card p { font-size: 13.5px; color: var(--text-body); }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    font-family: inherit;
    font-size: 15.5px;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.14s ease, opacity 0.14s ease, box-shadow 0.14s ease;
  }
  .btn:hover:not(:disabled) { transform: translateY(-1px); }
  .btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .btn-primary {
    background: linear-gradient(135deg, var(--blue), var(--green));
    color: #FFFFFF;
    box-shadow: 0 6px 18px rgba(77,125,179,0.28);
  }
  .btn-navy { background: var(--navy); color: #FFFFFF; }
  .btn-turq { background: var(--turq); color: #FFFFFF; }
  .btn-green { background: var(--green); color: #FFFFFF; }
  .btn-outline {
    background: #FFFFFF;
    color: var(--navy);
    border: 1.5px solid var(--border);
  }
  .btn-link {
    background: transparent;
    color: var(--blue);
    font-size: 14px;
    padding: 8px 12px;
    text-decoration: underline;
  }

  .alert-error {
    display: none;
    background: #FEF2F2;
    border: 1.5px solid #EF4444;
    color: #B91C1C;
    padding: 10px 16px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  /* Quiz Screen */
  .sticky-progress {
    background: #FFFFFF;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    padding: 14px 18px;
    margin-bottom: 16px;
  }
  .prog-top {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .prog-track {
    height: 10px;
    background: #E2E8F0;
    border-radius: 999px;
    overflow: hidden;
  }
  .prog-fill {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, var(--blue), var(--turq), var(--green));
    transition: width 0.25s ease;
  }

  .tabs-bar {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 12px;
  }
  .factor-tab {
    border: 1.5px solid var(--border);
    background: #F8FAFC;
    color: var(--text-body);
    padding: 6px 12px;
    border-radius: 999px;
    font-family: inherit;
    font-size: 12.5px;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .factor-tab small {
    background: rgba(29,39,57,0.08);
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 11px;
    direction: ltr;
  }
  .factor-tab.active {
    background: var(--navy);
    color: #FFFFFF;
    border-color: var(--navy);
  }
  .factor-tab.active small { background: rgba(255,255,255,0.2); color: #fff; }
  .factor-tab.done:not(.active) {
    background: #E8F5ED;
    border-color: var(--green);
    color: var(--navy);
  }

  .factor-banner {
    background: #FFFFFF;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    padding: 18px 22px;
    margin-bottom: 16px;
  }
  .factor-badge {
    display: inline-block;
    color: #FFFFFF;
    padding: 3px 12px;
    border-radius: 999px;
    font-size: 12.5px;
    font-weight: 700;
    margin-bottom: 6px;
  }
  .factor-banner h2 { font-size: 20px; color: var(--navy); margin-bottom: 4px; }
  .factor-banner p { font-size: 14px; color: var(--text-muted); }

  .q-list { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
  .q-card {
    background: #FFFFFF;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    padding: 18px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .q-card.unanswered {
    border-color: #EF4444;
    background: #FEF2F2;
    box-shadow: 0 0 0 2px rgba(239,68,68,0.18);
  }
  .q-head {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 14px;
  }
  .q-num {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    color: #FFFFFF;
    font-weight: 700;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .q-sub {
    font-size: 12px;
    font-weight: 700;
    color: var(--turq);
    display: block;
    margin-bottom: 2px;
  }
  .q-text {
    font-size: 16px;
    font-weight: 700;
    color: var(--navy);
  }

  .likert-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  .likert-btn {
    border: 1.5px solid var(--border);
    background: #F8FAFC;
    border-radius: 10px;
    padding: 10px 6px;
    cursor: pointer;
    font-family: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    transition: all 0.14s ease;
  }
  .likert-btn:hover { border-color: var(--turq); background: var(--turq-tint); }
  .likert-score {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #E2E8F0;
    color: var(--navy);
    font-weight: 700;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .likert-label {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--text-body);
    text-align: center;
  }
  .likert-btn.selected {
    background: var(--navy);
    border-color: var(--navy);
    box-shadow: 0 4px 12px rgba(29,39,57,0.2);
  }
  .likert-btn.selected .likert-score {
    background: var(--green);
    color: #FFFFFF;
  }
  .likert-btn.selected .likert-label { color: #FFFFFF; }

  .quiz-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* Results Dashboard */
  .res-hero {
    padding: 26px;
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 24px;
    align-items: center;
    margin-bottom: 20px;
  }
  .res-hero > div { min-width: 0; }
  .ring-wrap {
    position: relative;
    width: 170px;
    height: 170px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ring-svg {
    transform: rotate(-90deg);
    width: 170px;
    height: 170px;
  }
  .ring-bg { fill: none; stroke: #E2E8F0; stroke-width: 14; }
  .ring-fg { fill: none; stroke: var(--green); stroke-width: 14; stroke-linecap: round; transition: stroke-dashoffset 0.6s ease; }
  .ring-center {
    position: absolute;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .ring-num { font-size: 32px; font-weight: 700; color: var(--navy); line-height: 1.1; }
  .ring-max { font-size: 13px; color: var(--text-muted); font-weight: 700; }
  .ring-pct { font-size: 14px; font-weight: 700; color: var(--turq); margin-top: 2px; }

  .tier-badge {
    display: inline-block;
    padding: 6px 18px;
    border-radius: 999px;
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 8px;
  }
  .counselor-alert {
    display: none;
    margin-top: 12px;
    background: #FEF3C7;
    border: 1.5px solid #D97706;
    color: #92400E;
    padding: 10px 14px;
    border-radius: 10px;
    font-size: 13.5px;
    font-weight: 700;
    align-items: center;
    gap: 10px;
  }

  .sync-banner {
    display: none;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    padding: 12px 18px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 16px;
    border: 1.5px solid var(--border);
  }
  .sync-banner.pending { background: #EBF2F9; border-color: var(--blue); color: var(--navy); }
  .sync-banner.success { background: #E8F5ED; border-color: var(--green); color: #166534; }
  .sync-banner.error { background: #FEF2F2; border-color: #EF4444; color: #991B1B; }
  .sync-banner.info { background: #F8FAFC; border-color: var(--border); color: var(--text-muted); }

  .actions-bar {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 20px;
  }

  .res-grid-2 {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 20px;
    margin-bottom: 20px;
  }
  .panel { padding: 22px; }

  .factor-res-row { margin-bottom: 14px; }
  .factor-res-row:last-child { margin-bottom: 0; }
  .factor-res-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
    font-size: 14px;
  }
  .factor-res-name { font-weight: 700; color: var(--navy); }
  .factor-res-vals { display: flex; align-items: center; gap: 8px; }
  .status-pill {
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 11.5px;
    font-weight: 700;
  }
  .bar-track {
    height: 11px;
    background: #E2E8F0;
    border-radius: 999px;
    overflow: hidden;
  }
  .bar-fill { height: 100%; border-radius: 999px; transition: width 0.5s ease; }

  .insight-item {
    border-radius: 10px;
    padding: 12px 14px;
    margin-bottom: 10px;
    font-size: 13.5px;
  }
  .insight-item.strength { background: #E8F5ED; border-right: 4px solid var(--green); }
  .insight-item.tip { background: #EBF2F9; border-right: 4px solid var(--blue); }
  .insight-item strong { display: block; margin-bottom: 3px; color: var(--navy); }
  .insight-item p { color: var(--text-body); }

  /* Modal */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(29,39,57,0.65);
    backdrop-filter: blur(4px);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 100;
  }
  .modal-backdrop.open { display: flex; }
  .modal-box {
    background: #FFFFFF;
    border-radius: 16px;
    max-width: 540px;
    width: 100%;
    padding: 24px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.3);
    position: relative;
  }
  .modal-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
    border-bottom: 1.5px solid var(--border);
    padding-bottom: 10px;
  }
  .modal-close {
    background: #F1F5F9;
    border: none;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    color: var(--navy);
  }
  .modal-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }
  .modal-status {
    margin-top: 12px;
    font-size: 13.5px;
    font-weight: 700;
    color: var(--blue);
    min-height: 20px;
  }

  /* Toast */
  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--navy);
    color: #FFFFFF;
    padding: 12px 24px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 700;
    opacity: 0;
    pointer-events: none;
    transition: all 0.25s ease;
    z-index: 200;
    box-shadow: 0 10px 26px rgba(0,0,0,0.25);
  }
  .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

  /* Offscreen A4 PDF Sheet */
  #pdf-report-sheet {
    position: fixed;
    left: -9999px;
    top: 0;
    width: 794px;
    background: #FFFFFF;
    color: #1D2739;
    font-family: 'Helvetica Neue W23 for SKY', 'HelveticaNeueW23forSKY', 'IBM Plex Sans Arabic', Arial, sans-serif;
    direction: rtl;
    padding: 0;
    z-index: -1;
  }
  .pdf-inner {
    padding: 24px 34px 24px 34px;
  }
  .pdf-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2px solid #DCE4EC;
    padding-bottom: 14px;
    margin-bottom: 18px;
  }
  .pdf-meta-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 16px;
    font-size: 13px;
  }
  .pdf-meta-table td {
    padding: 8px 12px;
    border: 1px solid #DCE4EC;
  }
  .pdf-meta-lbl { background: #F4F7FA; font-weight: 700; width: 17%; color: #1D2739; }
  .pdf-score-box {
    background: #F6F9FB;
    border: 1.5px solid #4D7DB3;
    border-radius: 10px;
    padding: 14px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    margin-bottom: 18px;
  }
  .pdf-factors-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 18px;
    font-size: 13px;
  }
  .pdf-factors-table th {
    background: #1D2739;
    color: #FFFFFF;
    padding: 8px 10px;
    text-align: right;
  }
  .pdf-factors-table td {
    padding: 8px 10px;
    border-bottom: 1px solid #E2E8F0;
  }

  .site-footer {
    text-align: center;
    padding: 14px;
    font-size: 12.5px;
    color: var(--text-muted);
    border-top: 1px solid var(--border);
    background: #FFFFFF;
  }

  /* Responsive */
  @media (max-width: 780px) {
    .header-inner { padding: 10px 14px; gap: 10px; }
    .brand-sub { font-size: 11px; }
    .brand-main { font-size: 15.5px; line-height: 1.3; }
    .header-logo { height: 42px; }
    .container { padding: 16px 12px 36px 12px; }
    .form-grid, .mode-grid, .res-hero, .res-grid-2 { grid-template-columns: minmax(0, 1fr); }
    .res-hero { text-align: center; padding: 20px 16px; }
    .actions-bar { justify-content: center; }
    .actions-bar .btn { width: 100%; }
    .factor-res-top { flex-wrap: wrap; }
    .likert-grid { grid-template-columns: 1fr; }
    .likert-btn { flex-direction: row; justify-content: flex-start; padding: 10px 14px; gap: 10px; }
    .welcome-hero { padding: 22px 18px; }
    .welcome-hero h1 { font-size: 22px; }
    .hero-logo { height: 68px; }
  }

  /* Print A4 */
  @media print {
    body * { visibility: hidden !important; }
    #pdf-report-sheet, #pdf-report-sheet * { visibility: visible !important; }
    #pdf-report-sheet {
      position: static !important;
      left: 0 !important;
      width: 100% !important;
      z-index: 9999 !important;
    }
    @page { size: A4 portrait; margin: 8mm; }
  }
</style>
</head>
<body>
<div class="top-grad-strip"></div>

<header class="site-header">
  <div class="header-inner">
    <div class="brand-title">
      <span class="brand-sub">برنامج تنمية الدافعية لرفع المستوى التحصيلي  •  المرحلة المتوسطة</span>
      <span class="brand-main">مقياس عوامل واستراتيجيات الدافعية للتعلّم</span>
    </div>
    <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
  </div>
</header>

<main class="container">

  <!-- SCREEN 1: WELCOME -->
  <section id="screen-welcome" class="screen active">
    <div class="welcome-hero">
      <div>
        <span class="hero-badge">المرحلة المتوسطة  •  أداة قياس تفاعلية</span>
        <h1>اكتشف مستوى دافعيتك نحو التعلّم والتفوّق</h1>
        <p>أجب بكل صراحة وهدوء عن عبارات المقياس، لتحصل فوراً على نتيجتك النهائية وتحليل نقاط قوتك وتوصيات عملية مخصصة لك، مع إمكانية حفظ وإرسال تقريرك بصيغة <strong>PDF</strong>.</p>
      </div>
      <img class="hero-logo" src="${LOGO_WHITE}" alt="شعار وزارة التعليم" />
    </div>

    <div class="card form-card">
      <div class="section-heading">بيانات الطالب / الطالبة</div>
      <div id="welcome-error" class="alert-error"></div>

      <div class="form-grid">
        <div class="field">
          <label for="student-name">الاسم الثلاثي (اختياري)</label>
          <input id="student-name" type="text" placeholder="مثال: خالد بن عبدالله القحطاني" />
        </div>
        <div class="field">
          <label for="student-grade">الصف الدراسي</label>
          <select id="student-grade">
            <option value="أول متوسط">الأول المتوسط</option>
            <option value="ثاني متوسط">الثاني المتوسط</option>
            <option value="ثالث متوسط">الثالث المتوسط</option>
          </select>
        </div>
        <div class="field">
          <label for="student-section">الفصل / الشعبة (اختياري)</label>
          <input id="student-section" type="text" placeholder="مثال: 2 / أ" />
        </div>
        <div class="field">
          <label for="student-school">اسم المدرسة (اختياري)</label>
          <input id="student-school" type="text" placeholder="مثال: متوسطة الملك عبدالعزيز" />
        </div>
        <div class="field full">
          <label for="teacher-email">بريد الموجه الطلابي أو المعلم لإرسال النتيجة (اختياري)</label>
          <input id="teacher-email" type="email" placeholder="example@moe.gov.sa" dir="ltr" style="text-align:left;" />
        </div>
      </div>

      <details class="extra-fields">
        <summary>بيانات أسرية إضافية اختيارية (حسب استمارة الدليل الإجرائي)</summary>
        <div class="form-grid">
          <div class="field">
            <label for="family-size">عدد أفراد الأسرة مع الأب والأم</label>
            <input id="family-size" type="number" min="2" max="20" placeholder="مثال: 5" />
          </div>
          <div class="field">
            <label for="father-edu">مستوى تعليم الأب</label>
            <select id="father-edu">
              <option value="">غير محدد</option>
              <option value="دكتوراه">دكتوراه</option>
              <option value="ماجستير">ماجستير</option>
              <option value="مؤهل جامعي">مؤهل جامعي</option>
              <option value="أقل من المؤهل الجامعي">أقل من المؤهل الجامعي</option>
            </select>
          </div>
          <div class="field">
            <label for="mother-edu">مستوى تعليم الأم</label>
            <select id="mother-edu">
              <option value="">غير محدد</option>
              <option value="دكتوراه">دكتوراه</option>
              <option value="ماجستير">ماجستير</option>
              <option value="مؤهل جامعي">مؤهل جامعي</option>
              <option value="أقل من المؤهل الجامعي">أقل من المؤهل الجامعي</option>
            </select>
          </div>
        </div>
      </details>

      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <button id="btn-start-quiz" type="button" class="btn btn-primary" style="padding:14px 34px; font-size:16.5px;">
          ابدأ المقياس الآن ◀
        </button>
        <span style="font-size:13.5px; font-weight:600; color:var(--text-muted);">
          يتكوّن المقياس من 57 فقرة موزعة على 6 محاور — وجميع إجاباتك محل السرية التامة
        </span>
      </div>
    </div>
  </section>

  <!-- SCREEN 2: QUIZ WIZARD -->
  <section id="screen-quiz" class="screen">
    <div class="sticky-progress">
      <div class="prog-top">
        <span id="quiz-progress-text">تمت الإجابة على 0 من 57</span>
        <span id="quiz-progress-pct" style="color:var(--turq); direction:ltr;">0%</span>
      </div>
      <div class="prog-track">
        <div id="quiz-progress-fill" class="prog-fill"></div>
      </div>
      <div id="quiz-tabs" class="tabs-bar"></div>
    </div>

    <div class="factor-banner">
      <span id="quiz-factor-badge" class="factor-badge">المحور 1 من 6</span>
      <h2 id="quiz-factor-title"></h2>
      <p id="quiz-factor-desc"></p>
    </div>

    <div id="quiz-error" class="alert-error"></div>
    <div id="quiz-questions-list" class="q-list"></div>

    <div class="quiz-actions">
      <div style="display:flex; gap:10px;">
        <button id="btn-back-home" type="button" class="btn btn-outline">البيانات الأساسية</button>
        <button id="btn-prev-step" type="button" class="btn btn-outline">▶ المحور السابق</button>
      </div>
      <button id="btn-next-step" type="button" class="btn btn-primary">المحور التالي ◀</button>
    </div>
  </section>

  <!-- SCREEN 3: FINAL RESULTS -->
  <section id="screen-results" class="screen">
    <div id="res-sync-status" class="sync-banner"></div>
    <div class="card res-hero">
      <div class="ring-wrap">
        <svg class="ring-svg" viewBox="0 0 160 160">
          <circle class="ring-bg" cx="80" cy="80" r="64" />
          <circle id="res-score-ring-fg" class="ring-fg" cx="80" cy="80" r="64" />
        </svg>
        <div class="ring-center">
          <div id="res-score-num" class="ring-num">0</div>
          <div id="res-score-max" class="ring-max">من 285</div>
          <div id="res-score-pct" class="ring-pct">0%</div>
        </div>
      </div>

      <div>
        <div id="res-student-meta" style="font-size:13.5px; font-weight:700; color:var(--blue); margin-bottom:8px;"></div>
        <div id="res-tier-badge" class="tier-badge">مستوى الدافعية</div>
        <h2 id="res-tier-sub" style="font-size:21px; margin-bottom:6px; color:var(--navy);"></h2>
        <p id="res-tier-summary" style="font-size:15px; color:var(--text-body);"></p>
        <div id="res-counselor-alert" class="counselor-alert">
          <span>ملاحظة توجيهية: تشير نتيجتك إلى حاجتك لمساندة إضافية؛ يُنصح بإرسال التقرير إلى الموجه الطلابي لبناء خطة دعم مناسبة.</span>
        </div>
      </div>
    </div>

    <div class="actions-bar">
      <button id="btn-download-pdf" type="button" class="btn btn-primary">تحميل التقرير PDF</button>
      <button id="btn-open-send-modal" type="button" class="btn btn-navy">إرسال النتائج PDF</button>
      <button id="btn-print-report" type="button" class="btn btn-outline">طباعة التقرير A4</button>
      <button id="btn-retake-quiz" type="button" class="btn btn-outline">إعادة الاختبار</button>
    </div>

    <div class="res-grid-2">
      <div class="card panel">
        <div class="section-heading">تفاصيل المحاور الستة</div>
        <div id="res-factors-list"></div>
      </div>

      <div class="card panel">
        <div class="section-heading">أبرز نقاط القوة والتوصيات</div>
        <h4 style="font-size:14.5px; color:var(--green); margin-bottom:8px;">نقاط التميز لديك:</h4>
        <div id="res-strengths-list" style="margin-bottom:16px;"></div>
        <h4 style="font-size:14.5px; color:var(--blue); margin-bottom:8px;">خطوات عملية للتطوير:</h4>
        <div id="res-tips-list"></div>
      </div>
    </div>
  </section>

</main>

<footer class="site-footer">
  الموجه الطلابي : أحمد إبراهيم الريزان
  <span style="margin:0 8px; color:#CBD5E1;">•</span>
  <a href="./dashboard.html" style="color:var(--text-muted); text-decoration:none; font-weight:700;">لوحة الموجه</a>
</footer>

<!-- SEND PDF MODAL -->
<div id="send-modal" class="modal-backdrop">
  <div class="modal-box">
    <div class="modal-head">
      <h3 style="font-size:19px; color:var(--navy);">إرسال نتائج الطالب بصيغة PDF</h3>
      <button id="btn-close-modal" type="button" class="modal-close" aria-label="إغلاق">×</button>
    </div>
    <p style="font-size:13.5px; color:var(--text-body); margin-bottom:14px;">
      أدخل بريد الموجه الطلابي أو المعلم أو رقم الواتساب، ثم اختر طريقة الإرسال المناسبة مع ملف <strong>PDF</strong> الرسمي:
    </p>
    <div class="field" style="margin-bottom:12px;">
      <label for="modal-email-input">البريد الإلكتروني للمستلم (الموجه / المعلم)</label>
      <input id="modal-email-input" type="email" placeholder="counselor@moe.gov.sa" dir="ltr" style="text-align:left;" />
    </div>
    <div class="field" style="margin-bottom:8px;">
      <label for="modal-wa-input">رقم الواتساب (اختياري بصيغة دولية مثل 9665XXXXXXXX)</label>
      <input id="modal-wa-input" type="tel" placeholder="966500000000" dir="ltr" style="text-align:left;" />
    </div>
    <div class="modal-actions">
      <button id="btn-web-share-pdf" type="button" class="btn btn-primary">مشاركة ملف PDF مباشرة (الجوال / النظام)</button>
      <button id="btn-email-pdf" type="button" class="btn btn-navy">تحميل PDF + إرسال عبر البريد الإلكتروني</button>
      <button id="btn-wa-pdf" type="button" class="btn btn-green">تحميل PDF + مشاركة عبر واتساب</button>
      <button id="btn-copy-summary" type="button" class="btn btn-outline">نسخ ملخص النتيجة النصي</button>
    </div>
    <div id="modal-status-msg" class="modal-status"></div>
  </div>
</div>

<!-- OFFSCREEN A4 OFFICIAL PDF SHEET -->
<div id="pdf-report-sheet">
  <div style="height:8px; width:100%; background:url('${GRAD_BAR}') center/100% 100% no-repeat;"></div>
  <div class="pdf-inner">
    <div class="pdf-header">
      <div>
        <div style="font-size:12px; font-weight:700; color:#3CB5B1;">المملكة العربية السعودية — وزارة التعليم — الإدارة العامة للتوجيه الطلابي</div>
        <div style="font-size:21px; font-weight:700; color:#1D2739;">التقرير الرسمي لمقياس الدافعية للتعلّم (المرحلة المتوسطة)</div>
      </div>
      <img id="pdf-logo-img" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" style="height:56px; width:auto;" />
    </div>

    <table class="pdf-meta-table">
      <tr>
        <td class="pdf-meta-lbl">اسم الطالب/ـة</td>
        <td id="pdf-student-name" style="width:33%; font-weight:700;">—</td>
        <td class="pdf-meta-lbl">الصف / الفصل</td>
        <td id="pdf-student-grade" style="width:33%;">—</td>
      </tr>
      <tr>
        <td class="pdf-meta-lbl">المدرسة</td>
        <td id="pdf-student-school">—</td>
        <td class="pdf-meta-lbl">التاريخ</td>
        <td id="pdf-report-date">—</td>
      </tr>
    </table>

    <div class="pdf-score-box">
      <div style="text-align:center; min-width:150px;">
        <div style="font-size:12px; color:#64748B; font-weight:700;">الدرجة النهائية</div>
        <div id="pdf-total-score" style="font-size:26px; font-weight:700; color:#1D2739; direction:ltr;">0 / 285</div>
        <div id="pdf-total-pct" style="font-size:15px; font-weight:700; color:#4D7DB3;">0%</div>
      </div>
      <div style="flex:1; border-right:2px solid #DCE4EC; padding-right:18px;">
        <span id="pdf-tier-label" style="display:inline-block; padding:4px 16px; border-radius:999px; color:#fff; font-weight:700; font-size:14px; margin-bottom:6px;">المستوى</span>
        <div id="pdf-tier-summary" style="font-size:13px; color:#334155; line-height:1.55;"></div>
      </div>
    </div>

    <div style="font-size:15px; font-weight:700; color:#1D2739; margin-bottom:8px;">تحليل المحاور الستة للدافعية:</div>
    <table class="pdf-factors-table">
      <thead>
        <tr>
          <th>المحور</th>
          <th style="text-align:center;">الدرجة</th>
          <th>المؤشر البصري</th>
          <th style="text-align:center;">النسبة</th>
          <th style="text-align:center;">التقدير</th>
        </tr>
      </thead>
      <tbody id="pdf-factors-tbody"></tbody>
    </table>

    <div style="background:#EBF2F9; border:1px solid #4D7DB3; border-radius:10px; padding:12px 16px; margin-bottom:16px;">
      <div style="font-size:14px; font-weight:700; color:#1D2739; margin-bottom:6px;">التوصيات التربوية المقترحة للطالب:</div>
      <div id="pdf-recommendations" style="font-size:12.5px; color:#334155; line-height:1.6;"></div>
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1.5px solid #DCE4EC; padding-top:10px; font-size:11.5px; color:#64748B;">
      <span>مستند إرشادي مُولّد من نظام قياس الدافعية — المرحلة المتوسطة</span>
      <span style="font-weight:700; color:#1D2739;">الموجه الطلابي : أحمد إبراهيم الريزان</span>
    </div>
  </div>
</div>

<div id="toast" class="toast"></div>

<script src="./libs/html2canvas.min.js"></script>
<script src="./libs/jspdf.umd.min.js"></script>
<script src="./data.js?v=3"></script>
<script src="./app.js?v=3"></script>
</body>
</html>
`;

fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built website HTML: ${outPath} (${Buffer.byteLength(html)} bytes)`);
