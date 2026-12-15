(function () {
  'use strict';

  const DATA = window.MOE_SCALE_DATA;
  const SUPABASE_URL = 'https://tbddscycjkvqgcqhcszv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_DP0c6znUeZKonHfPWe73wA_2tc7FMQs';
  const API_URL = `${SUPABASE_URL}/functions/v1/moe-counselor-api`;
  const SESSION_KEY = 'moe_counselor_passcode_v1';

  let passcode = '';
  let allResults = [];
  let filteredResults = [];
  let isDemoDashboard = false;

  const TIER_META = {
    very_high: { label: 'مرتفع جداً', color: '#4BA46E', bg: '#E8F5ED' },
    high: { label: 'مرتفع', color: '#3CB5B1', bg: '#D8F0EF' },
    medium: { label: 'متوسط', color: '#4D7DB3', bg: '#EBF2F9' },
    low: { label: 'ضعيف', color: '#B58938', bg: '#F2F0EB' },
    very_low: { label: 'ضعيف جداً', color: '#7B57EA', bg: '#E5DDFB' },
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 3200);
  }

  function apiHeaders(extra = {}) {
    const h = {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      'Content-Type': 'application/json',
      ...extra,
    };
    if (passcode) h['x-counselor-passcode'] = passcode;
    return h;
  }

  function showAuthScreen(mode) {
    $('dash-auth').style.display = 'flex';
    $('dash-main').style.display = 'none';
    $('auth-loading').style.display = mode === 'loading' ? 'block' : 'none';
    $('auth-setup-box').style.display = mode === 'setup' ? 'block' : 'none';
    $('auth-login-box').style.display = mode === 'login' ? 'block' : 'none';
  }

  function showMainScreen() {
    $('dash-auth').style.display = 'none';
    $('dash-main').style.display = 'block';
  }

  async function checkConfiguredStatus() {
    showAuthScreen('loading');
    try {
      const res = await fetch(`${API_URL}?action=status`, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.configured) {
        showAuthScreen('setup');
      } else {
        const saved = sessionStorage.getItem(SESSION_KEY) || '';
        if (saved) {
          passcode = saved;
          const ok = await fetchResults(true);
          if (ok) return;
          sessionStorage.removeItem(SESSION_KEY);
          passcode = '';
        }
        showAuthScreen('login');
      }
    } catch (err) {
      showAuthScreen('login');
      $('login-error').textContent = 'تعذّر الاتصال بالخادم — تحقق من اتصال الإنترنت ثم أعد المحاولة.';
      $('login-error').style.display = 'block';
    }
  }

  async function fetchResults(silentOnAuthFail = false) {
    try {
      const res = await fetch(API_URL, { headers: apiHeaders() });
      if (res.status === 401) {
        if (!silentOnAuthFail) {
          $('login-error').textContent = 'كلمة المرور غير صحيحة.';
          $('login-error').style.display = 'block';
        }
        return false;
      }
      if (res.status === 503) {
        showAuthScreen('setup');
        return false;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      allResults = Array.isArray(data.results) ? data.results : [];
      sessionStorage.setItem(SESSION_KEY, passcode);
      showMainScreen();
      applyFilters();
      return true;
    } catch (err) {
      if (!silentOnAuthFail) {
        showToast('تعذّر جلب النتائج: ' + (err && err.message ? err.message : ''));
      }
      return false;
    }
  }

  function applyFilters() {
    const q = ($('filter-search').value || '').trim().toLowerCase();
    const grade = $('filter-grade').value;
    const tier = $('filter-tier').value;

    filteredResults = allResults.filter((r) => {
      if (grade && r.grade !== grade) return false;
      if (tier && r.tier_key !== tier) return false;
      if (q) {
        const hay = `${r.student_name || ''} ${r.school || ''} ${r.section || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    renderKpis();
    renderCharts();
    renderTable();
  }

  function renderKpis() {
    const list = filteredResults;
    const n = list.length;
    $('kpi-total').textContent = String(n);

    if (n === 0) {
      $('kpi-avg').textContent = '—';
      $('kpi-avg-sub').textContent = 'لا توجد نتائج مطابقة';
      $('kpi-need-help').textContent = '0';
      $('kpi-high').textContent = '0';
      return;
    }

    const sumScore = list.reduce((a, r) => a + (Number(r.total_score) || 0), 0);
    const avgScore = Math.round(sumScore / n);
    const avgPct = Math.round((avgScore / 285) * 100);
    $('kpi-avg').textContent = `${avgScore} / 285`;
    $('kpi-avg-sub').textContent = `متوسط النسبة: ${avgPct}%`;

    const needHelp = list.filter((r) => r.tier_key === 'low' || r.tier_key === 'very_low').length;
    const high = list.filter((r) => r.tier_key === 'high' || r.tier_key === 'very_high').length;
    $('kpi-need-help').textContent = String(needHelp);
    $('kpi-high').textContent = String(high);
  }

  function renderCharts() {
    const list = filteredResults;
    const n = list.length || 1;

    // Tier distribution
    const tierKeys = ['very_high', 'high', 'medium', 'low', 'very_low'];
    const tierBox = $('chart-tiers');
    tierBox.innerHTML = '';
    tierKeys.forEach((k) => {
      const meta = TIER_META[k];
      const count = list.filter((r) => r.tier_key === k).length;
      const pct = list.length ? Math.round((count / n) * 100) : 0;
      const row = document.createElement('div');
      row.className = 'chart-row';
      row.innerHTML = `
        <div class="chart-top">
          <span>${meta.label}</span>
          <strong style="direction:ltr;">${count} (${pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${meta.color};"></div></div>
      `;
      tierBox.appendChild(row);
    });

    // Factors averages
    const factorDefs = [
      { key: 'goals_score', max: 25, label: 'الأهداف', color: '#4D7DB3' },
      { key: 'efficacy_score', max: 75, label: 'الكفاءة الذاتية', color: '#3CB5B1' },
      { key: 'school_score', max: 95, label: 'البيئة المدرسية', color: '#4BA46E' },
      { key: 'habits_score', max: 50, label: 'العادات الدراسية', color: '#1D2739' },
      { key: 'anxiety_score', max: 5, label: 'قلق الاختبار الإيجابي', color: '#7B57EA' },
      { key: 'family_score', max: 35, label: 'البيئة الأسرية', color: '#BEB39A' },
    ];
    const facBox = $('chart-factors');
    facBox.innerHTML = '';
    factorDefs.forEach((fd) => {
      const avgPct = list.length
        ? Math.round(
            list.reduce((acc, r) => acc + ((Number(r[fd.key]) || 0) / fd.max) * 100, 0) / list.length
          )
        : 0;
      const row = document.createElement('div');
      row.className = 'chart-row';
      row.innerHTML = `
        <div class="chart-top">
          <span>${fd.label}</span>
          <strong style="direction:ltr;">${avgPct}%</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${avgPct}%; background:${fd.color};"></div></div>
      `;
      facBox.appendChild(row);
    });
  }

  function formatArDate(iso) {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleDateString('ar-SA-u-nu-latn', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch (_) {
      return iso.slice(0, 10);
    }
  }

  function renderTable() {
    const tbody = $('results-tbody');
    tbody.innerHTML = '';

    if (filteredResults.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td colspan="8" style="text-align:center; padding:32px; color:#64748B; font-weight:700;">لا توجد نتائج مسجلة تطابق البحث الحالي.</td>`;
      tbody.appendChild(tr);
      return;
    }

    filteredResults.forEach((r) => {
      const meta = TIER_META[r.tier_key] || TIER_META.medium;
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:700; color:#1D2739;">${escapeHtml(r.student_name || 'غير محدد (سري)')}</td>
        <td>${escapeHtml(r.grade)}${r.section ? ` <span style="color:#64748B;">(${escapeHtml(r.section)})</span>` : ''}</td>
        <td>${escapeHtml(r.school || '—')}</td>
        <td style="font-weight:700; direction:ltr; text-align:center;">${r.total_score} / 285 <span style="color:#4D7DB3;">(${r.pct_total}%)</span></td>
        <td style="text-align:center;">
          <span class="tier-pill" style="background:${meta.bg}; color:${meta.color}; border:1px solid ${meta.color};">${escapeHtml(r.tier_label || meta.label)}</span>
        </td>
        <td>
          <div class="mini-factors">
            <span>أهداف: <b>${Math.round((r.goals_score / 25) * 100)}%</b></span>
            <span>كفاءة: <b>${Math.round((r.efficacy_score / 75) * 100)}%</b></span>
            <span>مدرسة: <b>${Math.round((r.school_score / 95) * 100)}%</b></span>
            <span>عادات: <b>${Math.round((r.habits_score / 50) * 100)}%</b></span>
            <span>أسرة: <b>${Math.round((r.family_score / 35) * 100)}%</b></span>
          </div>
        </td>
        <td style="white-space:nowrap; font-size:12.5px; color:#64748B;">${formatArDate(r.created_at)}</td>
        <td style="white-space:nowrap;">
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn-sm btn-pdf" data-action="pdf" data-id="${escapeHtml(r.id)}">PDF</button>
            <button type="button" class="btn-sm btn-del" data-action="del" data-id="${escapeHtml(r.id)}">حذف</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  function populatePdfForRow(r) {
    const meta = TIER_META[r.tier_key] || TIER_META.medium;
    const tierObj = DATA.classifyScore(Number(r.total_score) || 150, 'full');

    $('pdf-student-name').textContent = r.student_name || 'غير محدد (سري)';
    $('pdf-student-grade').textContent = r.grade + (r.section ? ` (${r.section})` : '');
    $('pdf-student-school').textContent = r.school || '—';
    $('pdf-report-date').textContent = formatArDate(r.created_at);

    $('pdf-total-score').textContent = `${r.total_score} / 285`;
    $('pdf-total-pct').textContent = `${r.pct_total}%`;
    $('pdf-tier-label').textContent = r.tier_label || meta.label;
    $('pdf-tier-label').style.background = meta.color;
    $('pdf-tier-summary').textContent = tierObj.summary;

    const defs = [
      { id: 'goals', title: 'أولاً: عامل الأهداف', shortTitle: 'الأهداف', score: r.goals_score, max: 25, color: '#4D7DB3' },
      { id: 'efficacy', title: 'ثانياً: الكفاءة الذاتية للتعلّم والأداء', shortTitle: 'الكفاءة الذاتية', score: r.efficacy_score, max: 75, color: '#3CB5B1' },
      { id: 'school', title: 'ثالثاً: البيئة المدرسية', shortTitle: 'البيئة المدرسية', score: r.school_score, max: 95, color: '#4BA46E' },
      { id: 'habits', title: 'رابعاً: العادات الدراسية', shortTitle: 'العادات الدراسية', score: r.habits_score, max: 50, color: '#1D2739' },
      { id: 'anxiety', title: 'خامساً: قلق الاختبار الإيجابي', shortTitle: 'قلق الاختبار الإيجابي', score: r.anxiety_score, max: 5, color: '#7B57EA' },
      { id: 'family', title: 'سادساً: البيئة الأسرية', shortTitle: 'البيئة الأسرية', score: r.family_score, max: 35, color: '#BEB39A' },
    ];

    const tbody = $('pdf-factors-tbody');
    tbody.innerHTML = '';
    const enriched = defs.map((d) => {
      const pct = Math.round(((Number(d.score) || 0) / d.max) * 100);
      const statusLabel = pct < 55 ? 'يحتاج دعم وتطوير' : pct < 75 ? 'جيد وقابل للنمو' : 'ممتاز';
      return { ...d, pct, statusLabel };
    });

    enriched.forEach((f) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:700; color:#1D2739;">${escapeHtml(f.title)}</td>
        <td style="text-align:center; direction:ltr; font-weight:700;">${f.score} / ${f.max}</td>
        <td style="width:180px;">
          <div style="background:#E2E8F0; height:10px; border-radius:999px; overflow:hidden;">
            <div style="width:${f.pct}%; height:100%; background:${f.color};"></div>
          </div>
        </td>
        <td style="text-align:center; font-weight:700; color:${f.color};">${f.pct}%</td>
        <td style="text-align:center;">${escapeHtml(f.statusLabel)}</td>
      `;
      tbody.appendChild(tr);
    });

    const lowest = [...enriched].sort((a, b) => a.pct - b.pct).slice(0, 2);
    const recsEl = $('pdf-recommendations');
    recsEl.innerHTML = '';
    lowest.forEach((g) => {
      const p = document.createElement('div');
      p.style.marginBottom = '6px';
      p.innerHTML = `• <strong>${escapeHtml(g.shortTitle)} (${g.pct}%):</strong> ${escapeHtml(DATA.FACTOR_TIPS[g.id])}`;
      recsEl.appendChild(p);
    });
  }

  async function downloadStudentPdf(row) {
    if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
      showToast('مكتبات PDF غير محملة.');
      return;
    }
    showToast('جاري تجهيز ملف PDF...');
    populatePdfForRow(row);
    const sheet = $('pdf-report-sheet');
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 80)));

    const canvas = await window.html2canvas(sheet, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
    });
    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = 210;
    const pageH = 297;
    const imgH = (canvas.height * pageW) / canvas.width;
    if (imgH <= pageH) {
      doc.addImage(imgData, 'PNG', 0, 0, pageW, imgH, undefined, 'FAST');
    } else {
      const scaleW = (pageH / imgH) * pageW;
      doc.addImage(imgData, 'PNG', (pageW - scaleW) / 2, 0, scaleW, pageH, undefined, 'FAST');
    }
    const cleanName = (row.student_name || 'طالب').replace(/[\\/:*?"<>|]/g, '_').replace(/\s+/g, '_').slice(0, 40);
    doc.save(`تقرير_الدافعية_${cleanName}.pdf`);
    showToast('تم تحميل التقرير بنجاح');
  }

  async function deleteStudentRow(id) {
    if (isDemoDashboard) {
      allResults = allResults.filter((r) => r.id !== id);
      applyFilters();
      showToast('تم حذف السجل من المعاينة التجريبية');
      return;
    }
    if (!window.confirm('هل أنت متأكد من حذف نتيجة هذا الطالب نهائياً؟')) return;
    try {
      const res = await fetch(`${API_URL}?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: apiHeaders(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      allResults = allResults.filter((r) => r.id !== id);
      applyFilters();
      showToast('تم حذف النتيجة بنجاح');
    } catch (err) {
      showToast('تعذّر حذف النتيجة: ' + (err && err.message ? err.message : ''));
    }
  }

  function exportCsv() {
    if (filteredResults.length === 0) {
      showToast('لا توجد نتائج لتصديرها');
      return;
    }
    const headers = [
      'الاسم',
      'الصف',
      'الفصل',
      'المدرسة',
      'الدرجة الكلية (285)',
      'النسبة %',
      'المستوى',
      'الأهداف (25)',
      'الكفاءة الذاتية (75)',
      'البيئة المدرسية (95)',
      'العادات الدراسية (50)',
      'قلق الاختبار الإيجابي (5)',
      'البيئة الأسرية (35)',
      'التاريخ',
    ];
    const escCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = filteredResults.map((r) => [
      r.student_name || 'غير محدد (سري)',
      r.grade,
      r.section || '',
      r.school || '',
      r.total_score,
      r.pct_total,
      r.tier_label,
      r.goals_score,
      r.efficacy_score,
      r.school_score,
      r.habits_score,
      r.anxiety_score,
      r.family_score,
      formatArDate(r.created_at),
    ]);

    const csv = '\uFEFF' + [headers, ...rows].map((row) => row.map(escCsv).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'نتائج_مقياس_الدافعية.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('تم تصدير ملف Excel (CSV) بنجاح');
  }

  function loadDemoDashboard() {
    isDemoDashboard = true;
    allResults = [
      {
        id: 'demo-1',
        created_at: new Date().toISOString(),
        student_name: 'خالد بن عبدالله القحطاني',
        grade: 'ثاني متوسط',
        section: '2 / أ',
        school: 'متوسطة الملك عبدالعزيز',
        total_score: 237,
        pct_total: 83,
        tier_key: 'high',
        tier_label: 'مرتفع',
        goals_score: 23,
        efficacy_score: 60,
        school_score: 83,
        habits_score: 35,
        anxiety_score: 4,
        family_score: 32,
      },
      {
        id: 'demo-2',
        created_at: new Date(Date.now() - 86400000).toISOString(),
        student_name: 'سعد بن محمد الدوسري',
        grade: 'أول متوسط',
        section: '1 / ب',
        school: 'متوسطة الملك عبدالعزيز',
        total_score: 132,
        pct_total: 46,
        tier_key: 'low',
        tier_label: 'ضعيف',
        goals_score: 14,
        efficacy_score: 32,
        school_score: 45,
        habits_score: 20,
        anxiety_score: 2,
        family_score: 19,
      },
      {
        id: 'demo-3',
        created_at: new Date(Date.now() - 172800000).toISOString(),
        student_name: 'غير محدد (سري)',
        grade: 'ثالث متوسط',
        section: '3 / ج',
        school: 'متوسطة الملك عبدالعزيز',
        total_score: 256,
        pct_total: 90,
        tier_key: 'very_high',
        tier_label: 'مرتفع جداً',
        goals_score: 24,
        efficacy_score: 68,
        school_score: 86,
        habits_score: 42,
        anxiety_score: 5,
        family_score: 31,
      },
    ];
    showMainScreen();
    applyFilters();
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('demo') === 'dashboard') {
      loadDemoDashboard();
    } else {
      checkConfiguredStatus();
    }

    // Setup form
    $('btn-setup-submit').addEventListener('click', async () => {
      const p1 = ($('setup-pass1').value || '').trim();
      const p2 = ($('setup-pass2').value || '').trim();
      const err = $('setup-error');
      if (p1.length < 6) {
        err.textContent = 'يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.';
        err.style.display = 'block';
        return;
      }
      if (p1 !== p2) {
        err.textContent = 'كلمتا المرور غير متطابقتين.';
        err.style.display = 'block';
        return;
      }
      err.style.display = 'none';
      const btn = $('btn-setup-submit');
      btn.disabled = true;
      btn.textContent = 'جاري الحفظ...';
      try {
        const res = await fetch(`${API_URL}?action=setup`, {
          method: 'POST',
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: p1 }),
        });
        const data = await res.json();
        if (!res.ok) {
          err.textContent = data.error || 'تعذر حفظ كلمة المرور';
          err.style.display = 'block';
          return;
        }
        passcode = p1;
        showToast('تم إعداد كلمة المرور بنجاح');
        await fetchResults();
      } catch (e) {
        err.textContent = 'تعذر الاتصال بالخادم.';
        err.style.display = 'block';
      } finally {
        btn.disabled = false;
        btn.textContent = 'حفظ كلمة المرور والدخول ◀';
      }
    });

    // Login form
    $('btn-login-submit').addEventListener('click', async () => {
      const val = ($('dash-passcode').value || '').trim();
      const err = $('login-error');
      if (!val) {
        err.textContent = 'فضلاً أدخل كلمة المرور.';
        err.style.display = 'block';
        return;
      }
      err.style.display = 'none';
      passcode = val;
      const btn = $('btn-login-submit');
      btn.disabled = true;
      btn.textContent = 'جاري التحقق...';
      await fetchResults(false);
      btn.disabled = false;
      btn.textContent = 'دخول للوحة النتائج ◀';
    });

    $('dash-passcode').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') $('btn-login-submit').click();
    });

    // Filters
    $('filter-search').addEventListener('input', applyFilters);
    $('filter-grade').addEventListener('change', applyFilters);
    $('filter-tier').addEventListener('change', applyFilters);

    // Table row actions
    $('results-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const row = allResults.find((r) => String(r.id) === String(id));
      if (!row) return;
      if (btn.dataset.action === 'pdf') {
        downloadStudentPdf(row);
      } else if (btn.dataset.action === 'del') {
        deleteStudentRow(id);
      }
    });

    // Toolbar buttons
    $('btn-export-csv').addEventListener('click', exportCsv);
    $('btn-refresh').addEventListener('click', () => {
      if (isDemoDashboard) {
        showToast('وضع معاينة تجريبية');
        return;
      }
      fetchResults();
      showToast('تم تحديث النتائج');
    });
    $('btn-logout').addEventListener('click', () => {
      sessionStorage.removeItem(SESSION_KEY);
      passcode = '';
      allResults = [];
      $('dash-passcode').value = '';
      showAuthScreen('login');
    });

    // Change password modal
    $('btn-open-pass-modal').addEventListener('click', () => {
      $('new-pass1').value = '';
      $('new-pass2').value = '';
      $('pass-modal-msg').textContent = '';
      $('pass-modal').classList.add('open');
    });
    $('btn-close-pass-modal').addEventListener('click', () => {
      $('pass-modal').classList.remove('open');
    });
    $('btn-save-new-pass').addEventListener('click', async () => {
      const p1 = ($('new-pass1').value || '').trim();
      const p2 = ($('new-pass2').value || '').trim();
      const msg = $('pass-modal-msg');
      if (p1.length < 6) {
        msg.textContent = 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.';
        return;
      }
      if (p1 !== p2) {
        msg.textContent = 'كلمتا المرور غير متطابقتين.';
        return;
      }
      if (isDemoDashboard) {
        msg.textContent = 'غير متاح في وضع المعاينة.';
        return;
      }
      msg.textContent = 'جاري التحديث...';
      try {
        const res = await fetch(`${API_URL}?action=change-password`, {
          method: 'POST',
          headers: apiHeaders(),
          body: JSON.stringify({ newPasscode: p1 }),
        });
        const data = await res.json();
        if (!res.ok) {
          msg.textContent = data.error || 'تعذّر تغيير كلمة المرور';
          return;
        }
        passcode = p1;
        sessionStorage.setItem(SESSION_KEY, p1);
        $('pass-modal').classList.remove('open');
        showToast('تم تغيير كلمة المرور بنجاح');
      } catch (_) {
        msg.textContent = 'حدث خطأ أثناء الاتصال بالخادم.';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
