import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const outHtmlPath = path.join(rootDir, 'qa', 'infographic_source.html');

function toDataUri(file) {
  const buf = fs.readFileSync(path.join(assetsDir, file));
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const LOGO_WHITE = toDataUri('moe_logo_white.png');
const COVER_BG = toDataUri('cover_bg.png');
const GRAD_BAR = toDataUri('grad_bar.png');
const DARK_CARD_GRAD = toDataUri('dark_card_grad.png');

const qrSvg = await QRCode.toString('https://ibrahimalrezan-rgb.github.io/moe-motivation-middle/', {
  type: 'svg',
  margin: 1,
  color: {
    dark: '#1D2739',
    light: '#FFFFFF',
  },
});

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>إنفوجرافيك تنمية الدافعية للمرحلة المتوسطة — وزارة التعليم</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  @font-face {
    font-family: 'Helvetica Neue W23 for SKY';
    src: local('Helvetica Neue W23 for SKY'),
         local('HelveticaNeueW23forSKY-Reg'),
         url('../website/fonts/HelveticaNeueW23forSKY-Reg.woff2') format('woff2'),
         url('../website/fonts/HelveticaNeueW23forSKY-Reg.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Helvetica Neue W23 for SKY';
    src: local('Helvetica Neue W23 for SKY Bold'),
         local('HelveticaNeueW23forSKY-Bd'),
         url('../website/fonts/HelveticaNeueW23forSKY-Bd.woff2') format('woff2'),
         url('../website/fonts/HelveticaNeueW23forSKY-Bd.ttf') format('truetype');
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
    --border: #DCE4EC;
    --text-body: #334155;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  html, body {
    width: 1200px;
    height: 1900px;
    overflow: hidden;
    background: var(--bg);
    font-family: 'Helvetica Neue W23 for SKY', 'HelveticaNeueW23forSKY', 'IBM Plex Sans Arabic', Arial, sans-serif;
    color: var(--navy);
  }

  .poster {
    width: 1200px;
    height: 1900px;
    display: flex;
    flex-direction: column;
    background: var(--bg);
    position: relative;
  }

  .grad-strip {
    height: 10px;
    width: 100%;
    background: url("${GRAD_BAR}") center/100% 100% no-repeat;
    flex-shrink: 0;
  }

  /* HERO */
  .hero {
    background: var(--navy) url("${COVER_BG}") center/cover no-repeat;
    padding: 34px 54px 36px 54px;
    text-align: center;
    color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
  }
  .hero-logo {
    height: 104px;
    width: auto;
    margin-bottom: 4px;
  }
  .hero-pill {
    display: inline-block;
    background: rgba(60,181,177,0.18);
    border: 1.5px solid var(--turq);
    color: var(--turq-light);
    padding: 6px 24px;
    border-radius: 999px;
    font-size: 18px;
    font-weight: 700;
  }
  .hero h1 {
    font-size: 46px;
    font-weight: 700;
    line-height: 1.25;
  }
  .hero-sub {
    font-size: 21px;
    color: #D8E6F0;
    font-weight: 500;
  }

  /* BODY */
  .poster-body {
    flex: 1;
    padding: 28px 46px 24px 46px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
  }

  .sec-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }
  .sec-bar {
    width: 7px;
    height: 28px;
    border-radius: 4px;
    background: linear-gradient(180deg, var(--blue), var(--green));
    flex-shrink: 0;
  }
  .sec-title {
    font-size: 24px;
    font-weight: 700;
    color: var(--navy);
  }
  .sec-tag {
    margin-right: auto;
    font-size: 14px;
    font-weight: 700;
    color: var(--turq);
    background: var(--turq-tint);
    padding: 4px 14px;
    border-radius: 999px;
  }

  .card {
    background: #FFFFFF;
    border: 1.5px solid var(--border);
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(29,39,57,0.05);
  }

  /* SECTION 1: FORMULA */
  .formula-card {
    padding: 20px 26px;
  }
  .formula-lead {
    font-size: 19px;
    font-weight: 700;
    color: var(--navy);
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .formula-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .f-box {
    flex: 1;
    border-radius: 12px;
    padding: 14px 12px;
    text-align: center;
    border: 1.5px solid var(--border);
    background: #F8FAFC;
  }
  .f-box strong { display: block; font-size: 18px; color: var(--navy); }
  .f-box span { font-size: 13.5px; color: var(--text-body); }
  .f-box.result {
    background: var(--navy);
    border-color: var(--navy);
    color: #fff;
  }
  .f-box.result strong { color: #fff; }
  .f-box.result span { color: var(--turq-light); }
  .f-op {
    font-size: 30px;
    font-weight: 700;
    color: var(--turq);
  }

  /* SECTION 2: ARCS 2x2 */
  .arcs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .arcs-card {
    padding: 18px 22px;
    display: flex;
    align-items: center;
    gap: 16px;
    position: relative;
    overflow: hidden;
  }
  .arcs-accent {
    position: absolute;
    top: 10px;
    bottom: 10px;
    right: 0;
    width: 7px;
    border-radius: 4px 0 0 4px;
  }
  .arcs-badge {
    width: 62px;
    height: 62px;
    border-radius: 16px;
    color: #fff;
    font-size: 28px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .arcs-card h3 { font-size: 20px; color: var(--navy); margin-bottom: 4px; }
  .arcs-card p { font-size: 15.5px; color: var(--text-body); line-height: 1.45; }

  /* SECTION 3: 5 HABITS */
  .habits-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 14px;
  }
  .habit-card {
    padding: 18px 14px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    position: relative;
    overflow: hidden;
  }
  .habit-top {
    position: absolute;
    top: 0; left: 10px; right: 10px;
    height: 6px;
    border-radius: 0 0 4px 4px;
  }
  .habit-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 4px;
  }
  .habit-card h4 { font-size: 17px; color: var(--navy); }
  .habit-card p { font-size: 14px; color: var(--text-body); line-height: 1.45; }

  /* SECTION 4: 3 THIEVES */
  .thieves-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .thief-card {
    background: #FFF9F0;
    border: 1.5px solid #E2C799;
    border-radius: 14px;
    padding: 14px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .thief-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: #FEF3C7;
    color: #B45309;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .thief-card h4 { font-size: 16.5px; color: var(--navy); margin-bottom: 2px; }
  .thief-card p { font-size: 14px; color: var(--text-body); line-height: 1.4; }

  /* SECTION 5: QR CTA */
  .cta-banner {
    background: url("${DARK_CARD_GRAD}") center/cover no-repeat;
    border-radius: 18px;
    padding: 22px 30px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 26px;
  }
  .cta-text h2 { font-size: 27px; margin-bottom: 6px; }
  .cta-text p { font-size: 16.5px; color: #E2EEF5; line-height: 1.5; margin-bottom: 10px; }
  .cta-url {
    display: inline-block;
    background: rgba(29,39,57,0.55);
    border: 1px solid rgba(138,211,208,0.55);
    padding: 5px 16px;
    border-radius: 999px;
    font-size: 14.5px;
    font-weight: 700;
    color: var(--turq-light);
    direction: ltr;
  }
  .qr-card {
    background: #fff;
    padding: 10px;
    border-radius: 14px;
    width: 142px;
    height: 142px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 22px rgba(0,0,0,0.22);
  }
  .qr-card svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  /* FOOTER */
  .poster-footer {
    background: #FFFFFF;
    border-top: 1.5px solid var(--border);
    padding: 14px 46px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 16px;
    font-weight: 700;
    color: var(--navy);
    flex-shrink: 0;
  }

  @page {
    size: 1200px 1900px;
    margin: 0;
  }
</style>
</head>
<body>
<div class="poster">
  <div class="grad-strip"></div>

  <!-- HERO -->
  <header class="hero">
    <img class="hero-logo" src="${LOGO_WHITE}" alt="شعار وزارة التعليم" />
    <span class="hero-pill">لطلبة المرحلة المتوسطة  •  دليل سريع وممتع</span>
    <h1>كيف تشعل حماسك وتتفوّق في دراستك؟</h1>
    <div class="hero-sub">دليلك البسيط لتنمية الدافعية ورفع المستوى التحصيلي</div>
  </header>

  <main class="poster-body">

    <!-- 1. DEFINITION & FORMULA -->
    <section>
      <div class="sec-head">
        <div class="sec-bar"></div>
        <h2 class="sec-title">ما هي الدافعية للتعلّم؟</h2>
        <span class="sec-tag">الفكرة الأساسية</span>
      </div>
      <div class="card formula-card">
        <div class="formula-lead">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3CB5B1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          <span>الدافعية هي «وقود» عقلك الذي يدفعك للبدء والاستمرار حتى تصل لحلمك!</span>
        </div>
        <div class="formula-row">
          <div class="f-box" style="border-color:var(--blue);">
            <strong>قدراتك ومواهبك</strong>
            <span>ذكاء ومهارات تمتلكها</span>
          </div>
          <div class="f-op">+</div>
          <div class="f-box" style="border-color:var(--turq);">
            <strong>دافعية عالية</strong>
            <span>حماس داخلي وتشجيع</span>
          </div>
          <div class="f-op">+</div>
          <div class="f-box" style="border-color:var(--green);">
            <strong>عادات ذكية</strong>
            <span>تنظيم وتركيز ومراجعة</span>
          </div>
          <div class="f-op">=</div>
          <div class="f-box result">
            <strong>تفوّق مستدام</strong>
            <span>درجات عالية وثقة بالنفس</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. ARCS 4 STEPS -->
    <section>
      <div class="sec-head">
        <div class="sec-bar"></div>
        <h2 class="sec-title">سر الحماس في 4 خطوات (نموذج ARCS)</h2>
        <span class="sec-tag">كيف تحفّز نفسك يومياً؟</span>
      </div>
      <div class="arcs-grid">
        <div class="card arcs-card">
          <div class="arcs-accent" style="background:var(--blue);"></div>
          <div class="arcs-badge" style="background:var(--blue);">A</div>
          <div>
            <h3>أشعل انتباهك</h3>
            <p>اطرح الأسئلة، استكشف، ونوّع طرق مذاكرتك لتطرد الملل من الحصة.</p>
          </div>
        </div>
        <div class="card arcs-card">
          <div class="arcs-accent" style="background:var(--turq);"></div>
          <div class="arcs-badge" style="background:var(--turq);">R</div>
          <div>
            <h3>اربطها بحياتك</h3>
            <p>فكّر كيف يفيدك هذا الدرس في مستقبلك وهواياتك وتخصصك القادم.</p>
          </div>
        </div>
        <div class="card arcs-card">
          <div class="arcs-accent" style="background:var(--green);"></div>
          <div class="arcs-badge" style="background:var(--green);">C</div>
          <div>
            <h3>ابنِ ثقتك</h3>
            <p>قسّم مهامك الكبيرة لأهداف صغيرة قابلة للإنجاز واحتفل بتقدّمك.</p>
          </div>
        </div>
        <div class="card arcs-card">
          <div class="arcs-accent" style="background:var(--navy);"></div>
          <div class="arcs-badge" style="background:var(--navy);">S</div>
          <div>
            <h3>استمتع بالنجاح</h3>
            <p>كافئ نفسك بعد إنهاء جدولك، وشارك فرحة تفوّقك مع أسرتك ومعلمك.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 5 STUDY HABITS -->
    <section>
      <div class="sec-head">
        <div class="sec-bar"></div>
        <h2 class="sec-title">5 عادات تصنع بطل المرحلة المتوسطة</h2>
        <span class="sec-tag">خطوات عملية</span>
      </div>
      <div class="habits-grid">
        <div class="card habit-card">
          <div class="habit-top" style="background:var(--blue);"></div>
          <div class="habit-icon" style="background:#EBF2F9; color:var(--blue);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <h4>1. وازِن وقتك</h4>
          <p>أدِّ واجباتك أولاً ثم استمتع بالألعاب والهوايات.</p>
        </div>
        <div class="card habit-card">
          <div class="habit-top" style="background:var(--purple);"></div>
          <div class="habit-icon" style="background:#E5DDFB; color:var(--purple);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </div>
          <h4>2. نم باكراً</h4>
          <p>النوم الكافي يضاعف تركيزك وفهمك في الفصل.</p>
        </div>
        <div class="card habit-card">
          <div class="habit-top" style="background:var(--turq);"></div>
          <div class="habit-icon" style="background:var(--turq-tint); color:var(--turq);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </div>
          <h4>3. ذاكر بذكاء</h4>
          <p>استخدم الخرائط الذهنية والمنصات التعليمية.</p>
        </div>
        <div class="card habit-card">
          <div class="habit-top" style="background:var(--green);"></div>
          <div class="habit-icon" style="background:#E8F5ED; color:var(--green);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          </div>
          <h4>4. هيّئ مكانك</h4>
          <p>اختر ركناً هادئاً بعيداً عن الجوال والمشتتات.</p>
        </div>
        <div class="card habit-card">
          <div class="habit-top" style="background:var(--navy);"></div>
          <div class="habit-icon" style="background:#E9EEF4; color:var(--navy);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </div>
          <h4>5. بادر بالسؤال</h4>
          <p>استعن بمعلمك أو الموجه الطلابي أو أسرتك فوراً.</p>
        </div>
      </div>
    </section>

    <!-- 4. 3 THIEVES -->
    <section>
      <div class="sec-head">
        <div class="sec-bar"></div>
        <h2 class="sec-title">احذر من 3 سارقي حماس!</h2>
        <span class="sec-tag" style="background:#FEF3C7; color:#B45309;">تجنّبها مبكراً</span>
      </div>
      <div class="thieves-grid">
        <div class="thief-card">
          <div class="thief-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div>
            <h4>التسويف والتأجيل</h4>
            <p>تراكم المذاكرة حتى ليلة الاختبار يزيد القلق.</p>
          </div>
        </div>
        <div class="thief-card">
          <div class="thief-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
          </div>
          <div>
            <h4>السهر والشاشات</h4>
            <p>يسرق تركيزك ونشاطك في الحصص الصباحية.</p>
          </div>
        </div>
        <div class="thief-card">
          <div class="thief-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          </div>
          <div>
            <h4>الإحباط المبكر</h4>
            <p>درجة واحدة منخفضة ليست نهاية طريق التفوّق.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. QR CODE CTA -->
    <section class="cta-banner">
      <div class="cta-text">
        <h2>اكتشف مستوى دافعيتك الآن!</h2>
        <p>امسح الرمز بكاميرا جوالك وأجب عن مقياس الدافعية للمرحلة المتوسطة لتحصل على نتيجتك وتوصياتك فوراً.</p>
        <span class="cta-url">ibrahimalrezan-rgb.github.io/moe-motivation-middle</span>
      </div>
      <div class="qr-card" aria-label="رمز الاستجابة السريعة للموقع">
        ${qrSvg}
      </div>
    </section>

  </main>

  <footer class="poster-footer">
    <span>الموجه الطلابي : أحمد إبراهيم الريزان</span>
    <span style="color:var(--blue); font-size:15px;">برنامج تنمية الدافعية لرفع المستوى التحصيلي — المرحلة المتوسطة</span>
  </footer>
  <div class="grad-strip"></div>
</div>
</body>
</html>
`;

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log(`Generated infographic HTML: ${outHtmlPath}`);
