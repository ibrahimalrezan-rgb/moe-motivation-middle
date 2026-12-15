(function () {
  'use strict';

  const DATA = window.MOE_SCALE_DATA;
  const STORAGE_KEY = 'moe_motivation_quiz_v1';
  const SUPABASE_URL = 'https://tbddscycjkvqgcqhcszv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_DP0c6znUeZKonHfPWe73wA_2tc7FMQs';

  let isDemoMode = false;
  let hasSubmittedCurrentAttempt = false;

  const state = {
    mode: 'full', // 'full' | 'quick'
    currentStep: 0,
    student: {
      name: '',
      grade: 'أول متوسط',
      section: '',
      school: '',
      teacherEmail: '',
      familySize: '',
      fatherEdu: '',
      motherEdu: '',
    },
    answers: {},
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

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        state.mode = 'full';
        if (typeof parsed.currentStep === 'number') state.currentStep = parsed.currentStep;
        if (parsed.student) Object.assign(state.student, parsed.student);
        if (parsed.answers && typeof parsed.answers === 'object') state.answers = parsed.answers;
      }
    } catch (_) {
      // Ignore malformed state
    }
  }

  function switchScreen(screenId) {
    ['screen-welcome', 'screen-quiz', 'screen-results'].forEach((id) => {
      const el = $(id);
      if (el) el.classList.toggle('active', id === screenId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getActiveItems() {
    return DATA.getItemsByMode(state.mode);
  }

  function getActiveFactors() {
    const items = getActiveItems();
    return DATA.FACTORS.map((f) => {
      const fItems = items.filter((it) => it.factor === f.id);
      return {
        ...f,
        items: fItems,
        activeMax: fItems.length * 5,
      };
    }).filter((f) => f.items.length > 0);
  }

  function syncWelcomeInputs() {
    $('student-name').value = state.student.name || '';
    $('student-grade').value = state.student.grade || 'أول متوسط';
    $('student-section').value = state.student.section || '';
    $('student-school').value = state.student.school || '';
    $('teacher-email').value = state.student.teacherEmail || '';
    $('family-size').value = state.student.familySize || '';
    $('father-edu').value = state.student.fatherEdu || '';
    $('mother-edu').value = state.student.motherEdu || '';
  }

  function readWelcomeInputs() {
    state.student.name = $('student-name').value.trim();
    state.student.grade = $('student-grade').value;
    state.student.section = $('student-section').value.trim();
    state.student.school = $('student-school').value.trim();
    state.student.teacherEmail = $('teacher-email').value.trim();
    state.student.familySize = $('family-size').value.trim();
    state.student.fatherEdu = $('father-edu').value;
    state.student.motherEdu = $('mother-edu').value;
    saveState();
  }

  function updateQuizProgress() {
    const items = getActiveItems();
    let answered = 0;
    items.forEach((it) => {
      if (state.answers[it.id] >= 1 && state.answers[it.id] <= 5) answered++;
    });
    const pct = items.length ? Math.round((answered / items.length) * 100) : 0;
    $('quiz-progress-text').textContent = `تمت الإجابة على ${answered} من ${items.length} عبارة`;
    $('quiz-progress-pct').textContent = `${pct}%`;
    $('quiz-progress-fill').style.width = `${pct}%`;
  }

  function renderQuizStep() {
    const factors = getActiveFactors();
    if (state.currentStep < 0) state.currentStep = 0;
    if (state.currentStep >= factors.length) state.currentStep = factors.length - 1;
    const factor = factors[state.currentStep];

    // Tabs
    const tabsEl = $('quiz-tabs');
    tabsEl.innerHTML = '';
    factors.forEach((f, idx) => {
      const doneCount = f.items.filter((it) => state.answers[it.id] >= 1).length;
      const isDone = doneCount === f.items.length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'factor-tab' + (idx === state.currentStep ? ' active' : '') + (isDone ? ' done' : '');
      btn.innerHTML = `<span>${escapeHtml(f.shortTitle)}</span><small>${doneCount}/${f.items.length}</small>`;
      btn.addEventListener('click', () => {
        state.currentStep = idx;
        saveState();
        renderQuizStep();
      });
      tabsEl.appendChild(btn);
    });

    // Factor Banner
    $('quiz-factor-badge').textContent = `المحور ${state.currentStep + 1} من ${factors.length}`;
    $('quiz-factor-badge').style.background = factor.color;
    $('quiz-factor-title').textContent = factor.title;
    $('quiz-factor-desc').textContent = factor.description;

    // Questions
    const listEl = $('quiz-questions-list');
    listEl.innerHTML = '';
    $('quiz-error').style.display = 'none';

    factor.items.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'q-card';
      card.dataset.qid = String(item.id);
      const selectedVal = state.answers[item.id] || 0;

      let optsHtml = '';
      DATA.LIKERT_OPTIONS.forEach((opt) => {
        const activeCls = selectedVal === opt.value ? ' selected' : '';
        optsHtml += `
          <button type="button" class="likert-btn${activeCls}" data-qid="${item.id}" data-val="${opt.value}">
            <span class="likert-score">${opt.value}</span>
            <span class="likert-label">${opt.label}</span>
          </button>`;
      });

      card.innerHTML = `
        <div class="q-head">
          <div class="q-num" style="background:${factor.color};">${idx + 1}</div>
          <div class="q-meta">
            <span class="q-sub">${escapeHtml(item.subscale)}</span>
            <div class="q-text">${escapeHtml(item.text)}</div>
          </div>
        </div>
        <div class="likert-grid">${optsHtml}</div>
      `;
      listEl.appendChild(card);
    });

    listEl.querySelectorAll('.likert-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = parseInt(btn.dataset.qid, 10);
        const val = parseInt(btn.dataset.val, 10);
        state.answers[qid] = val;
        saveState();

        const parentCard = btn.closest('.q-card');
        parentCard.classList.remove('unanswered');
        parentCard.querySelectorAll('.likert-btn').forEach((b) => {
          b.classList.toggle('selected', parseInt(b.dataset.val, 10) === val);
        });
        $('quiz-error').style.display = 'none';
        updateQuizProgress();

        // Update current tab counter
        const doneCount = factor.items.filter((it) => state.answers[it.id] >= 1).length;
        const activeTab = $('quiz-tabs').children[state.currentStep];
        if (activeTab) {
          activeTab.querySelector('small').textContent = `${doneCount}/${factor.items.length}`;
          activeTab.classList.toggle('done', doneCount === factor.items.length);
        }
      });
    });

    $('btn-prev-step').disabled = state.currentStep === 0;
    const isLast = state.currentStep === factors.length - 1;
    $('btn-next-step').textContent = isLast ? 'عرض النتيجة النهائية ✓' : 'المحور التالي ◀';

    updateQuizProgress();
  }

  function validateStep(factor) {
    const missing = factor.items.filter((it) => !(state.answers[it.id] >= 1 && state.answers[it.id] <= 5));
    if (missing.length === 0) return true;

    missing.forEach((m) => {
      const card = document.querySelector(`.q-card[data-qid="${m.id}"]`);
      if (card) card.classList.add('unanswered');
    });
    const firstCard = document.querySelector(`.q-card[data-qid="${missing[0].id}"]`);
    if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const errEl = $('quiz-error');
    errEl.textContent = `يرجى الإجابة على جميع عبارات هذا المحور (${missing.length} عبارة متبقية) قبل المتابعة.`;
    errEl.style.display = 'block';
    return false;
  }

  function computeReport() {
    const items = getActiveItems();
    const factors = getActiveFactors();
    let totalScore = 0;
    const maxScore = items.length * 5;

    const factorResults = factors.map((f) => {
      let fScore = 0;
      f.items.forEach((it) => {
        fScore += state.answers[it.id] || 0;
      });
      totalScore += fScore;
      const pct = Math.round((fScore / f.activeMax) * 100);
      let statusLabel = 'ممتاز';
      let statusColor = '#4BA46E';
      if (pct < 55) {
        statusLabel = 'يحتاج دعم وتطوير';
        statusColor = '#7B57EA';
      } else if (pct < 75) {
        statusLabel = 'جيد وقابل للنمو';
        statusColor = '#4D7DB3';
      }
      return {
        id: f.id,
        title: f.title,
        shortTitle: f.shortTitle,
        color: f.color,
        bgTint: f.bgTint,
        score: fScore,
        max: f.activeMax,
        pct,
        statusLabel,
        statusColor,
        tip: DATA.FACTOR_TIPS[f.id],
      };
    });

    const pctTotal = Math.round((totalScore / maxScore) * 100);
    const tier = DATA.classifyScore(totalScore, state.mode);

    const sortedDesc = [...factorResults].sort((a, b) => b.pct - a.pct);
    const sortedAsc = [...factorResults].sort((a, b) => a.pct - b.pct);

    const strengths = sortedDesc.slice(0, 2);
    const growthAreas = sortedAsc.slice(0, 2);

    const dateStr = new Date().toLocaleDateString('ar-SA-u-nu-latn', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return {
      mode: state.mode,
      modeLabel: state.mode === 'quick' ? 'الاختبار السريع (12 عبارة)' : 'المقياس الرسمي الكامل (57 فقرة)',
      student: { ...state.student },
      totalScore,
      maxScore,
      pctTotal,
      tier,
      factorResults,
      strengths,
      growthAreas,
      dateStr,
    };
  }

  function renderResults() {
    const report = computeReport();
    window.__LAST_REPORT = report;

    const metaParts = [
      `الطالب/ـة: ${report.student.name || 'غير محدد (سري)'}`,
      `الصف: ${report.student.grade || 'المرحلة المتوسطة'}`,
    ];
    if (report.student.section) metaParts.push(`الفصل: ${report.student.section}`);
    if (report.student.school) metaParts.push(`المدرسة: ${report.student.school}`);
    $('res-student-meta').textContent = metaParts.join('  •  ');

    // Circular Ring
    const radius = 64;
    const circ = 2 * Math.PI * radius;
    const fg = $('res-score-ring-fg');
    fg.style.strokeDasharray = `${circ}`;
    fg.style.strokeDashoffset = `${circ * (1 - report.pctTotal / 100)}`;
    fg.style.stroke = report.tier.color;

    $('res-score-num').textContent = report.totalScore;
    $('res-score-max').textContent = `من ${report.maxScore}`;
    $('res-score-pct').textContent = `${report.pctTotal}%`;

    const badge = $('res-tier-badge');
    badge.textContent = `مستوى الدافعية: ${report.tier.label}`;
    badge.style.background = report.tier.color;
    badge.style.color = '#ffffff';

    $('res-tier-sub').textContent = report.tier.badgeText;
    $('res-tier-summary').textContent = report.tier.summary;

    const counselorAlert = $('res-counselor-alert');
    counselorAlert.style.display = report.tier.needsCounselorSupport ? 'flex' : 'none';

    // Factors breakdown
    const fList = $('res-factors-list');
    fList.innerHTML = '';
    report.factorResults.forEach((f) => {
      const row = document.createElement('div');
      row.className = 'factor-res-row';
      row.innerHTML = `
        <div class="factor-res-top">
          <div class="factor-res-name">${escapeHtml(f.title)}</div>
          <div class="factor-res-vals">
            <span class="status-pill" style="background:${f.bgTint}; color:${f.statusColor};">${f.statusLabel}</span>
            <strong style="direction:ltr;">${f.score} / ${f.max} (${f.pct}%)</strong>
          </div>
        </div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${f.pct}%; background:${f.color};"></div>
        </div>
      `;
      fList.appendChild(row);
    });

    // Strengths & Tips
    const strEl = $('res-strengths-list');
    strEl.innerHTML = '';
    report.strengths.forEach((s) => {
      const li = document.createElement('div');
      li.className = 'insight-item strength';
      li.innerHTML = `<strong>${escapeHtml(s.shortTitle)} (${s.pct}%)</strong><p>أحد أبرز جوانب تميزك الحالية؛ استمر في استثمار هذا المحور لتحقيق أعلى الدرجات.</p>`;
      strEl.appendChild(li);
    });

    const tipsEl = $('res-tips-list');
    tipsEl.innerHTML = '';
    report.growthAreas.forEach((g) => {
      const li = document.createElement('div');
      li.className = 'insight-item tip';
      li.innerHTML = `<strong>${escapeHtml(g.shortTitle)} (${g.pct}%)</strong><p>${escapeHtml(g.tip)}</p>`;
      tipsEl.appendChild(li);
    });

    populatePdfSheet(report);
    submitResultToSupabase(report);
  }

  function setSyncBanner(kind, htmlContent) {
    const el = $('res-sync-status');
    if (!el) return;
    el.className = `sync-banner ${kind}`;
    el.innerHTML = htmlContent;
    el.style.display = 'flex';
  }

  async function submitResultToSupabase(report) {
    if (isDemoMode) {
      setSyncBanner('info', '<span>معاينة نتائج تجريبية (لا يتم إرسالها للقاعدة).</span>');
      return;
    }
    if (hasSubmittedCurrentAttempt) return;

    const byId = {};
    report.factorResults.forEach((f) => {
      byId[f.id] = f.score;
    });

    const famNum = report.student.familySize ? parseInt(report.student.familySize, 10) : null;
    const validFam = famNum && famNum >= 1 && famNum <= 30 ? famNum : null;

    const payload = {
      student_name: report.student.name || 'غير محدد (سري)',
      grade: report.student.grade || 'أول متوسط',
      section: report.student.section || '',
      school: report.student.school || '',
      family_size: validFam,
      father_edu: report.student.fatherEdu || '',
      mother_edu: report.student.motherEdu || '',
      total_score: report.totalScore,
      max_score: 285,
      pct_total: report.pctTotal,
      tier_key: report.tier.key,
      tier_label: report.tier.label,
      goals_score: byId.goals || 0,
      efficacy_score: byId.efficacy || 0,
      school_score: byId.school || 0,
      habits_score: byId.habits || 0,
      anxiety_score: byId.anxiety || 0,
      family_score: byId.family || 0,
      answers: state.answers,
    };

    setSyncBanner('pending', '<span>جاري حفظ وإرسال نتيجتك إلى لوحة الموجه الطلابي...</span>');

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/moe_motivation_results`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errTxt = await res.text().catch(() => '');
        throw new Error(errTxt ? `HTTP ${res.status}: ${errTxt.slice(0, 120)}` : `HTTP ${res.status}`);
      }
      hasSubmittedCurrentAttempt = true;
      setSyncBanner(
        'success',
        '<span>✓ تم حفظ وإرسال نتيجتك تلقائياً إلى لوحة الموجه الطلابي : أحمد إبراهيم الريزان</span>'
      );
      showToast('✓ تم إرسال نتيجتك إلى لوحة الموجه الطلابي بنجاح');
    } catch (err) {
      const detail = err && err.message ? ` (${escapeHtml(err.message)})` : '';
      setSyncBanner(
        'error',
        `<span>تعذّر الإرسال التلقائي للوحة الموجه${detail}، يمكنك تحميل ملف PDF أو إعادة المحاولة.</span><button type="button" id="btn-retry-sync" class="btn btn-outline" style="padding:6px 14px; font-size:13px;">إعادة المحاولة</button>`
      );
      const retryBtn = $('btn-retry-sync');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => submitResultToSupabase(report));
      }
    }
  }

  function populatePdfSheet(report) {
    $('pdf-student-name').textContent = report.student.name || 'غير محدد (سري)';
    $('pdf-student-grade').textContent = report.student.grade + (report.student.section ? ` (${report.student.section})` : '');
    $('pdf-student-school').textContent = report.student.school || '—';
    $('pdf-report-date').textContent = report.dateStr;

    $('pdf-total-score').textContent = `${report.totalScore} / ${report.maxScore}`;
    $('pdf-total-pct').textContent = `${report.pctTotal}%`;
    $('pdf-tier-label').textContent = report.tier.label;
    $('pdf-tier-label').style.background = report.tier.color;
    $('pdf-tier-summary').textContent = report.tier.summary;

    const tbody = $('pdf-factors-tbody');
    tbody.innerHTML = '';
    report.factorResults.forEach((f) => {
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

    const recsEl = $('pdf-recommendations');
    recsEl.innerHTML = '';
    report.growthAreas.forEach((g) => {
      const p = document.createElement('div');
      p.style.marginBottom = '6px';
      p.innerHTML = `• <strong>${escapeHtml(g.shortTitle)} (${g.pct}%):</strong> ${escapeHtml(g.tip)}`;
      recsEl.appendChild(p);
    });
  }

  function sanitizeFilename(name) {
    return (name || 'طالب')
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, '_')
      .slice(0, 40);
  }

  async function buildPdfBlob() {
    const report = window.__LAST_REPORT || computeReport();
    populatePdfSheet(report);

    const sheet = $('pdf-report-sheet');
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 80)));

    if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) {
      throw new Error('مكتبات إنشاء ملف PDF غير محملة.');
    }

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
    const imgW = pageW;
    const imgH = (canvas.height * imgW) / canvas.width;

    if (imgH <= pageH) {
      doc.addImage(imgData, 'PNG', 0, 0, imgW, imgH, undefined, 'FAST');
    } else if (imgH <= 330) {
      // Fit neatly on a single A4 page with proportional scaling
      const scaleW = (pageH / imgH) * imgW;
      const offsetX = (pageW - scaleW) / 2;
      doc.addImage(imgData, 'PNG', offsetX, 0, scaleW, pageH, undefined, 'FAST');
    } else {
      let heightLeft = imgH;
      let position = 0;
      doc.addImage(imgData, 'PNG', 0, position, imgW, imgH, undefined, 'FAST');
      heightLeft -= pageH;
      while (heightLeft > 2) {
        position = heightLeft - imgH;
        doc.addPage();
        doc.addImage(imgData, 'PNG', 0, position, imgW, imgH, undefined, 'FAST');
        heightLeft -= pageH;
      }
    }

    const filename = `تقرير_الدافعية_${sanitizeFilename(report.student.name)}.pdf`;
    const blob = doc.output('blob');
    return { blob, doc, filename };
  }

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function buildSummaryText(report) {
    const lines = [
      'نتيجة مقياس الدافعية للتعلّم — المرحلة المتوسطة',
      `الطالب/ـة: ${report.student.name || 'غير محدد (سري)'} | الصف: ${report.student.grade}`,
      report.student.school ? `المدرسة: ${report.student.school}` : '',
      `الدرجة الكلية: ${report.totalScore} من ${report.maxScore} (${report.pctTotal}%)`,
      `مستوى الدافعية: ${report.tier.label}`,
      '--- تفاصيل المحاور ---',
      ...report.factorResults.map((f) => `• ${f.shortTitle}: ${f.score}/${f.max} (${f.pct}%)`),
      '--- التوصيات ---',
      ...report.growthAreas.map((g) => `• ${g.shortTitle}: ${g.tip}`),
      `التاريخ: ${report.dateStr}`,
      'الموجه الطلابي : أحمد إبراهيم الريزان',
    ].filter(Boolean);
    return lines.join('\n');
  }

  function openSendModal() {
    const modal = $('send-modal');
    if (!modal) return;
    $('modal-email-input').value = state.student.teacherEmail || '';
    $('modal-status-msg').textContent = '';
    modal.classList.add('open');
  }

  function closeSendModal() {
    const modal = $('send-modal');
    if (modal) modal.classList.remove('open');
  }

  function fillDemoStudent(goTo) {
    state.mode = 'full';
    state.student = {
      name: 'خالد بن عبدالله القحطاني',
      grade: 'ثاني متوسط',
      section: '2 / أ',
      school: 'متوسطة الملك عبدالعزيز',
      teacherEmail: 'counselor@moe.gov.sa',
      familySize: '5',
      fatherEdu: 'مؤهل جامعي',
      motherEdu: 'مؤهل جامعي',
    };
    const sampleScores = [5, 4, 5, 5, 4, 4, 5, 4, 4, 3, 4, 3, 4, 4, 5, 4, 5, 4, 4, 3, 4, 5, 4, 5, 4, 4, 3, 4, 5, 4, 5, 4, 5, 4, 4, 5, 4, 5, 5, 3, 4, 3, 3, 4, 3, 4, 3, 4, 4, 4, 4, 5, 4, 4, 5, 5, 5];
    state.answers = {};
    DATA.ITEMS_57.forEach((it, idx) => {
      state.answers[it.id] = sampleScores[idx % sampleScores.length];
    });
    state.currentStep = 0;
    saveState();
    syncWelcomeInputs();

    if (goTo === 'quiz') {
      switchScreen('screen-quiz');
      renderQuizStep();
    } else if (goTo === 'results') {
      switchScreen('screen-results');
      renderResults();
    } else if (goTo === 'modal') {
      switchScreen('screen-results');
      renderResults();
      openSendModal();
    }
  }

  async function init() {
    loadState();
    syncWelcomeInputs();

    // Start Quiz button (student name is optional)
    $('btn-start-quiz').addEventListener('click', () => {
      readWelcomeInputs();
      $('welcome-error').style.display = 'none';
      state.currentStep = 0;
      hasSubmittedCurrentAttempt = false;
      saveState();
      switchScreen('screen-quiz');
      renderQuizStep();
    });

    // Quiz Navigation
    $('btn-back-home').addEventListener('click', () => {
      switchScreen('screen-welcome');
    });

    $('btn-prev-step').addEventListener('click', () => {
      if (state.currentStep > 0) {
        state.currentStep--;
        saveState();
        renderQuizStep();
      }
    });

    $('btn-next-step').addEventListener('click', () => {
      const factors = getActiveFactors();
      const currentFactor = factors[state.currentStep];
      if (!validateStep(currentFactor)) return;

      if (state.currentStep < factors.length - 1) {
        state.currentStep++;
        saveState();
        renderQuizStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Verify all items in all factors are answered
        const items = getActiveItems();
        const firstUnanswered = items.findIndex((it) => !(state.answers[it.id] >= 1));
        if (firstUnanswered !== -1) {
          const missingItem = items[firstUnanswered];
          const fIdx = factors.findIndex((f) => f.id === missingItem.factor);
          state.currentStep = fIdx >= 0 ? fIdx : 0;
          saveState();
          renderQuizStep();
          validateStep(factors[state.currentStep]);
          return;
        }
        switchScreen('screen-results');
        renderResults();
      }
    });

    // Results Actions
    $('btn-download-pdf').addEventListener('click', async () => {
      const btn = $('btn-download-pdf');
      const oldText = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = 'جاري تجهيز ملف PDF...';
      try {
        const { blob, filename } = await buildPdfBlob();
        triggerBlobDownload(blob, filename);
        showToast('تم تحميل التقرير بصيغة PDF بنجاح!');
      } catch (err) {
        showToast('تعذّر إنشاء PDF: ' + (err && err.message ? err.message : 'خطأ غير متوقع'));
      } finally {
        btn.disabled = false;
        btn.innerHTML = oldText;
      }
    });

    $('btn-open-send-modal').addEventListener('click', openSendModal);
    $('btn-close-modal').addEventListener('click', closeSendModal);
    $('send-modal').addEventListener('click', (e) => {
      if (e.target === $('send-modal')) closeSendModal();
    });

    $('btn-print-report').addEventListener('click', () => {
      window.print();
    });

    $('btn-retake-quiz').addEventListener('click', () => {
      state.answers = {};
      state.currentStep = 0;
      hasSubmittedCurrentAttempt = false;
      isDemoMode = false;
      saveState();
      switchScreen('screen-welcome');
      showToast('تمت إعادة تهيئة المقياس لمحاولة جديدة.');
    });

    // Modal Send Buttons
    $('btn-web-share-pdf').addEventListener('click', async () => {
      const status = $('modal-status-msg');
      status.textContent = 'جاري تجهيز ملف PDF للمشاركة...';
      try {
        const { blob, filename } = await buildPdfBlob();
        const file = new File([blob], filename, { type: 'application/pdf' });
        const report = window.__LAST_REPORT || computeReport();
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `تقرير الدافعية — ${report.student.name}`,
            text: `نتيجة مقياس الدافعية للتعلّم: ${report.totalScore}/${report.maxScore} (${report.tier.label})`,
            files: [file],
          });
          status.textContent = 'تمت مشاركة ملف PDF بنجاح!';
        } else {
          triggerBlobDownload(blob, filename);
          status.textContent = 'المتصفح الحالي لا يدعم إرفاق الملفات مباشرة بالمشاركة، لذا تم تحميل ملف PDF تلقائياً لإرساله عبر البريد أو الواتساب.';
        }
      } catch (err) {
        if (err && err.name === 'AbortError') {
          status.textContent = 'تم إلغاء المشاركة.';
        } else {
          status.textContent = 'حدث خطأ أثناء تجهيز الملف: ' + (err && err.message ? err.message : '');
        }
      }
    });

    $('btn-email-pdf').addEventListener('click', async () => {
      const status = $('modal-status-msg');
      const email = $('modal-email-input').value.trim();
      state.student.teacherEmail = email;
      saveState();

      status.textContent = 'جاري تحميل ملف PDF وفتح البريد الإلكتروني...';
      try {
        const { blob, filename } = await buildPdfBlob();
        triggerBlobDownload(blob, filename);
        const report = window.__LAST_REPORT || computeReport();
        const subject = encodeURIComponent(`تقرير مقياس الدافعية - ${report.student.name} (${report.student.grade})`);
        const body = encodeURIComponent(
          buildSummaryText(report) +
            `\n\n(ملاحظة: يرجى إرفاق ملف PDF الذي تم تحميله باسم: ${filename})`
        );
        const mailto = `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`;
        window.location.href = mailto;
        status.textContent = `تم تحميل الملف (${filename}) وفتح تطبيق البريد — أرفق الملف في الرسالة وأرسلها.`;
      } catch (err) {
        status.textContent = 'تعذّر إنشاء PDF: ' + (err && err.message ? err.message : '');
      }
    });

    $('btn-wa-pdf').addEventListener('click', async () => {
      const status = $('modal-status-msg');
      const phone = $('modal-wa-input').value.trim().replace(/[^\d]/g, '');
      status.textContent = 'جاري تحميل ملف PDF وتجهيز رسالة واتساب...';
      try {
        const { blob, filename } = await buildPdfBlob();
        triggerBlobDownload(blob, filename);
        const report = window.__LAST_REPORT || computeReport();
        const text = encodeURIComponent(buildSummaryText(report) + `\n\nتم إرفاق ملف التقرير: ${filename}`);
        const waUrl = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
        window.open(waUrl, '_blank', 'noopener');
        status.textContent = `تم تحميل ملف PDF (${filename}) وفتح واتساب بالملخص — يمكنك سحب الملف وإرفاقه في المحادثة.`;
      } catch (err) {
        status.textContent = 'تعذّر إنشاء PDF: ' + (err && err.message ? err.message : '');
      }
    });

    $('btn-copy-summary').addEventListener('click', async () => {
      const report = window.__LAST_REPORT || computeReport();
      const text = buildSummaryText(report);
      try {
        await navigator.clipboard.writeText(text);
        $('modal-status-msg').textContent = 'تم نسخ ملخص النتيجة إلى الحافظة!';
        showToast('تم نسخ ملخص النتيجة بنجاح');
      } catch (_) {
        $('modal-status-msg').textContent = 'تعذّر النسخ التلقائي — يرجى التحميل بصيغة PDF.';
      }
    });

    // QA & Self-Test Query Params
    const params = new URLSearchParams(window.location.search);
    const demo = params.get('demo');
    const selftest = params.get('selftest');

    if (demo === 'quiz' || demo === 'results' || demo === 'modal') {
      isDemoMode = true;
      fillDemoStudent(demo);
    }

    if (selftest === 'pdf') {
      isDemoMode = true;
      fillDemoStudent('results');
      try {
        const { blob, filename } = await buildPdfBlob();
        const marker = document.createElement('div');
        marker.id = 'selftest-result';
        marker.textContent = `PDF_SELFTEST_OK:${blob.size}:${filename}`;
        document.body.appendChild(marker);
      } catch (err) {
        const marker = document.createElement('div');
        marker.id = 'selftest-result';
        marker.textContent = `PDF_SELFTEST_FAIL:${err && err.message ? err.message : String(err)}`;
        document.body.appendChild(marker);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
