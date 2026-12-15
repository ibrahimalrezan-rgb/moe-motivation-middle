import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const outHtmlPath = path.join(rootDir, 'عرض_تنمية_الدافعية_تفاعلي.html');

function toDataUri(fileName) {
  const buf = fs.readFileSync(path.join(assetsDir, fileName));
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const LOGO_COLOR = toDataUri('moe_logo_color.png');
const LOGO_WHITE = toDataUri('moe_logo_white.png');
const COVER_BG = toDataUri('cover_bg.png');
const DARK_CARD_GRAD = toDataUri('dark_card_grad.png');
const GRAD_BAR = toDataUri('grad_bar.png');

const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>تنمية الدافعية لرفع المستوى التحصيلي — المرحلة المتوسطة</title>
<style>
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
    --bg-light: #F6F9FB;
    --border: #DCE4EC;
    --text-body: #334155;
    --text-muted: #64748B;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
    background: #0F172A;
    color: var(--navy);
    overflow: hidden;
    height: 100vh;
    width: 100vw;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
  }

  .deck-viewport {
    position: relative;
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0F172A;
  }

  .slide-stage {
    position: relative;
    width: 1280px;
    height: 720px;
    transform-origin: center center;
    background: var(--bg-light);
    overflow: hidden;
    box-shadow: 0 24px 60px rgba(0,0,0,0.5);
  }

  .slide {
    position: absolute;
    inset: 0;
    display: none;
    flex-direction: column;
    background: var(--bg-light);
    overflow: hidden;
  }
  .slide.active { display: flex; }
  .slide.dark {
    background: var(--navy) url("${COVER_BG}") center/cover no-repeat;
    color: #fff;
  }

  .top-grad {
    width: 100%;
    height: 8px;
    background: url("${GRAD_BAR}") center/100% 100% no-repeat;
    flex-shrink: 0;
  }

  .chrome-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 46px 12px 46px;
    border-bottom: 1.5px solid var(--border);
    flex-shrink: 0;
  }
  .slide.dark .chrome-header {
    border-bottom-color: #2F3E56;
  }

  .header-right {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
  .section-tag {
    font-size: 13px;
    font-weight: 700;
    color: var(--turq);
  }
  .slide.dark .section-tag { color: var(--turq-light); }
  .slide-title {
    font-size: 26px;
    font-weight: 700;
    color: var(--navy);
    line-height: 1.25;
  }
  .slide.dark .slide-title { color: #fff; }

  .header-logo {
    height: 66px;
    width: auto;
    object-fit: contain;
  }

  .slide-body {
    flex: 1;
    padding: 20px 46px 14px 46px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow: hidden;
  }

  .chrome-footer {
    height: 44px;
    margin: 0 46px;
    border-top: 1.5px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    flex-shrink: 0;
  }
  .slide.dark .chrome-footer { border-top-color: #2F3E56; }
  .footer-right { color: var(--text-muted); }
  .slide.dark .footer-right { color: #CBD5E1; }
  .footer-pill {
    background: var(--turq-tint);
    color: var(--navy);
    font-weight: 700;
    padding: 3px 16px;
    border-radius: 999px;
    font-size: 12px;
    direction: ltr;
  }
  .slide.dark .footer-pill { background: #26354D; color: #fff; }
  .footer-left {
    color: var(--blue);
    font-weight: 700;
    direction: ltr;
  }
  .slide.dark .footer-left { color: var(--turq-light); }

  /* Cards & Badges */
  .card {
    background: #fff;
    border: 1.5px solid var(--border);
    border-radius: 12px;
    position: relative;
    overflow: hidden;
  }
  .card-top-bar {
    position: absolute;
    top: 0; left: 8px; right: 8px;
    height: 6px;
    border-radius: 0 0 4px 4px;
  }
  .card-right-bar {
    position: absolute;
    top: 8px; bottom: 8px; right: 0;
    width: 7px;
    border-radius: 4px 0 0 4px;
  }

  .badge-circle {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    color: #fff;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 16px;
  }

  .hero-grad-box {
    background: url("${DARK_CARD_GRAD}") center/cover no-repeat;
    border-radius: 12px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px 32px;
  }

  /* Interactive Controls */
  .choice-card {
    cursor: pointer;
    transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease, background 0.16s ease;
  }
  .choice-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(29,39,57,0.1);
  }
  .choice-card.selected-ok {
    background: #E8F5ED !important;
    border-color: var(--green) !important;
    box-shadow: 0 0 0 2px var(--green);
  }
  .choice-card.selected-try {
    background: #FEF3C7 !important;
    border-color: #D97706 !important;
    box-shadow: 0 0 0 2px #D97706;
  }
  .choice-card.selected-info {
    background: var(--turq-tint) !important;
    border-color: var(--turq) !important;
    box-shadow: 0 0 0 2px var(--turq);
  }

  .self-item {
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .self-item.checked {
    background: #E8F5ED !important;
    border-color: var(--green) !important;
  }

  .feedback-box {
    border-radius: 12px;
    padding: 14px 22px;
    font-size: 16px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  /* Floating Presenter Controls (Hidden in ?embed=1 or print) */
  .nav-controls {
    position: fixed;
    bottom: 14px;
    left: 16px;
    z-index: 100;
    display: flex;
    gap: 8px;
    align-items: center;
    background: rgba(29,39,57,0.88);
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid rgba(138,211,208,0.35);
    backdrop-filter: blur(8px);
  }
  body.clean-mode .nav-controls { display: none; }

  .nav-btn {
    background: transparent;
    color: #fff;
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: 999px;
    padding: 4px 12px;
    font-family: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .nav-btn:hover { background: var(--turq); border-color: var(--turq); color: var(--navy); }
  .nav-counter { color: var(--turq-light); font-size: 12px; font-weight: 700; padding: 0 6px; direction: ltr; }

  @media print {
    body { background: #fff; overflow: visible; height: auto; width: auto; display: block; }
    .nav-controls { display: none !important; }
    .deck-viewport { display: block; width: auto; height: auto; background: #fff; }
    .slide-stage { width: 1280px; height: auto; transform: none !important; box-shadow: none; }
    .slide { display: flex !important; position: relative; width: 1280px; height: 720px; page-break-after: always; break-after: page; }
    @page { size: 1280px 720px; margin: 0; }
  }
</style>
</head>
<body>
<div class="deck-viewport">
  <div class="slide-stage" id="stage">

    <!-- SLIDE 1: COVER -->
    <section class="slide dark active" data-slide="1">
      <div class="top-grad" style="height:10px;"></div>
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:30px 60px; text-align:center; gap:20px;">
        <img src="${LOGO_WHITE}" alt="شعار وزارة التعليم" style="height:150px; width:auto; margin-bottom:6px;" />
        <div style="background:#24344C; border:1.5px solid var(--turq); color:var(--turq-light); padding:8px 28px; border-radius:999px; font-size:17px; font-weight:700;">
          عرض تفاعلي شيّق لطلبة المرحلة المتوسطة
        </div>
        <h1 style="font-size:44px; font-weight:700; color:#fff; line-height:1.25;">
          تنمية الدافعية لرفع المستوى التحصيلي
        </h1>
        <p style="font-size:20px; color:#D8E6F0;">
          مفاتيح الحماس، عادات التعلّم الذكية، وكيف تكتشف قدراتك نحو التفوّق
        </p>
        <div style="width:360px; height:6px; border-radius:999px; background:url('${GRAD_BAR}') center/100% 100% no-repeat; margin:8px 0;"></div>
        <div style="font-size:16px; font-weight:700; color:var(--gold);">
          وزارة التعليم  |  وكالة الوزارة للتعليم العام  |  الإدارة العامة للتوجيه الطلابي
        </div>
      </div>
      <div style="text-align:center; padding-bottom:22px; font-size:13px; font-weight:700; color:var(--turq-light); direction:ltr;">
        WWW.MOE.GOV.SA
      </div>
    </section>

    <!-- SLIDE 2: ICEBREAKER QUESTION -->
    <section class="slide" data-slide="2">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">سؤال للنقاش  •  كسر الجليد</div>
          <div class="slide-title">لنسأل أنفسنا في البداية.. ما الذي يدفعك للتفوق؟</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div class="hero-grad-box" style="height:112px;">
          <div style="font-size:28px; font-weight:700;">بصراحة.. ما أكثر ما يحفّزك للمذاكرة والاجتهاد؟</div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; flex:1;">
          <div class="card choice-card" data-group="s2" data-msg="اختيار رائع! السعي للدرجات والتكريم يمثّل (دافعية خارجية) فعّالة، وتزداد قوتها مع شغفك الداخلي." style="display:flex; align-items:center; gap:16px; padding:18px 26px;">
            <div class="card-right-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); width:50px; height:50px; font-size:19px;">أ</div>
            <div style="font-size:18px; font-weight:700; color:var(--navy);">الحصول على درجات عالية وتكريم وتقدير من المدرسة</div>
          </div>
          <div class="card choice-card" data-group="s2" data-msg="ممتاز! الفضول المعرفي يمثّل (دافعية داخلية) قوية تجعلك تستمتع بالتعلّم وتبدع فيه." style="display:flex; align-items:center; gap:16px; padding:18px 26px;">
            <div class="card-right-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); width:50px; height:50px; font-size:19px;">ب</div>
            <div style="font-size:18px; font-weight:700; color:var(--navy);">الفضول وحب اكتشاف المعلومات الجديدة وفهمها</div>
          </div>
          <div class="card choice-card" data-group="s2" data-msg="هدف سامٍ! وجود حلم وتخصص مستقبلي واضح يشعل (الدافعية الداخلية) ويمنحك صبراً وإصراراً." style="display:flex; align-items:center; gap:16px; padding:18px 26px;">
            <div class="card-right-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); width:50px; height:50px; font-size:19px;">ج</div>
            <div style="font-size:18px; font-weight:700; color:var(--navy);">تحقيق حلمي ومستقبلي والتخصص الذي أتمناه</div>
          </div>
          <div class="card choice-card" data-group="s2" data-msg="جميل جداً! تشجيع الوالدين والمعلمين يصنع بيئة محفّزة تدعم تفوقك واستمرارك." style="display:flex; align-items:center; gap:16px; padding:18px 26px;">
            <div class="card-right-bar" style="background:var(--navy);"></div>
            <div class="badge-circle" style="background:var(--navy); width:50px; height:50px; font-size:19px;">د</div>
            <div style="font-size:18px; font-weight:700; color:var(--navy);">تشجيع والديّ ومعلميني وفخرهم بإنجازي</div>
          </div>
        </div>
        <div class="feedback-box card" id="s2-feedback" style="background:var(--turq-tint); border-color:var(--turq); padding:14px 24px;">
          <div class="card-right-bar" style="background:var(--turq);"></div>
          <span id="s2-msg">رسالة سريعة: كل إجابة صحيحة! الجمع بين الدافعية الداخلية (ب، ج) والدافعية الخارجية (أ، د) هو سر التفوق المستمر.</span>
          <span style="font-size:13px; color:var(--blue); white-space:nowrap;">اضغط أي خيار للتفاعل</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">2 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 3: DEFINITION & EQUATION -->
    <section class="slide" data-slide="3">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">المفهوم الأساسي</div>
          <div class="slide-title">ما هي الدافعية؟ ولماذا تُعدّ وقود التفوق؟</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; flex:1;">
          <div class="card" style="padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div>
              <h2 style="font-size:21px; color:var(--navy); margin-bottom:12px;">تعريف الدافعية للتعلّم</h2>
              <p style="font-size:17px; color:var(--text-body); line-height:1.7;">
                هي <strong>"الوقود"</strong> والطاقة العقلية التي تنشّط رغبتك في التعلّم، وتدفعك لاختيار أهدافك، وتوجّه خطواتك، وتحافظ على استمرارك حتى تصل إلى النجاح.
              </p>
            </div>
            <div class="card" style="background:#EBF2F9; border-color:var(--blue); padding:14px 18px;">
              <div style="font-size:15px; font-weight:700; color:var(--navy); line-height:1.6;">
                حقيقة علمية: تعد الدافعية شرطاً أساساً لحدوث التعلّم؛ فبدون حدٍّ أدنى منها يصعب الفهم والاستيعاب مهما كانت القدرات.
              </div>
            </div>
          </div>

          <div class="card" style="padding:24px; display:flex; flex-direction:column; gap:12px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <h2 style="font-size:21px; color:var(--green);">نوعان يكملان بعضهما</h2>
            <div class="card" style="background:#E8F5ED; border-color:var(--green); padding:14px 22px; flex:1;">
              <div class="card-right-bar" style="background:var(--green);"></div>
              <div style="font-size:16px; font-weight:700; color:var(--navy); margin-bottom:4px;">1. الدافعية الداخلية (من داخلك)</div>
              <div style="font-size:14.5px; color:var(--text-body); line-height:1.5;">تتعلم لأن العلم ينير عقلك، وتشعر بمتعة الاكتشاف والتحدي وتطوير مهاراتك الشخصية.</div>
            </div>
            <div class="card" style="background:var(--gold-tint); border-color:var(--gold); padding:14px 22px; flex:1;">
              <div class="card-right-bar" style="background:var(--gold);"></div>
              <div style="font-size:16px; font-weight:700; color:var(--navy); margin-bottom:4px;">2. الدافعية الخارجية (من حولك)</div>
              <div style="font-size:14.5px; color:var(--text-body); line-height:1.5;">تجتهد لتحقيق درجات مرتفعة، ونيل التكريم والتقدير، وإسعاد أسرتك ومعلميك.</div>
            </div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:10px; height:124px;">
          <div class="card" style="flex:1; height:100%; border-color:var(--blue); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px; text-align:center;">
            <div style="font-size:18px; font-weight:700; color:var(--navy);">قدراتك ومواهبك</div>
            <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">ما تمتلكه من ذكاء ومهارة</div>
          </div>
          <div style="font-size:28px; font-weight:700; color:var(--turq);">+</div>
          <div class="card" style="flex:1; height:100%; border-color:var(--turq); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px; text-align:center;">
            <div style="font-size:18px; font-weight:700; color:var(--navy);">دافعية عالية</div>
            <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">شغف وطاقة للاستمرار</div>
          </div>
          <div style="font-size:28px; font-weight:700; color:var(--turq);">+</div>
          <div class="card" style="flex:1; height:100%; border-color:var(--green); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px; text-align:center;">
            <div style="font-size:18px; font-weight:700; color:var(--navy);">عادات دراسية ذكية</div>
            <div style="font-size:13px; color:var(--text-muted); margin-top:4px;">تنظيم وتركيز ومراجعة</div>
          </div>
          <div style="font-size:28px; font-weight:700; color:var(--turq);">=</div>
          <div class="card" style="flex:1; height:100%; background:var(--navy); border-color:var(--navy); display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px; text-align:center;">
            <div style="font-size:18px; font-weight:700; color:#fff;">تفوّق دراسي مستدام</div>
            <div style="font-size:13px; color:var(--turq-light); margin-top:4px;">نتائج مميزة وثقة بالنفس</div>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">3 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 4: BENEFITS (2x2) -->
    <section class="slide" data-slide="4">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">أهداف البرنامج لك</div>
          <div class="slide-title">ماذا تستفيد من برنامج تنمية الدافعية؟</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; flex:1;">
          <div class="card" style="padding:28px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
              <div class="badge-circle" style="background:var(--blue); width:54px; height:54px; font-size:18px;">01</div>
              <h3 style="font-size:21px; color:var(--navy);">اكتشف قدراتك ومواهبك</h3>
            </div>
            <p style="font-size:16.5px; color:var(--text-body); line-height:1.65;">يساعدك البرنامج على تكوين أفكار إيجابية عن ذاتك، ومعرفة نقاط قوتك ومواهبك لتزيد ثقتك بنفسك داخل الفصل وخارجه.</p>
          </div>
          <div class="card" style="padding:28px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
              <div class="badge-circle" style="background:var(--turq); width:54px; height:54px; font-size:18px;">02</div>
              <h3 style="font-size:21px; color:var(--navy);">تعلّم بذكاء وعادات صحيحة</h3>
            </div>
            <p style="font-size:16.5px; color:var(--text-body); line-height:1.65;">يكسبك أفضل الممارسات والعادات الدراسية لتنظيم وقتك بين المذاكرة واللعب والراحة، والوصول لأعلى تحصيل بأقل توتر.</p>
          </div>
          <div class="card" style="padding:28px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
              <div class="badge-circle" style="background:var(--green); width:54px; height:54px; font-size:18px;">03</div>
              <h3 style="font-size:21px; color:var(--navy);">استمتع بالمدرسة والتعلّم</h3>
            </div>
            <p style="font-size:16.5px; color:var(--text-body); line-height:1.65;">يبني لديك اتجاهات إيجابية نحو المواد الدراسية والمعلمين والأنشطة، لتتحول الحصة الدراسية إلى مساحة إبداع وتفاعل.</p>
          </div>
          <div class="card" style="padding:28px;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
              <div class="badge-circle" style="background:var(--navy); width:54px; height:54px; font-size:18px;">04</div>
              <h3 style="font-size:21px; color:var(--navy);">تجاوز التحديات مبكراً</h3>
            </div>
            <p style="font-size:16.5px; color:var(--text-body); line-height:1.65;">يمنحك مساندة تربوية من الموجه الطلابي ومعلميك وأسرتك للتغلب على الملل أو قلق الاختبارات أو أي صعوبة دراسية.</p>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">4 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 5: 7 FACTORS -->
    <section class="slide" data-slide="5">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">خريطة الدافعية</div>
          <div class="slide-title">المفاتيح السبعة المؤثرة في دافعيتك للتعلّم</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body" style="justify-content:center; gap:18px;">
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:18px; height:240px;">
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); margin-bottom:12px;">1</div>
            <h3 style="font-size:18px; margin-bottom:8px;">أهدافك</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">توجهك الداخلي لحب العلم، وتطلّعك للدرجات والتميز.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); margin-bottom:12px;">2</div>
            <h3 style="font-size:18px; margin-bottom:8px;">ميولك واهتماماتك</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">ربط الدروس بشغفك وهواياتك ومستقبلك المهني.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); margin-bottom:12px;">3</div>
            <h3 style="font-size:18px; margin-bottom:8px;">كفاءتك الذاتية</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">ثقتك بنفسك، حب التحدي، التفكير الناقد، والفضول.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div class="badge-circle" style="background:var(--navy); margin-bottom:12px;">4</div>
            <h3 style="font-size:18px; margin-bottom:8px;">بيئتك المدرسية</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">المعلم، الأنشطة، تعلّم الأقران، والانضباط الآمن.</p>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:20px; width:92%; margin:0 auto; height:240px;">
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); margin-bottom:12px;">5</div>
            <h3 style="font-size:18px; margin-bottom:8px;">عاداتك الدراسية</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">التنظيم، التدرب، واختيار مكان هادئ للمذاكرة.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--purple);"></div>
            <div class="badge-circle" style="background:var(--purple); margin-bottom:12px;">6</div>
            <h3 style="font-size:18px; margin-bottom:8px;">مشاعرك وقلق الاختبار</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">تحويل القلق قبل الاختبار إلى طاقة إيجابية منظّمة.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); margin-bottom:12px;">7</div>
            <h3 style="font-size:18px; margin-bottom:8px;">أسرتك الداعمة</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">تشجيع والديك، متابعتهم، وتواصلهما مع المدرسة.</p>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">5 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 6: OBSTACLES -->
    <section class="slide" data-slide="6">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">تشخيص التحديات</div>
          <div class="slide-title">عقبات تسرق حماسك الدراسي.. انتبه لها!</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:18px; flex:1;">
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--purple);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--purple); width:36px; height:36px; font-size:14px;">1</div>
              <h3 style="font-size:18px;">التسويف والتأجيل</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">تراكم الدروس حتى ليلة الاختبار، وإهمال أداء الواجبات اليومية في وقتها.</p>
          </div>
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--blue);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--blue); width:36px; height:36px; font-size:14px;">2</div>
              <h3 style="font-size:18px;">فخ الشاشات والألعاب</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">الإفراط في الألعاب الإلكترونية ووسائل التواصل أثناء أوقات المذاكرة.</p>
          </div>
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--navy);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--navy); width:36px; height:36px; font-size:14px;">3</div>
              <h3 style="font-size:18px;">الإحباط وضعف الثقة</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">الاستسلام بعد إخفاق واحد، أو الخجل من طرح الأسئلة في الفصل.</p>
          </div>
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--turq);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--turq); width:36px; height:36px; font-size:14px;">4</div>
              <h3 style="font-size:18px;">التشتت وقلة النوم</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">السهر الطويل، أو المذاكرة في مكان مزدحم بالمشتتات والضوضاء.</p>
          </div>
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--gold);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--gold); color:var(--navy); width:36px; height:36px; font-size:14px;">5</div>
              <h3 style="font-size:18px;">الصحبة غير الداعمة</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">التأثر بأصدقاء لا يشجعون على الاجتهاد أو الانضباط المدرسي.</p>
          </div>
          <div class="card" style="padding:20px 24px;">
            <div class="card-right-bar" style="background:var(--green);"></div>
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
              <div class="badge-circle" style="background:var(--green); width:36px; height:36px; font-size:14px;">6</div>
              <h3 style="font-size:18px;">الإرهاق والضغوط</h3>
            </div>
            <p style="font-size:15px; color:var(--text-body); line-height:1.55;">تجاهل مشكلات النظر أو السمع أو القلق الشديد وضعف المتابعة الأسرية.</p>
          </div>
        </div>
        <div class="card" style="background:var(--navy); border-color:var(--navy); padding:15px 24px; text-align:center;">
          <span style="font-size:16px; font-weight:700; color:var(--turq-light);">تذكّر دائماً: اكتشاف العقبة مبكراً يمنحك القوة لتغييرها بسرعة — وضعف الدرجة ليس نهاية الطريق!</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">6 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 7: INTERACTIVE SCENARIO (FAHAD) -->
    <section class="slide dark" data-slide="7">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">محطة تفاعلية (1)  •  موقف واقعي</div>
          <div class="slide-title">لو كنت مكان فهد.. ماذا ستختار؟</div>
        </div>
        <img class="header-logo" src="${LOGO_WHITE}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div class="card" style="background:#24334B; border-color:var(--turq); padding:18px 28px;">
          <div class="card-right-bar" style="background:var(--turq);"></div>
          <div style="font-size:17.5px; font-weight:700; color:#fff; line-height:1.6;">
            الموقف: فهد طالب في الصف الثاني المتوسط؛ ذكي ومبدع، لكنه يسهر على الألعاب الإلكترونية، يؤجّل مذاكرته لآخر يوم قبل الاختبار، ثم يشعر بالقلق والإحباط عند رؤية درجته.
          </div>
        </div>

        <div style="font-size:20px; font-weight:700; color:var(--turq-light);">ما أفضل خطوة عملية يبدأ بها فهد هذا الأسبوع ليغيّر نتيجته؟</div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; flex:1;">
          <div class="card choice-card" data-group="s7" data-correct="0" data-msg="المذاكرة المتواصلة ليلة الاختبار تزيد التوتر وتُضعف التثبيت — جرّب خياراً أكثر توازناً!" style="display:flex; align-items:center; gap:14px; padding:14px 24px;">
            <div class="card-right-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); width:46px; height:46px;">أ</div>
            <div style="font-size:16.5px; font-weight:700; color:var(--navy);">يضغط نفسه ويذاكر 6 ساعات متواصلة ليلة الاختبار فقط</div>
          </div>
          <div class="card choice-card" data-group="s7" data-correct="1" data-msg="أحسنت! الإجابة الأنسب (ب): التوازن بين المذاكرة والترفيه، والنوم الكافي، والبدء المبكر تصنع التفوق." style="display:flex; align-items:center; gap:14px; padding:14px 24px;">
            <div class="card-right-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); width:46px; height:46px;">ب</div>
            <div style="font-size:16.5px; font-weight:700; color:var(--navy);">يضع جدولاً متوازناً بين المذاكرة واللعب، وينام مبكراً</div>
          </div>
          <div class="card choice-card" data-group="s7" data-correct="0" data-msg="الانعزال وترك الأنشطة يقلل الدافعية ويُشعر الطالب بالملل — التوازن هو الحل!" style="display:flex; align-items:center; gap:14px; padding:14px 24px;">
            <div class="card-right-bar" style="background:var(--gold);"></div>
            <div class="badge-circle" style="background:var(--gold); color:var(--navy); width:46px; height:46px;">ج</div>
            <div style="font-size:16.5px; font-weight:700; color:var(--navy);">يترك الأنشطة المدرسية تماماً ويجلس وحيداً</div>
          </div>
          <div class="card choice-card" data-group="s7" data-correct="0" data-msg="التأجيل للفصل القادم يفوّت فرصة التحسّن الحالية — التغيير يبدأ بخطوة اليوم!" style="display:flex; align-items:center; gap:14px; padding:14px 24px;">
            <div class="card-right-bar" style="background:var(--purple);"></div>
            <div class="badge-circle" style="background:var(--purple); width:46px; height:46px;">د</div>
            <div style="font-size:16.5px; font-weight:700; color:var(--navy);">ينتظر بداية الفصل الدراسي القادم ليبدأ من جديد</div>
          </div>
        </div>

        <div class="feedback-box card" id="s7-feedback" style="background:#1D3B36; border-color:var(--green); color:#fff;">
          <div class="card-right-bar" style="background:var(--green);"></div>
          <span id="s7-msg">الإجابة الأنسب: (ب) — التوازن بين المذاكرة والترفيه، والنوم الكافي، والبدء المبكر هي أسرار العادات الدراسية الناجحة.</span>
          <span style="font-size:13px; color:var(--turq-light); white-space:nowrap;">اختر إجابة للتحقق</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">7 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 8: STUDY HABITS -->
    <section class="slide" data-slide="8">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">مهارات عملية</div>
          <div class="slide-title">عادات الأبطال الدراسية في المرحلة المتوسطة</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:22px; flex:1;">
          <div class="card" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div style="background:#EBF2F9; border-radius:10px; padding:12px 16px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--blue);">1</div>
              <div>
                <div style="font-size:18px; font-weight:700; color:var(--navy);">التنظيم الذكي</div>
                <div style="font-size:13px; font-weight:700; color:var(--blue);">خطّط لوقتك بذكاء</div>
              </div>
            </div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:16px; padding:4px 6px; font-size:15px; color:var(--text-body);">
              <li>● ابدأ المذاكرة بانتظام منذ بداية الفصل.</li>
              <li>● أدِّ واجباتك اليومية دون تأجيل.</li>
              <li>● وازن بين المذاكرة والألعاب والأنشطة.</li>
              <li>● احصل على نوم كافٍ لرفع تركيزك.</li>
              <li>● التزم بجدول واضح قبل الاختبارات.</li>
            </ul>
          </div>

          <div class="card" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div style="background:var(--turq-tint); border-radius:10px; padding:12px 16px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--turq);">2</div>
              <div>
                <div style="font-size:18px; font-weight:700; color:var(--navy);">التدرّب الفعّال</div>
                <div style="font-size:13px; font-weight:700; color:var(--turq);">ذاكر بطريقة نشطة</div>
              </div>
            </div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:16px; padding:4px 6px; font-size:15px; color:var(--text-body);">
              <li>● صمّم خرائط ذهنية وجداول ملخّصة.</li>
              <li>● كرّر المعلومات بصوت مسموع لتثبيتها.</li>
              <li>● تدرّب على أنشطة وتمارين إضافية.</li>
              <li>● استثمر المنصات التعليمية الرقمية.</li>
              <li>● اربط الدرس الجديد بما تعلمته سابقاً.</li>
            </ul>
          </div>

          <div class="card" style="padding:20px; display:flex; flex-direction:column; gap:14px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div style="background:#E8F5ED; border-radius:10px; padding:12px 16px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--green);">3</div>
              <div>
                <div style="font-size:18px; font-weight:700; color:var(--navy);">البيئة والقلق الإيجابي</div>
                <div style="font-size:13px; font-weight:700; color:var(--green);">هيّئ مكانك ومشاعرك</div>
              </div>
            </div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:16px; padding:4px 6px; font-size:15px; color:var(--text-body);">
              <li>● اختر مكاناً هادئاً ومنظماً في المنزل.</li>
              <li>● أبعِد الجوال والمشتتات وقت المذاكرة.</li>
              <li>● اجعل قلق الاختبار البسيط دافعاً للترتيب.</li>
              <li>● اسأل معلمك فوراً عند صعوبة أي فكرة.</li>
              <li>● استعن بمجموعة مذاكرة إيجابية (الأقران).</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">8 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 9: ARCS MODEL -->
    <section class="slide" data-slide="9">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">استراتيجية التحفيز الذاتي</div>
          <div class="slide-title">سر الحماس في 4 خطوات: نموذج آركس (ARCS)</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:18px; flex:1;">
          <div class="card" style="padding:24px 18px; display:flex; flex-direction:column; align-items:center;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); width:76px; height:76px; font-size:30px; margin-bottom:14px;">A</div>
            <h3 style="font-size:20px; color:var(--navy);">أشعل انتباهك</h3>
            <div style="font-size:12px; font-weight:700; color:var(--blue); margin-bottom:16px;">Attention</div>
            <div style="width:100%; display:flex; flex-direction:column; gap:12px; font-size:14.5px; color:var(--text-body);">
              <div>● ابدأ بسؤال مثير للفضول.</div>
              <div>● نوّع مصادر التعلّم (فيديو، خرائط، تجارب).</div>
              <div>● اطرد الملل بالمشاركة الصفية.</div>
            </div>
          </div>
          <div class="card" style="padding:24px 18px; display:flex; flex-direction:column; align-items:center;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); width:76px; height:76px; font-size:30px; margin-bottom:14px;">R</div>
            <h3 style="font-size:20px; color:var(--navy);">اربطها بحياتك</h3>
            <div style="font-size:12px; font-weight:700; color:var(--turq); margin-bottom:16px;">Relevance</div>
            <div style="width:100%; display:flex; flex-direction:column; gap:12px; font-size:14.5px; color:var(--text-body);">
              <div>● اسأل: كيف يفيدني الدرس واقعياً؟</div>
              <div>● اربط المادة بهواياتك وطموحك.</div>
              <div>● استحضر أهدافك الشخصية دائماً.</div>
            </div>
          </div>
          <div class="card" style="padding:24px 18px; display:flex; flex-direction:column; align-items:center;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); width:76px; height:76px; font-size:30px; margin-bottom:14px;">C</div>
            <h3 style="font-size:20px; color:var(--navy);">ابنِ ثقتك</h3>
            <div style="font-size:12px; font-weight:700; color:var(--green); margin-bottom:16px;">Confidence</div>
            <div style="width:100%; display:flex; flex-direction:column; gap:12px; font-size:14.5px; color:var(--text-body);">
              <div>● قسّم المهمة الكبيرة لخطوات صغيرة.</div>
              <div>● احتفل بكل تقدم تحرزه يومياً.</div>
              <div>● تحكّم في خطتك ولا تتركها للصدفة.</div>
            </div>
          </div>
          <div class="card" style="padding:24px 18px; display:flex; flex-direction:column; align-items:center;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div class="badge-circle" style="background:var(--navy); width:76px; height:76px; font-size:30px; margin-bottom:14px;">S</div>
            <h3 style="font-size:20px; color:var(--navy);">استمتع بالإنجاز</h3>
            <div style="font-size:12px; font-weight:700; color:var(--navy); margin-bottom:16px;">Satisfaction</div>
            <div style="width:100%; display:flex; flex-direction:column; gap:12px; font-size:14.5px; color:var(--text-body);">
              <div>● كافئ نفسك بعد إنهاء جدولك.</div>
              <div>● شارك نجاحك مع أسرتك ومعلمك.</div>
              <div>● استشعر فخر الإنجاز والعدل.</div>
            </div>
          </div>
        </div>
        <div class="card" style="background:var(--gold-tint); border-color:var(--gold); padding:14px 24px; text-align:center;">
          <div class="card-right-bar" style="background:var(--gold);"></div>
          <span style="font-size:16px; font-weight:700; color:var(--navy);">قاعدة ذهبية (Keller, 2010): عندما تجتمع (الانتباه + الصلة + الثقة + الرضا) يتحوّل التعلّم إلى متعة وإنجاز!</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">9 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 10: MIDDLE SCHOOL SCALE -->
    <section class="slide" data-slide="10">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">أداة القياس المقننة</div>
          <div class="slide-title">مقياس الدافعية للمرحلة المتوسطة: كيف تكتشف مستواك؟</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body" style="gap:14px;">
        <div class="card" style="border-color:var(--blue); padding:16px 26px;">
          <div class="card-right-bar" style="background:var(--blue);"></div>
          <div style="font-size:19px; font-weight:700; color:var(--navy); margin-bottom:6px;">مقياس عوامل واستراتيجيات الدافعية للتعلّم (للمرحلة المتوسطة)</div>
          <div style="font-size:15px; color:var(--text-body); line-height:1.55;">
            أداة تقرير ذاتي سرّية ومقننة تتكوّن من <strong>57 فقرة</strong> (تدرج خماسي من 1 إلى 5، والدرجة الكلية من <strong>57 إلى 285</strong>)، تقيس 6 أبعاد رئيسية، وقد طُبّقت على عينة وطنية بلغت <strong>8,102 طالب وطالبة</strong>.
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:16px;">
          <div class="card" style="padding:14px; text-align:center;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div style="font-size:24px; font-weight:700; color:var(--blue);">57 فقرة</div>
            <div style="font-size:13px; color:var(--text-muted);">للمرحلة المتوسطة</div>
          </div>
          <div class="card" style="padding:14px; text-align:center;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div style="font-size:24px; font-weight:700; color:var(--turq); direction:ltr;">1 – 5</div>
            <div style="font-size:13px; color:var(--text-muted);">تدريج ليكرت الخماسي</div>
          </div>
          <div class="card" style="padding:14px; text-align:center;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div style="font-size:24px; font-weight:700; color:var(--green); direction:ltr;">57 – 285</div>
            <div style="font-size:13px; color:var(--text-muted);">نطاق الدرجات الكلي</div>
          </div>
          <div class="card" style="padding:14px; text-align:center;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div style="font-size:24px; font-weight:700; color:var(--navy);">8,102</div>
            <div style="font-size:13px; color:var(--text-muted);">طالب وطالبة بعينة التقنين</div>
          </div>
        </div>

        <div style="font-size:17px; font-weight:700; color:var(--navy);">مستويات الدافعية الخمسة وفق درجتك على المقياس:</div>

        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:14px; flex:1;">
          <div class="card" style="border-color:var(--green); padding:18px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div style="background:var(--green); color:#fff; font-weight:700; padding:6px 16px; border-radius:8px; font-size:15px; direction:ltr;">241 – 285</div>
            <div style="font-size:18px; font-weight:700;">مرتفع جداً</div>
            <div style="font-size:13.5px; color:var(--text-body);">تميّز وقيادة — حافظ على شغفك!</div>
          </div>
          <div class="card" style="border-color:var(--turq); padding:18px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div style="background:var(--turq); color:#fff; font-weight:700; padding:6px 16px; border-radius:8px; font-size:15px; direction:ltr;">195 – 240</div>
            <div style="font-size:18px; font-weight:700;">مرتفع</div>
            <div style="font-size:13.5px; color:var(--text-body);">أداء رائع — واصل التقدم!</div>
          </div>
          <div class="card" style="border-color:var(--blue); padding:18px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div style="background:var(--blue); color:#fff; font-weight:700; padding:6px 16px; border-radius:8px; font-size:15px; direction:ltr;">149 – 194</div>
            <div style="font-size:18px; font-weight:700;">متوسط</div>
            <div style="font-size:13.5px; color:var(--text-body);">بداية جيدة — طوّر عاداتك للقمة.</div>
          </div>
          <div class="card" style="border-color:var(--gold); padding:18px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div class="card-top-bar" style="background:var(--gold);"></div>
            <div style="background:var(--gold); color:var(--navy); font-weight:700; padding:6px 16px; border-radius:8px; font-size:15px; direction:ltr;">103 – 148</div>
            <div style="font-size:18px; font-weight:700;">ضعيف</div>
            <div style="font-size:13.5px; color:var(--text-body);">فرصة للاستفادة من الموجه الطلابي.</div>
          </div>
          <div class="card" style="border-color:var(--purple); padding:18px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div class="card-top-bar" style="background:var(--purple);"></div>
            <div style="background:var(--purple); color:#fff; font-weight:700; padding:6px 16px; border-radius:8px; font-size:15px; direction:ltr;">57 – 102</div>
            <div style="font-size:18px; font-weight:700;">ضعيف جداً</div>
            <div style="font-size:13.5px; color:var(--text-body);">نبدأ معاً خطة دعم وتشجيع قريبة!</div>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">10 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 11: INTERACTIVE SELF CHECK + QUIZ -->
    <section class="slide" data-slide="11">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">محطة تفاعلية (2)  •  تقييم ذاتي وسؤال سريع</div>
          <div class="slide-title">اختبر نفسك الآن! كم عبارة تنطبق عليك؟</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; flex:1;">
          <div class="card" style="padding:20px; display:flex; flex-direction:column; gap:10px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h3 style="font-size:18px; color:var(--navy);">قيّم نفسك من فقرات مقياس المتوسطة:</h3>
              <span id="self-score" style="font-size:13px; font-weight:700; color:var(--turq);">0 / 4 مطبّقة</span>
            </div>
            <div class="card self-item" style="background:var(--bg-light); padding:12px 14px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--turq); width:36px; height:36px; font-size:14px;">1</div>
              <div style="font-size:15px; font-weight:700;">أحرص على تنظيم الوقت بين المذاكرة والألعاب والأنشطة.</div>
            </div>
            <div class="card self-item" style="background:var(--bg-light); padding:12px 14px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--turq); width:36px; height:36px; font-size:14px;">2</div>
              <div style="font-size:15px; font-weight:700;">أستمتع بتحليل الأفكار وربط المعلومات ببعضها.</div>
            </div>
            <div class="card self-item" style="background:var(--bg-light); padding:12px 14px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--turq); width:36px; height:36px; font-size:14px;">3</div>
              <div style="font-size:15px; font-weight:700;">أطلب المساعدة من معلمي أو أسرتي عند مواجهة صعوبة.</div>
            </div>
            <div class="card self-item" style="background:var(--bg-light); padding:12px 14px; display:flex; align-items:center; gap:12px;">
              <div class="badge-circle" style="background:var(--turq); width:36px; height:36px; font-size:14px;">4</div>
              <div style="font-size:15px; font-weight:700;">أستخدم الخرائط الذهنية والمنصات التعليمية للمراجعة.</div>
            </div>
          </div>

          <div class="card" style="padding:20px; display:flex; flex-direction:column; gap:10px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div style="font-size:14px; font-weight:700; color:var(--blue);">سؤال ذكي للتحدّي:</div>
            <div style="font-size:18px; font-weight:700; color:var(--navy); line-height:1.4;">هل الشعور بقلق بسيط قبل الاختبار يُعدّ دائماً أمراً سلبياً؟</div>
            <div class="card choice-card" data-group="s11" data-correct="0" data-msg="غير دقيق — القلق الشديد يضرّ، لكن القلق المعتدل ينبّهك للاستعداد المبكر!" style="background:var(--bg-light); padding:10px 18px; display:flex; align-items:center; gap:12px;">
              <div class="card-right-bar" style="background:var(--purple);"></div>
              <div class="badge-circle" style="background:var(--purple); width:34px; height:34px; font-size:13px;">أ</div>
              <div style="font-size:14.5px; font-weight:700;">نعم، يمنعني تماماً من المذاكرة والاستعداد</div>
            </div>
            <div class="card choice-card" data-group="s11" data-correct="1" data-msg="إجابة صحيحة (ب)! القلق المعتدل محفّز إيجابي يدفعك لزيادة جهدك وتنظيم وقتك." style="background:var(--bg-light); padding:10px 18px; display:flex; align-items:center; gap:12px;">
              <div class="card-right-bar" style="background:var(--green);"></div>
              <div class="badge-circle" style="background:var(--green); width:34px; height:34px; font-size:13px;">ب</div>
              <div style="font-size:14.5px; font-weight:700;">لا، القلق المعتدل يدفعني لزيادة جهدي وتنظيم وقتي</div>
            </div>
            <div class="card choice-card" data-group="s11" data-correct="0" data-msg="القلق المعتدل مرتبط مباشرة بالاستعداد للاختبار في مقياس الدافعية — حاول مجدداً!" style="background:var(--bg-light); padding:10px 18px; display:flex; align-items:center; gap:12px;">
              <div class="card-right-bar" style="background:var(--blue);"></div>
              <div class="badge-circle" style="background:var(--blue); width:34px; height:34px; font-size:13px;">ج</div>
              <div style="font-size:14.5px; font-weight:700;">القلق لا علاقة له بالدراسة إطلاقاً</div>
            </div>
            <div class="card choice-card" data-group="s11" data-correct="0" data-msg="الاستعداد المبكر هو ما يزيل التوتر ويرفع الثقة في قاعة الاختبار!" style="background:var(--bg-light); padding:10px 18px; display:flex; align-items:center; gap:12px;">
              <div class="card-right-bar" style="background:var(--gold);"></div>
              <div class="badge-circle" style="background:var(--gold); color:var(--navy); width:34px; height:34px; font-size:13px;">د</div>
              <div style="font-size:14.5px; font-weight:700;">الأفضل عدم الاستعداد للاختبار لتجنّب القلق</div>
            </div>
          </div>
        </div>
        <div class="feedback-box card" id="s11-feedback" style="background:#E8F5ED; border-color:var(--green);">
          <div class="card-right-bar" style="background:var(--green);"></div>
          <span id="s11-msg">إجابة السؤال السريع: (ب) — كما يوضح المقياس، القلق المعتدل محفّز إيجابي يدفعك للاستعداد المنظّم وتنظيم وقتك!</span>
          <span style="font-size:13px; color:var(--green); white-space:nowrap;">تفاعلي: انقر لتقييم نفسك</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">11 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 12: SUPPORT TEAM -->
    <section class="slide" data-slide="12">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">شراكة وتكامل</div>
          <div class="slide-title">لست وحدك! فريقك الداعم نحو التفوّق</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body" style="gap:16px;">
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:18px; height:270px;">
          <div class="card" style="padding:20px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); width:56px; height:56px; font-size:20px;">1</div>
            <h3 style="font-size:19px;">أنت (القائد)</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">تحدّد أهدافك، تنظّم وقتك، وتبادر بالسؤال والتجربة واستثمار المنصات.</p>
          </div>
          <div class="card" style="padding:20px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); width:56px; height:56px; font-size:20px;">2</div>
            <h3 style="font-size:19px;">معلمك</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">يبسّط لك المادة، يشجّعك، ويمنحك تغذية راجعة إيجابية ترفع مستواك.</p>
          </div>
          <div class="card" style="padding:20px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); width:56px; height:56px; font-size:20px;">3</div>
            <h3 style="font-size:19px;">الموجه الطلابي</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">يساعدك في اكتشاف نقاط قوتك وتجاوز أي تحدٍّ عبر جلسات وبرامج ممتعة.</p>
          </div>
          <div class="card" style="padding:20px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px;">
            <div class="card-top-bar" style="background:var(--navy);"></div>
            <div class="badge-circle" style="background:var(--navy); width:56px; height:56px; font-size:20px;">4</div>
            <h3 style="font-size:19px;">أسرتك</h3>
            <p style="font-size:14.5px; color:var(--text-body); line-height:1.55;">سندك الأول بالتشجيع وتوفير بيئة المذاكرة والتواصل الإيجابي مع المدرسة.</p>
          </div>
        </div>

        <div style="font-size:17px; font-weight:700; color:var(--navy);">تقدّم لك المدرسة 3 مسارات توجيهية متكاملة:</div>

        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:20px; flex:1;">
          <div class="card" style="border-color:var(--blue); padding:18px 24px;">
            <div class="card-right-bar" style="background:var(--blue);"></div>
            <div style="font-size:18px; font-weight:700; color:var(--blue); margin-bottom:6px;">برامج تطويرية</div>
            <div style="font-size:15px; color:var(--text-body); line-height:1.5;">لتنمية مهاراتك واستثارة قدراتك نحو التميز.</div>
          </div>
          <div class="card" style="border-color:var(--turq); padding:18px 24px;">
            <div class="card-right-bar" style="background:var(--turq);"></div>
            <div style="font-size:18px; font-weight:700; color:var(--turq); margin-bottom:6px;">برامج وقائية</div>
            <div style="font-size:15px; color:var(--text-body); line-height:1.5;">لتبصيرك وحمايتك من العقبات قبل وقوعها.</div>
          </div>
          <div class="card" style="border-color:var(--green); padding:18px 24px;">
            <div class="card-right-bar" style="background:var(--green);"></div>
            <div style="font-size:18px; font-weight:700; color:var(--green); margin-bottom:6px;">برامج علاجية</div>
            <div style="font-size:15px; color:var(--text-body); line-height:1.5;">لمساندتك بخطط فردية ومشوّقة عند أي تعثّر.</div>
          </div>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">12 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 13: 7-DAY CHALLENGE -->
    <section class="slide" data-slide="13">
      <div class="top-grad"></div>
      <div class="chrome-header">
        <div class="header-right">
          <div class="section-tag">محطة تفاعلية (3)  •  تحدّي التطبيق</div>
          <div class="slide-title">تحدّي الـ 7 أيام لأبطال المرحلة المتوسطة!</div>
        </div>
        <img class="header-logo" src="${LOGO_COLOR}" alt="شعار وزارة التعليم" />
      </div>
      <div class="slide-body">
        <div class="hero-grad-box" style="height:98px;">
          <div style="font-size:25px; font-weight:700;">تحدّي الأسبوع: اختر عادة واحدة فقط تلتزم بها بدءاً من اليوم!</div>
        </div>
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:20px; flex:1;">
          <div class="card choice-card" data-group="s13" data-msg="بطل! اخترت (تحدّي التنظيم) — التزامك بالواجبات أولاً سيمنحك راحة بال ونوماً مبكراً طوال الأسبوع." style="padding:22px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
            <div class="card-top-bar" style="background:var(--blue);"></div>
            <div class="badge-circle" style="background:var(--blue); width:52px; height:52px; font-size:18px;">1</div>
            <h3 style="font-size:19px;">تحدّي التنظيم</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.5;">أؤدّي واجباتي اليومية أولاً قبل الألعاب والجوال لمدة 7 أيام متتالية.</p>
            <div style="width:100%; background:#EBF2F9; color:var(--navy); font-weight:700; padding:8px; border-radius:8px; font-size:13.5px;">التأثير: راحة بال ونوم مبكر</div>
          </div>
          <div class="card choice-card" data-group="s13" data-msg="رائع! اخترت (تحدّي المذاكرة الذكية) — الخرائط الذهنية تجعل الحفظ أسرع والفهم أعمق!" style="padding:22px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
            <div class="card-top-bar" style="background:var(--turq);"></div>
            <div class="badge-circle" style="background:var(--turq); width:52px; height:52px; font-size:18px;">2</div>
            <h3 style="font-size:19px;">تحدّي المذاكرة الذكية</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.5;">ألخّص درساً واحداً هذا الأسبوع باستخدام خريطة ذهنية ملونة أو جدول.</p>
            <div style="width:100%; background:var(--turq-tint); color:var(--navy); font-weight:700; padding:8px; border-radius:8px; font-size:13.5px;">التأثير: فهم أعمق وتذكّر أسرع</div>
          </div>
          <div class="card choice-card" data-group="s13" data-msg="شجاع! اخترت (تحدّي الشجاعة) — السؤال في الفصل هو مفتاح الفهم والثقة بالنفس." style="padding:22px; text-align:center; display:flex; flex-direction:column; align-items:center; justify-content:space-between;">
            <div class="card-top-bar" style="background:var(--green);"></div>
            <div class="badge-circle" style="background:var(--green); width:52px; height:52px; font-size:18px;">3</div>
            <h3 style="font-size:19px;">تحدّي الشجاعة</h3>
            <p style="font-size:15px; color:var(--text-body); line-height:1.5;">أطرح سؤالاً واحداً في الحصة أو أستعين بمعلمي فيما لم أفهمه فوراً.</p>
            <div style="width:100%; background:#E8F5ED; color:var(--navy); font-weight:700; padding:8px; border-radius:8px; font-size:13.5px;">التأثير: ثقة بالنفس وتفاعل إيجابي</div>
          </div>
        </div>
        <div class="card" id="s13-feedback" style="background:var(--navy); border-color:var(--navy); padding:15px 24px; text-align:center;">
          <span id="s13-msg" style="font-size:16px; font-weight:700; color:var(--turq-light);">سؤال ختامي للمشاركة: ما الحلم أو التخصص الذي تتمنى الوصول إليه مستقبلاً؟ وكيف يقرّبك اجتهادك اليوم منه؟</span>
        </div>
      </div>
      <div class="chrome-footer">
        <div class="footer-right">وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة</div>
        <div class="footer-pill">13 / 14</div>
        <div class="footer-left">WWW.MOE.GOV.SA</div>
      </div>
    </section>

    <!-- SLIDE 14: CLOSING -->
    <section class="slide dark" data-slide="14">
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:40px 60px; text-align:center; gap:24px;">
        <img src="${LOGO_WHITE}" alt="شعار وزارة التعليم" style="height:160px; width:auto;" />
        <h2 style="font-size:36px; font-weight:700; color:#fff; margin-top:10px;">
          تفوّقك يبدأ بخطوة.. وثقتك بنفسك تصنع مستقبلك!
        </h2>
        <div style="width:320px; height:6px; border-radius:999px; background:url('${GRAD_BAR}') center/100% 100% no-repeat;"></div>
        <p style="font-size:22px; font-weight:700; color:var(--turq-light);">
          شكراً لحسن استماعكم وتفاعلكم يا أبطال المرحلة المتوسطة
        </p>
      </div>
      <div style="text-align:center; padding-bottom:24px; font-size:14px; color:#CBD5E1;">
        <span style="direction:ltr; display:inline-block;">WWW.MOE.GOV.SA</span> &nbsp;&nbsp;|&nbsp;&nbsp; وزارة التعليم — الإدارة العامة للتوجيه الطلابي
      </div>
      <div class="top-grad" style="height:10px;"></div>
    </section>

  </div>
</div>

<div class="nav-controls">
  <button class="nav-btn" onclick="prevSlide()">السابق ◀</button>
  <span class="nav-counter" id="counter">1 / 14</span>
  <button class="nav-btn" onclick="nextSlide()">▶ التالي</button>
  <button class="nav-btn" onclick="window.print()">طباعة / PDF</button>
</div>

<script>
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 1;

  function fitStage() {
    const stage = document.getElementById('stage');
    const sx = window.innerWidth / 1280;
    const sy = window.innerHeight / 720;
    const scale = Math.min(sx, sy);
    stage.style.transform = 'scale(' + scale + ')';
  }
  window.addEventListener('resize', fitStage);
  fitStage();

  function showSlide(n) {
    current = Math.max(1, Math.min(total, n));
    slides.forEach((s, i) => s.classList.toggle('active', i + 1 === current));
    document.getElementById('counter').textContent = current + ' / ' + total;
  }

  function nextSlide() { showSlide(current + 1); }
  function prevSlide() { showSlide(current - 1); }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    }
  });

  // Interactive choices
  document.querySelectorAll('.choice-card').forEach((card) => {
    card.addEventListener('click', () => {
      const group = card.dataset.group;
      document.querySelectorAll('.choice-card[data-group="' + group + '"]').forEach((c) => {
        c.classList.remove('selected-ok', 'selected-try', 'selected-info');
      });
      if (card.dataset.correct === '1') {
        card.classList.add('selected-ok');
      } else if (card.dataset.correct === '0') {
        card.classList.add('selected-try');
      } else {
        card.classList.add('selected-info');
      }
      const msgEl = document.getElementById(group + '-msg');
      if (msgEl && card.dataset.msg) msgEl.textContent = card.dataset.msg;
    });
  });

  // Slide 11 self-check toggles
  document.querySelectorAll('.self-item').forEach((item) => {
    item.addEventListener('click', () => {
      item.classList.toggle('checked');
      const count = document.querySelectorAll('.self-item.checked').length;
      document.getElementById('self-score').textContent = count + ' / 4 مطبّقة';
    });
  });

  // Query param support (?slide=N&clean=1)
  const params = new URLSearchParams(window.location.search);
  const sParam = parseInt(params.get('slide'), 10);
  if (!isNaN(sParam)) showSlide(sParam);
  if (params.get('clean') === '1') document.body.classList.add('clean-mode');
</script>
</body>
</html>
`;

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log(`Built interactive HTML presentation: ${outHtmlPath} (${Buffer.byteLength(html)} bytes)`);
