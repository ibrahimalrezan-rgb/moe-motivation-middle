import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const outPath = path.join(rootDir, 'website', 'dashboard.html');

function toDataUri(file) {
  const buf = fs.readFileSync(path.join(assetsDir, file));
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const LOGO_COLOR = toDataUri('moe_logo_color.png');
const GRAD_BAR = toDataUri('grad_bar.png');

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>لوحة الموجه الطلابي — نتائج مقياس الدافعية</title>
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
    --bg: #F4F7FA;
    --card: #FFFFFF;
    --border: #DCE4EC;
    --text-body: #334155;
    --text-muted: #64748B;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { overflow-x: hidden; max-width: 100%; }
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

  .site-header {
    background: #FFFFFF;
    border-bottom: 1.5px solid var(--border);
  }
  .header-inner {
    max-width: 1220px;
    margin: 0 auto;
    padding: 12px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .brand-sub { font-size: 12.5px; font-weight: 700; color: var(--turq); display: block; }
  .brand-main { font-size: 20px; font-weight: 700; color: var(--navy); }
  .header-logo { height: 52px; width: auto; flex-shrink: 0; }

  .container {
    max-width: 1220px;
    width: 100%;
    margin: 0 auto;
    padding: 24px 18px 48px 18px;
    flex: 1;
  }

  .card {
    background: var(--card);
    border: 1.5px solid var(--border);
    border-radius: 14px;
    box-shadow: 0 6px 22px rgba(29,39,57,0.05);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 10px;
    border: none;
    font-family: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
  }
  .btn-primary { background: linear-gradient(135deg, var(--blue), var(--green)); color: #fff; }
  .btn-navy { background: var(--navy); color: #fff; }
  .btn-green { background: var(--green); color: #fff; }
  .btn-outline { background: #fff; color: var(--navy); border: 1.5px solid var(--border); }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; }

  /* Auth Gate */
  .auth-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 62vh;
  }
  .auth-card {
    max-width: 460px;
    width: 100%;
    padding: 30px;
  }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
  .field label { font-size: 13.5px; font-weight: 700; color: var(--navy); }
  .field input, .field select {
    padding: 10px 14px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: inherit;
    font-size: 14.5px;
    background: #FAFBFD;
  }
  .alert-error {
    display: none;
    background: #FEF2F2;
    border: 1.5px solid #EF4444;
    color: #B91C1C;
    padding: 9px 14px;
    border-radius: 10px;
    font-size: 13.5px;
    font-weight: 700;
    margin-bottom: 14px;
  }

  /* Dashboard KPIs & Charts */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 20px;
  }
  .kpi-card {
    padding: 18px 20px;
    border-top: 4px solid var(--blue);
  }
  .kpi-label { font-size: 13px; font-weight: 700; color: var(--text-muted); margin-bottom: 6px; }
  .kpi-val { font-size: 26px; font-weight: 700; color: var(--navy); direction: ltr; display: inline-block; }
  .kpi-sub { font-size: 12.5px; color: var(--blue); font-weight: 700; margin-top: 2px; }

  .charts-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
  }
  .panel { padding: 20px; }
  .panel-title { font-size: 17px; font-weight: 700; margin-bottom: 14px; color: var(--navy); }
  .chart-row { margin-bottom: 10px; }
  .chart-top { display: flex; justify-content: space-between; font-size: 13.5px; margin-bottom: 4px; }
  .bar-track { height: 10px; background: #E2E8F0; border-radius: 999px; overflow: hidden; }
  .bar-fill { height: 100%; border-radius: 999px; }

  /* Toolbar */
  .toolbar {
    padding: 16px;
    margin-bottom: 18px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
  }
  .filters-group {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    flex: 1;
  }
  .filters-group input, .filters-group select {
    padding: 9px 12px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: inherit;
    font-size: 13.5px;
    background: #FAFBFD;
  }
  .filters-group input { min-width: 220px; flex: 1; }
  .actions-group { display: flex; flex-wrap: wrap; gap: 8px; }

  /* Table */
  .table-wrap { overflow-x: auto; }
  table.res-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
  }
  table.res-table th {
    background: var(--navy);
    color: #fff;
    padding: 11px 12px;
    text-align: right;
    white-space: nowrap;
  }
  table.res-table td {
    padding: 11px 12px;
    border-bottom: 1px solid #E2E8F0;
    vertical-align: middle;
  }
  table.res-table tr:hover td { background: #F8FAFC; }

  .tier-pill {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
  }
  .mini-factors {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 11.5px;
    color: var(--text-body);
  }
  .mini-factors span {
    background: #F1F5F9;
    padding: 2px 7px;
    border-radius: 6px;
  }
  .btn-sm {
    padding: 5px 10px;
    border-radius: 7px;
    border: none;
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }
  .btn-pdf { background: var(--blue); color: #fff; }
  .btn-del { background: #FEE2E2; color: #B91C1C; }

  /* Modal */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(29,39,57,0.65);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 100;
  }
  .modal-backdrop.open { display: flex; }
  .modal-box {
    background: #fff;
    border-radius: 14px;
    max-width: 440px;
    width: 100%;
    padding: 22px;
  }

  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--navy);
    color: #fff;
    padding: 11px 22px;
    border-radius: 999px;
    font-size: 13.5px;
    font-weight: 700;
    opacity: 0;
    pointer-events: none;
    transition: all 0.25s ease;
    z-index: 200;
  }
  .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

  /* Offscreen PDF Sheet */
  #pdf-report-sheet {
    position: fixed;
    left: -9999px;
    top: 0;
    width: 794px;
    background: #FFFFFF;
    color: #1D2739;
    font-family: 'Helvetica Neue W23 for SKY', 'HelveticaNeueW23forSKY', 'IBM Plex Sans Arabic', Arial, sans-serif;
    direction: rtl;
    z-index: -1;
  }
  .pdf-inner { padding: 24px 34px; }
  .pdf-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2px solid #DCE4EC;
    padding-bottom: 14px;
    margin-bottom: 18px;
  }
  .pdf-meta-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 13px; }
  .pdf-meta-table td { padding: 8px 12px; border: 1px solid #DCE4EC; }
  .pdf-meta-lbl { background: #F4F7FA; font-weight: 700; width: 17%; }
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
  .pdf-factors-table { width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 13px; }
  .pdf-factors-table th { background: #1D2739; color: #FFFFFF; padding: 8px 10px; text-align: right; }
  .pdf-factors-table td { padding: 8px 10px; border-bottom: 1px solid #E2E8F0; }

  .site-footer {
    text-align: center;
    padding: 14px;
    font-size: 13px;
    font-weight: 700;
    color: var(--text-muted);
    border-top: 1px solid var(--border);
    background: #FFFFFF;
  }

  @media (max-width: 900px) {
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .charts-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 560px) {
    .kpi-grid { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
<div class="top-grad-strip"></div>

<header class="site-header">
  <div class="header-inner">
    <div>
      <span class="brand-sub">لوحة متابعة الموجه الطلابي  •  المرحلة المتوسطة</span>
      <span class="brand-main">نتائج مقياس الدافعية للتعلّم</span>
    </div>
    <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
  </div>
</header>

<main class="container">

  <!-- AUTH SCREEN -->
  <section id="dash-auth" class="auth-wrap">
    <div class="card auth-card">
      <div id="auth-loading" style="text-align:center; padding:24px; font-weight:700; color:var(--blue);">
        جاري التحقق من حالة اللوحة...
      </div>

      <!-- First-time Setup -->
      <div id="auth-setup-box" style="display:none;">
        <h2 style="font-size:20px; margin-bottom:6px; color:var(--navy);">إعداد كلمة مرور لوحة الموجه لأول مرة</h2>
        <p style="font-size:13.5px; color:var(--text-body); margin-bottom:16px;">
          أنشئ كلمة مرور خاصة بك لحماية نتائج الطلاب. يتم تشفيرها وحفظها في الخادم ولن تظهر لأي شخص آخر.
        </p>
        <div id="setup-error" class="alert-error"></div>
        <div class="field">
          <label for="setup-pass1">كلمة المرور الجديدة (6 أحرف على الأقل)</label>
          <input id="setup-pass1" type="password" placeholder="••••••••" />
        </div>
        <div class="field">
          <label for="setup-pass2">تأكيد كلمة المرور</label>
          <input id="setup-pass2" type="password" placeholder="••••••••" />
        </div>
        <button id="btn-setup-submit" type="button" class="btn btn-primary" style="width:100%;">حفظ كلمة المرور والدخول ◀</button>
      </div>

      <!-- Login -->
      <div id="auth-login-box" style="display:none;">
        <h2 style="font-size:20px; margin-bottom:6px; color:var(--navy);">تسجيل دخول الموجه الطلابي</h2>
        <p style="font-size:13.5px; color:var(--text-body); margin-bottom:16px;">
          أدخل كلمة المرور لعرض نتائج الطلاب وتصدير التقارير.
        </p>
        <div id="login-error" class="alert-error"></div>
        <div class="field">
          <label for="dash-passcode">كلمة المرور</label>
          <input id="dash-passcode" type="password" placeholder="أدخل كلمة المرور" />
        </div>
        <button id="btn-login-submit" type="button" class="btn btn-primary" style="width:100%;">دخول للوحة النتائج ◀</button>
        <div style="text-align:center; margin-top:14px;">
          <a href="./index.html" style="font-size:13px; color:var(--blue); text-decoration:none; font-weight:700;">العودة إلى صفحة مقياس الطلاب</a>
        </div>
      </div>
    </div>
  </section>

  <!-- MAIN DASHBOARD -->
  <section id="dash-main" style="display:none;">
    <div class="kpi-grid">
      <div class="card kpi-card" style="border-top-color:var(--blue);">
        <div class="kpi-label">إجمالي الطلاب المشاركين</div>
        <div id="kpi-total" class="kpi-val">0</div>
        <div class="kpi-sub">المرحلة المتوسطة (57 فقرة)</div>
      </div>
      <div class="card kpi-card" style="border-top-color:var(--turq);">
        <div class="kpi-label">متوسط الدرجة الكلية</div>
        <div id="kpi-avg" class="kpi-val">—</div>
        <div id="kpi-avg-sub" class="kpi-sub"></div>
      </div>
      <div class="card kpi-card" style="border-top-color:#B58938;">
        <div class="kpi-label">حالات تحتاج متابعة (ضعيف / ضعيف جداً)</div>
        <div id="kpi-need-help" class="kpi-val" style="color:#B58938;">0</div>
        <div class="kpi-sub" style="color:#B58938;">يستدعي تدخل الموجه الطلابي</div>
      </div>
      <div class="card kpi-card" style="border-top-color:var(--green);">
        <div class="kpi-label">المتفوقون (مرتفع / مرتفع جداً)</div>
        <div id="kpi-high" class="kpi-val" style="color:var(--green);">0</div>
        <div class="kpi-sub" style="color:var(--green);">دافعية عالية ومتميزة</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card panel">
        <div class="panel-title">توزيع مستويات الدافعية للطلاب</div>
        <div id="chart-tiers"></div>
      </div>
      <div class="card panel">
        <div class="panel-title">متوسط أداء الطلاب في المحاور الستة</div>
        <div id="chart-factors"></div>
      </div>
    </div>

    <div class="card toolbar">
      <div class="filters-group">
        <input id="filter-search" type="text" placeholder="ابحث بالاسم أو المدرسة أو الفصل..." />
        <select id="filter-grade">
          <option value="">جميع الصفوف</option>
          <option value="أول متوسط">الأول المتوسط</option>
          <option value="ثاني متوسط">الثاني المتوسط</option>
          <option value="ثالث متوسط">الثالث المتوسط</option>
        </select>
        <select id="filter-tier">
          <option value="">جميع المستويات</option>
          <option value="very_high">مرتفع جداً</option>
          <option value="high">مرتفع</option>
          <option value="medium">متوسط</option>
          <option value="low">ضعيف</option>
          <option value="very_low">ضعيف جداً</option>
        </select>
      </div>
      <div class="actions-group">
        <button id="btn-export-csv" type="button" class="btn btn-green">تصدير Excel (CSV)</button>
        <button id="btn-refresh" type="button" class="btn btn-outline">تحديث</button>
        <button id="btn-open-pass-modal" type="button" class="btn btn-outline">تغيير كلمة المرور</button>
        <a href="./index.html" class="btn btn-outline">صفحة المقياس</a>
        <button id="btn-logout" type="button" class="btn btn-navy">خروج</button>
      </div>
    </div>

    <div class="card table-wrap">
      <table class="res-table">
        <thead>
          <tr>
            <th>اسم الطالب/ـة</th>
            <th>الصف / الفصل</th>
            <th>المدرسة</th>
            <th style="text-align:center;">الدرجة والنسبة</th>
            <th style="text-align:center;">المستوى</th>
            <th>تفاصيل المحاور</th>
            <th>التاريخ</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody id="results-tbody"></tbody>
      </table>
    </div>
  </section>

</main>

<footer class="site-footer">
  الموجه الطلابي : أحمد إبراهيم الريزان
</footer>

<!-- CHANGE PASSWORD MODAL -->
<div id="pass-modal" class="modal-backdrop">
  <div class="modal-box">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h3 style="font-size:18px;">تغيير كلمة مرور الموجه</h3>
      <button id="btn-close-pass-modal" type="button" class="btn btn-outline" style="padding:4px 10px;">×</button>
    </div>
    <div class="field">
      <label for="new-pass1">كلمة المرور الجديدة (6 أحرف على الأقل)</label>
      <input id="new-pass1" type="password" placeholder="••••••••" />
    </div>
    <div class="field">
      <label for="new-pass2">تأكيد كلمة المرور الجديدة</label>
      <input id="new-pass2" type="password" placeholder="••••••••" />
    </div>
    <button id="btn-save-new-pass" type="button" class="btn btn-primary" style="width:100%;">حفظ كلمة المرور الجديدة</button>
    <div id="pass-modal-msg" style="margin-top:10px; font-size:13px; font-weight:700; color:#B91C1C;"></div>
  </div>
</div>

<!-- OFFSCREEN A4 PDF SHEET -->
<div id="pdf-report-sheet">
  <div style="height:8px; width:100%; background:url('${GRAD_BAR}') center/100% 100% no-repeat;"></div>
  <div class="pdf-inner">
    <div class="pdf-header">
      <div>
        <div style="font-size:12px; font-weight:700; color:#3CB5B1;">المملكة العربية السعودية — وزارة التعليم — الإدارة العامة للتوجيه الطلابي</div>
        <div style="font-size:21px; font-weight:700; color:#1D2739;">التقرير الرسمي لمقياس الدافعية للتعلّم (المرحلة المتوسطة)</div>
      </div>
      <img src="${LOGO_COLOR}" alt="شعار وزارة التعليم" style="height:56px; width:auto;" />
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
<script src="./dashboard.js?v=3"></script>
</body>
</html>
`;

fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built dashboard HTML: ${outPath} (${Buffer.byteLength(html)} bytes)`);
