import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PptxGenJS from 'pptxgenjs';
import JSZip from 'jszip';
import { PNG } from 'pngjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'assets');
const outPath = path.join(rootDir, 'تنمية_الدافعية_لرفع_المستوى_التحصيلي.pptx');

// Official MoE Brand Palette v1.4 (Nov 2026)
const C = {
  NAVY: '1D2739',
  NAVY_DEEP: '141C2B',
  GREEN: '4BA46E',
  BLUE: '4D7DB3',
  TURQ: '3CB5B1',
  TURQ_LIGHT: '8AD3D0',
  TURQ_TINT: 'D8F0EF',
  GOLD: 'BEB39A',
  GOLD_TINT: 'F2F0EB',
  PURPLE: '7B57EA',
  PURPLE_TINT: 'E5DDFB',
  WHITE: 'FFFFFF',
  BG_LIGHT: 'F6F9FB',
  CARD_LIGHT: 'FFFFFF',
  BORDER: 'DCE4EC',
  TEXT_DARK: '1D2739',
  TEXT_BODY: '334155',
  TEXT_MUTED: '64748B',
  BLUE_TINT: 'EBF2F9',
  GREEN_TINT: 'E8F5ED',
};

const FONT = 'Segoe UI';
const W = 13.333;
const H = 7.5;

const logoColorBuf = fs.readFileSync(path.join(assetsDir, 'moe_logo_color.png'));
const logoPngMeta = PNG.sync.read(logoColorBuf);
const LOGO_ASPECT = logoPngMeta.width / logoPngMeta.height;

const ASSETS = {
  logoColor: path.join(assetsDir, 'moe_logo_color.png'),
  logoWhite: path.join(assetsDir, 'moe_logo_white.png'),
  gradBar: path.join(assetsDir, 'grad_bar.png'),
  coverBg: path.join(assetsDir, 'cover_bg.png'),
  darkCardGrad: path.join(assetsDir, 'dark_card_grad.png'),
};

function addChrome(pres, slide, { sectionTag, title, pageNum, dark = false }) {
  if (dark) {
    slide.addImage({ path: ASSETS.coverBg, x: 0, y: 0, w: W, h: H });
  } else {
    slide.background = { color: C.BG_LIGHT };
  }

  // Top MoE signature gradient bar
  slide.addImage({ path: ASSETS.gradBar, x: 0, y: 0, w: W, h: 0.08 });

  // Official MoE logo top-left (no shadow, exact aspect ratio)
  const logoH = 0.72;
  const logoW = +(logoH * LOGO_ASPECT).toFixed(4);
  slide.addImage({
    path: dark ? ASSETS.logoWhite : ASSETS.logoColor,
    x: 0.48,
    y: 0.20,
    w: logoW,
    h: logoH,
  });

  // Section tag top-right
  slide.addText(sectionTag, {
    x: 7.5,
    y: 0.22,
    w: 5.35,
    h: 0.28,
    fontFace: FONT,
    fontSize: 11,
    bold: true,
    color: dark ? C.TURQ_LIGHT : C.TURQ,
    align: 'right',
    valign: 'middle',
    rtlMode: true,
    margin: 0,
  });

  // Slide main title top-right
  slide.addText(title, {
    x: 1.75,
    y: 0.50,
    w: 11.10,
    h: 0.50,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: dark ? C.WHITE : C.NAVY,
    align: 'right',
    valign: 'middle',
    rtlMode: true,
    margin: 0,
  });

  // Header hairline
  slide.addShape(pres.ShapeType.rect, {
    x: 0.48,
    y: 1.08,
    w: 12.37,
    h: 0.015,
    fill: { color: dark ? '2F3E56' : C.BORDER },
    line: { type: 'none' },
  });

  // Footer hairline
  slide.addShape(pres.ShapeType.rect, {
    x: 0.48,
    y: 7.00,
    w: 12.37,
    h: 0.015,
    fill: { color: dark ? '2F3E56' : C.BORDER },
    line: { type: 'none' },
  });

  // Footer left website
  slide.addText('WWW.MOE.GOV.SA', {
    x: 0.48,
    y: 7.06,
    w: 2.6,
    h: 0.30,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: dark ? C.TURQ_LIGHT : C.BLUE,
    align: 'left',
    valign: 'middle',
    margin: 0,
  });

  // Footer center slide pill
  slide.addShape(pres.ShapeType.roundRect, {
    x: 6.18,
    y: 7.07,
    w: 0.96,
    h: 0.28,
    rectRadius: 0.14,
    fill: { color: dark ? '26354D' : C.TURQ_TINT },
    line: { type: 'none' },
  });
  slide.addText(`${pageNum} / 14`, {
    x: 6.18,
    y: 7.07,
    w: 0.96,
    h: 0.28,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: dark ? C.WHITE : C.NAVY,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });

  // Footer right Arabic label
  slide.addText('وزارة التعليم  |  الإدارة العامة للتوجيه الطلابي — المرحلة المتوسطة', {
    x: 7.30,
    y: 7.06,
    w: 5.55,
    h: 0.30,
    fontFace: FONT,
    fontSize: 9.5,
    color: dark ? 'CBD5E1' : C.TEXT_MUTED,
    align: 'right',
    valign: 'middle',
    rtlMode: true,
    margin: 0,
  });
}

function addCard(pres, slide, { x, y, w, h, fill = C.WHITE, borderColor = C.BORDER, topAccent = null, rightAccent = null }) {
  slide.addShape(pres.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.10,
    fill: { color: fill },
    line: { color: borderColor, width: 1 },
  });
  if (topAccent) {
    slide.addShape(pres.ShapeType.rect, {
      x: x + 0.08,
      y,
      w: w - 0.16,
      h: 0.07,
      fill: { color: topAccent },
      line: { type: 'none' },
    });
  }
  if (rightAccent) {
    slide.addShape(pres.ShapeType.rect, {
      x: x + w - 0.08,
      y: y + 0.08,
      w: 0.08,
      h: h - 0.16,
      fill: { color: rightAccent },
      line: { type: 'none' },
    });
  }
}

function addBadge(pres, slide, { x, y, size = 0.44, text, fill = C.BLUE, textColor = C.WHITE, fontSize = 13 }) {
  slide.addShape(pres.ShapeType.ellipse, {
    x,
    y,
    w: size,
    h: size,
    fill: { color: fill },
    line: { type: 'none' },
  });
  slide.addText(text, {
    x,
    y,
    w: size,
    h: size,
    fontFace: FONT,
    fontSize,
    bold: true,
    color: textColor,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });
}

async function postProcessRtlOoxml(buffer) {
  const zip = await JSZip.loadAsync(buffer);
  const ARABIC_RE = /[\u0600-\u06FF]/;

  // 1. Add rtl="1" to ppt/presentation.xml
  const presXmlPath = 'ppt/presentation.xml';
  let presXml = await zip.file(presXmlPath).async('string');
  if (!/<p:presentation[^>]*\brtl="1"/.test(presXml)) {
    presXml = presXml.replace(/<p:presentation\b/, '<p:presentation rtl="1"');
    zip.file(presXmlPath, presXml);
  }

  // 2. Enforce rtl="1", lang="ar-SA", and <a:cs typeface="Segoe UI"/> on every Arabic slide paragraph/run
  const slidePaths = Object.keys(zip.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));

  for (const sPath of slidePaths) {
    let xml = await zip.file(sPath).async('string');

    xml = xml.replace(/<a:p\b[^>]*>[\s\S]*?<\/a:p>/g, (pBlock) => {
      const textOnly = (pBlock.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g) || []).join('');
      if (!ARABIC_RE.test(textOnly)) return pBlock;

      let updated = pBlock;

      // Ensure <a:pPr> has rtl="1"
      if (/<a:pPr\b/.test(updated)) {
        updated = updated.replace(/<a:pPr\b([^>]*)(\/?)>/, (m, attrs, selfClose) => {
          let newAttrs = attrs;
          if (!/\brtl=/.test(newAttrs)) {
            newAttrs += ' rtl="1"';
          } else {
            newAttrs = newAttrs.replace(/\brtl="0"/, 'rtl="1"');
          }
          if (!/\balgn=/.test(newAttrs)) {
            newAttrs += ' algn="r"';
          }
          return `<a:pPr${newAttrs}${selfClose}>`;
        });
      } else {
        updated = updated.replace(/^<a:p\b[^>]*>/, (m) => `${m}<a:pPr algn="r" rtl="1"/>`);
      }

      // Ensure every Arabic <a:r> has lang="ar-SA" and <a:cs typeface="Segoe UI"/>
      updated = updated.replace(/<a:r\b[\s\S]*?<\/a:r>/g, (rBlock) => {
        const tMatch = rBlock.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/);
        if (!tMatch || !ARABIC_RE.test(tMatch[1])) return rBlock;

        let rUp = rBlock;
        if (/<a:rPr\b[^>]*\/>/.test(rUp)) {
          rUp = rUp.replace(/<a:rPr\b([^>]*)\/>/, (m, attrs) => {
            let na = attrs;
            if (!/\blang=/.test(na)) na += ' lang="ar-SA"';
            else na = na.replace(/\blang="[^"]*"/, 'lang="ar-SA"');
            return `<a:rPr${na}><a:latin typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:rPr>`;
          });
        } else if (/<a:rPr\b[^>]*>/.test(rUp)) {
          rUp = rUp.replace(/<a:rPr\b([^>]*)>/, (m, attrs) => {
            let na = attrs;
            if (!/\blang=/.test(na)) na += ' lang="ar-SA"';
            else na = na.replace(/\blang="[^"]*"/, 'lang="ar-SA"');
            return `<a:rPr${na}>`;
          });
          if (!/<a:cs\b/.test(rUp)) {
            rUp = rUp.replace(/<\/a:rPr>/, `<a:cs typeface="${FONT}"/></a:rPr>`);
          } else {
            rUp = rUp.replace(/<a:cs\b[^>]*\/>/, `<a:cs typeface="${FONT}"/>`);
          }
        } else {
          rUp = rUp.replace(/^<a:r\b[^>]*>/, (m) => `${m}<a:rPr lang="ar-SA"><a:latin typeface="${FONT}"/><a:cs typeface="${FONT}"/></a:rPr>`);
        }
        return rUp;
      });

      return updated;
    });

    zip.file(sPath, xml);
  }

  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}

async function buildPresentation() {
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.rtlMode = true;
  pres.author = 'وزارة التعليم - الإدارة العامة للتوجيه الطلابي';
  pres.subject = 'تنمية الدافعية لرفع المستوى التحصيلي للطلبة - المرحلة المتوسطة';
  pres.title = 'تنمية الدافعية لرفع المستوى التحصيلي';

  // =========================================================================
  // SLIDE 1: الغلاف (Dark Brand Hero #1D2739)
  // =========================================================================
  {
    const s = pres.addSlide();
    s.addImage({ path: ASSETS.coverBg, x: 0, y: 0, w: W, h: H });
    s.addImage({ path: ASSETS.gradBar, x: 0, y: 0, w: W, h: 0.10 });

    // Centered official white MoE logo
    const logoW = 2.05;
    const logoH = +(logoW / LOGO_ASPECT).toFixed(4);
    s.addImage({
      path: ASSETS.logoWhite,
      x: +((W - logoW) / 2).toFixed(4),
      y: 0.85,
      w: logoW,
      h: logoH,
    });

    // Stage pill badge
    s.addShape(pres.ShapeType.roundRect, {
      x: 4.35,
      y: 2.85,
      w: 4.63,
      h: 0.44,
      rectRadius: 0.22,
      fill: { color: '24344C' },
      line: { color: C.TURQ, width: 1.2 },
    });
    s.addText('عرض تفاعلي شيّق لطلبة المرحلة المتوسطة', {
      x: 4.35,
      y: 2.85,
      w: 4.63,
      h: 0.44,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // Main Cover Title
    s.addText('تنمية الدافعية لرفع المستوى التحصيلي', {
      x: 1.0,
      y: 3.50,
      w: 11.333,
      h: 0.95,
      fontFace: FONT,
      fontSize: 36,
      bold: true,
      color: C.WHITE,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // Subtitle
    s.addText('مفاتيح الحماس، عادات التعلّم الذكية، وكيف تكتشف قدراتك نحو التفوّق', {
      x: 1.5,
      y: 4.50,
      w: 10.333,
      h: 0.50,
      fontFace: FONT,
      fontSize: 17,
      color: 'D8E6F0',
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // Gradient Accent Divider
    s.addImage({ path: ASSETS.gradBar, x: 4.66, y: 5.30, w: 4.0, h: 0.06 });

    // Metadata
    s.addText('وزارة التعليم  |  وكالة الوزارة للتعليم العام  |  الإدارة العامة للتوجيه الطلابي', {
      x: 1.5,
      y: 5.65,
      w: 10.333,
      h: 0.40,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.GOLD,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addText('WWW.MOE.GOV.SA', {
      x: 0,
      y: 6.80,
      w: W,
      h: 0.35,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });

    s.addNotes('مرحباً بكم يا أبطال المرحلة المتوسطة! في هذا العرض المختصر والشيّق سنتعرّف معاً على سر الدافعية، وكيف نحول الدراسة من عبء إلى متعة وإنجاز وفق الدليل الإجرائي لوزارة التعليم.');
  }

  // =========================================================================
  // SLIDE 2: سؤال افتتاحي (كسر الجليد — للطلاب مباشرة)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'سؤال للنقاش  •  كسر الجليد',
      title: 'لنسأل أنفسنا في البداية.. ما الذي يدفعك للتفوق؟',
      pageNum: 2,
    });

    // Gradient Hero Question Card
    s.addImage({ path: ASSETS.darkCardGrad, x: 0.48, y: 1.26, w: 12.37, h: 1.30 });
    s.addText('بصراحة.. ما أكثر ما يحفّزك للمذاكرة والاجتهاد؟', {
      x: 0.85,
      y: 1.38,
      w: 11.63,
      h: 1.06,
      fontFace: FONT,
      fontSize: 24,
      bold: true,
      color: C.WHITE,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // 2x2 Choice Cards (RTL right-to-left: أ top-right, ب top-left, ج bottom-right, د bottom-left)
    const choices = [
      { letter: 'أ', text: 'الحصول على درجات عالية وتكريم وتقدير من المدرسة', color: C.BLUE, x: 6.78, y: 2.82 },
      { letter: 'ب', text: 'الفضول وحب اكتشاف المعلومات الجديدة وفهمها', color: C.TURQ, x: 0.48, y: 2.82 },
      { letter: 'ج', text: 'تحقيق حلمي ومستقبلي والتخصص الذي أتمناه', color: C.GREEN, x: 6.78, y: 4.30 },
      { letter: 'د', text: 'تشجيع والديّ ومعلميني وفخرهم بإنجازي', color: C.NAVY, x: 0.48, y: 4.30 },
    ];

    for (const ch of choices) {
      addCard(pres, s, { x: ch.x, y: ch.y, w: 6.07, h: 1.24, rightAccent: ch.color });
      addBadge(pres, s, { x: ch.x + 5.30, y: ch.y + 0.36, size: 0.52, text: ch.letter, fill: ch.color, fontSize: 16 });
      s.addText(ch.text, {
        x: ch.x + 0.25,
        y: ch.y + 0.16,
        w: 4.88,
        h: 0.92,
        fontFace: FONT,
        fontSize: 15,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    }

    // Bottom reflection bar
    addCard(pres, s, { x: 0.48, y: 5.82, w: 12.37, h: 0.94, fill: C.TURQ_TINT, borderColor: C.TURQ, rightAccent: C.TURQ });
    s.addText('رسالة سريعة: كل إجابة صحيحة! الجمع بين الدافعية الداخلية (ب، ج) والدافعية الخارجية (أ، د) هو سر التفوق المستمر.', {
      x: 0.72,
      y: 5.90,
      w: 11.88,
      h: 0.78,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.NAVY,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('اطلب من الطلاب التصويت برفع اليد (أ، ب، ج، د) خلال 45 ثانية. وضّح أن الدافعية قد تكون داخلية (الشغف والحلم) أو خارجية (الدرجات والتكريم)، وأقوى الطلاب من يجمع بينهما.');
  }

  // =========================================================================
  // SLIDE 3: ما هي الدافعية؟ (مبسّطة للطالب المتوسط)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'المفهوم الأساسي',
      title: 'ما هي الدافعية؟ ولماذا تُعدّ وقود التفوق؟',
      pageNum: 3,
    });

    // Right Card: Definition
    addCard(pres, s, { x: 6.78, y: 1.28, w: 6.07, h: 3.70, topAccent: C.NAVY });
    s.addText('تعريف الدافعية للتعلّم', {
      x: 7.05,
      y: 1.48,
      w: 5.50,
      h: 0.42,
      fontFace: FONT,
      fontSize: 18,
      bold: true,
      color: C.NAVY,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });
    s.addText(
      'هي "الوقود" والطاقة العقلية التي تنشّط رغبتك في التعلّم، وتدفعك لاختيار أهدافك، وتوجّه خطواتك، وتحافظ على استمرارك حتى تصل إلى النجاح.',
      {
        x: 7.05,
        y: 2.02,
        w: 5.50,
        h: 1.45,
        fontFace: FONT,
        fontSize: 14.5,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      }
    );
    addCard(pres, s, { x: 7.05, y: 3.68, w: 5.50, h: 1.05, fill: C.BLUE_TINT, borderColor: C.BLUE });
    s.addText('حقيقة علمية: تعد الدافعية شرطاً أساساً لحدوث التعلّم؛ فبدون حدٍّ أدنى منها يصعب الفهم والاستيعاب مهما كانت القدرات.', {
      x: 7.22,
      y: 3.76,
      w: 5.16,
      h: 0.90,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.NAVY,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // Left Card: Two Types
    addCard(pres, s, { x: 0.48, y: 1.28, w: 6.07, h: 3.70, topAccent: C.GREEN });
    s.addText('نوعان يكملان بعضهما', {
      x: 0.75,
      y: 1.48,
      w: 5.50,
      h: 0.42,
      fontFace: FONT,
      fontSize: 18,
      bold: true,
      color: C.GREEN,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // Intrinsic sub-box
    addCard(pres, s, { x: 0.75, y: 2.05, w: 5.50, h: 1.26, fill: C.GREEN_TINT, borderColor: C.GREEN, rightAccent: C.GREEN });
    s.addText('1. الدافعية الداخلية (من داخلك)', {
      x: 0.95,
      y: 2.13,
      w: 5.05,
      h: 0.34,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });
    s.addText('تتعلم لأن العلم ينير عقلك، وتشعر بمتعة الاكتشاف والتحدي وتطوير مهاراتك الشخصية.', {
      x: 0.95,
      y: 2.50,
      w: 5.05,
      h: 0.72,
      fontFace: FONT,
      fontSize: 13,
      color: C.TEXT_BODY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });

    // Extrinsic sub-box
    addCard(pres, s, { x: 0.75, y: 3.48, w: 5.50, h: 1.26, fill: C.GOLD_TINT, borderColor: C.GOLD, rightAccent: C.GOLD });
    s.addText('2. الدافعية الخارجية (من حولك)', {
      x: 0.95,
      y: 3.56,
      w: 5.05,
      h: 0.34,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });
    s.addText('تجتهد لتحقيق درجات مرتفعة، ونيل التكريم والتقدير، وإسعاد أسرتك ومعلميك.', {
      x: 0.95,
      y: 3.93,
      w: 5.05,
      h: 0.72,
      fontFace: FONT,
      fontSize: 13,
      color: C.TEXT_BODY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });

    // Bottom Equation Strip (RTL right to left: قدراتك + دافعية + عادات = تفوق)
    const eqItems = [
      { x: 9.85, w: 3.00, label: 'قدراتك ومواهبك', sub: 'ما تمتلكه من ذكاء ومهارة', fill: C.WHITE, border: C.BLUE, fg: C.NAVY },
      { x: 6.60, w: 2.90, label: 'دافعية عالية', sub: 'شغف وطاقة للاستمرار', fill: C.WHITE, border: C.TURQ, fg: C.NAVY },
      { x: 3.35, w: 2.90, label: 'عادات دراسية ذكية', sub: 'تنظيم وتركيز ومراجعة', fill: C.WHITE, border: C.GREEN, fg: C.NAVY },
      { x: 0.48, w: 2.52, label: 'تفوّق دراسي مستدام', sub: 'نتائج مميزة وثقة بالنفس', fill: C.NAVY, border: C.NAVY, fg: C.WHITE },
    ];
    for (const item of eqItems) {
      addCard(pres, s, { x: item.x, y: 5.28, w: item.w, h: 1.44, fill: item.fill, borderColor: item.border });
      s.addText(item.label, {
        x: item.x + 0.12,
        y: 5.44,
        w: item.w - 0.24,
        h: 0.48,
        fontFace: FONT,
        fontSize: 15,
        bold: true,
        color: item.fg,
        align: 'center',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(item.sub, {
        x: item.x + 0.12,
        y: 5.96,
        w: item.w - 0.24,
        h: 0.56,
        fontFace: FONT,
        fontSize: 11.5,
        color: item.fg === C.WHITE ? C.TURQ_LIGHT : C.TEXT_MUTED,
        align: 'center',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    }
    // Operators (+, +, =)
    for (const op of [{ x: 9.50, t: '+' }, { x: 6.25, t: '+' }, { x: 3.00, t: '=' }]) {
      s.addText(op.t, {
        x: op.x,
        y: 5.65,
        w: 0.35,
        h: 0.60,
        fontFace: FONT,
        fontSize: 24,
        bold: true,
        color: C.TURQ,
        align: 'center',
        valign: 'middle',
        margin: 0,
      });
    }

    s.addNotes('شبّه الدافعية بوقود السيارة: السيارة الممتازة (قدرات الطالب) لا تتحرك بدون وقود (الدافعية) وخطة طريق (العادات الدراسية).');
  }

  // =========================================================================
  // SLIDE 4: ماذا تستفيد من برنامج تنمية الدافعية؟ (2x2 Bold Cards)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'أهداف البرنامج لك',
      title: 'ماذا تستفيد من برنامج تنمية الدافعية؟',
      pageNum: 4,
    });

    const cards = [
      {
        num: '01',
        title: 'اكتشف قدراتك ومواهبك',
        desc: 'يساعدك البرنامج على تكوين أفكار إيجابية عن ذاتك، ومعرفة نقاط قوتك ومواهبك لتزيد ثقتك بنفسك داخل الفصل وخارجه.',
        color: C.BLUE,
        x: 6.78,
        y: 1.32,
      },
      {
        num: '02',
        title: 'تعلّم بذكاء وعادات صحيحة',
        desc: 'يكسبك أفضل الممارسات والعادات الدراسية لتنظيم وقتك بين المذاكرة واللعب والراحة، والوصول لأعلى تحصيل بأقل توتر.',
        color: C.TURQ,
        x: 0.48,
        y: 1.32,
      },
      {
        num: '03',
        title: 'استمتع بالمدرسة والتعلّم',
        desc: 'يبني لديك اتجاهات إيجابية نحو المواد الدراسية والمعلمين والأنشطة، لتتحول الحصة الدراسية إلى مساحة إبداع وتفاعل.',
        color: C.GREEN,
        x: 6.78,
        y: 4.02,
      },
      {
        num: '04',
        title: 'تجاوز التحديات مبكراً',
        desc: 'يمنحك مساندة تربوية من الموجه الطلابي ومعلميك وأسرتك للتغلب على الملل أو قلق الاختبارات أو أي صعوبة دراسية.',
        color: C.NAVY,
        x: 0.48,
        y: 4.02,
      },
    ];

    for (const c of cards) {
      addCard(pres, s, { x: c.x, y: c.y, w: 6.07, h: 2.46, topAccent: c.color });
      addBadge(pres, s, { x: c.x + 5.20, y: c.y + 0.34, size: 0.62, text: c.num, fill: c.color, fontSize: 16 });
      s.addText(c.title, {
        x: c.x + 0.30,
        y: c.y + 0.36,
        w: 4.72,
        h: 0.56,
        fontFace: FONT,
        fontSize: 18,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(c.desc, {
        x: c.x + 0.32,
        y: c.y + 1.10,
        w: 5.45,
        h: 1.15,
        fontFace: FONT,
        fontSize: 14,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    }

    s.addNotes('اربط هذه الفوائد الأربع باحتياجات طالب المرحلة المتوسطة: بناء الثقة بالذات، التنظيم، الاستمتاع بالبيئة المدرسية، والدعم عند الصعوبات.');
  }

  // =========================================================================
  // SLIDE 5: المفاتيح السبعة لدافعيتك (7 Factors — 4 top + 3 bottom)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'خريطة الدافعية',
      title: 'المفاتيح السبعة المؤثرة في دافعيتك للتعلّم',
      pageNum: 5,
    });

    const topRow = [
      { n: '1', title: 'أهدافك', desc: 'توجهك الداخلي لحب العلم، وتطلّعك للدرجات والتميز.', color: C.BLUE },
      { n: '2', title: 'ميولك واهتماماتك', desc: 'ربط الدروس بشغفك وهواياتك ومستقبلك المهني.', color: C.TURQ },
      { n: '3', title: 'كفاءتك الذاتية', desc: 'ثقتك بنفسك، حب التحدي، التفكير الناقد، والفضول.', color: C.GREEN },
      { n: '4', title: 'بيئتك المدرسية', desc: 'المعلم، الأنشطة، تعلّم الأقران، والانضباط الآمن.', color: C.NAVY },
    ];

    const wTop = 2.91;
    const gap = 0.24;
    // RTL order: 1 is rightmost
    topRow.forEach((item, idx) => {
      const x = +(12.85 - (idx + 1) * wTop - idx * gap).toFixed(4);
      addCard(pres, s, { x, y: 1.32, w: wTop, h: 2.52, topAccent: item.color });
      addBadge(pres, s, { x: x + wTop - 0.66, y: 1.56, size: 0.46, text: item.n, fill: item.color, fontSize: 14 });
      s.addText(item.title, {
        x: x + 0.16,
        y: 2.12,
        w: wTop - 0.32,
        h: 0.42,
        fontFace: FONT,
        fontSize: 16,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(item.desc, {
        x: x + 0.16,
        y: 2.60,
        w: wTop - 0.32,
        h: 1.10,
        fontFace: FONT,
        fontSize: 13,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    const botRow = [
      { n: '5', title: 'عاداتك الدراسية', desc: 'التنظيم، التدرب، واختيار مكان هادئ للمذاكرة.', color: C.TURQ },
      { n: '6', title: 'مشاعرك وقلق الاختبار', desc: 'تحويل القلق قبل الاختبار إلى طاقة إيجابية منظّمة.', color: C.PURPLE },
      { n: '7', title: 'أسرتك الداعمة', desc: 'تشجيع والديك، متابعتهم، وتواصلهما مع المدرسة.', color: C.GREEN },
    ];
    const wBot = 3.80;
    const gapBot = 0.28;
    const totalBotW = 3 * wBot + 2 * gapBot;
    const startRightBot = +(W - (W - totalBotW) / 2).toFixed(4);

    botRow.forEach((item, idx) => {
      const x = +(startRightBot - (idx + 1) * wBot - idx * gapBot).toFixed(4);
      addCard(pres, s, { x, y: 4.10, w: wBot, h: 2.52, topAccent: item.color });
      addBadge(pres, s, { x: x + wBot - 0.66, y: 4.34, size: 0.46, text: item.n, fill: item.color, fontSize: 14 });
      s.addText(item.title, {
        x: x + 0.18,
        y: 4.90,
        w: wBot - 0.36,
        h: 0.42,
        fontFace: FONT,
        fontSize: 16,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(item.desc, {
        x: x + 0.18,
        y: 5.38,
        w: wBot - 0.36,
        h: 1.08,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    s.addNotes('هذه المفاتيح السبعة هي العوامل الفعلية التي يقوم عليها مقياس الدافعية للمرحلة المتوسطة. اسأل الطلاب: أي مفتاح تشعر أنه الأقوى لديك الآن؟ وأيها يحتاج لتطوير؟');
  }

  // =========================================================================
  // SLIDE 6: عقبات تسرق حماسك.. انتبه لها! (2x3 Diagnostic Cards)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'تشخيص التحديات',
      title: 'عقبات تسرق حماسك الدراسي.. انتبه لها!',
      pageNum: 6,
    });

    const obstacles = [
      { title: 'التسويف والتأجيل', desc: 'تراكم الدروس حتى ليلة الاختبار، وإهمال أداء الواجبات اليومية في وقتها.', color: C.PURPLE },
      { title: 'فخ الشاشات والألعاب', desc: 'الإفراط في الألعاب الإلكترونية ووسائل التواصل أثناء أوقات المذاكرة.', color: C.BLUE },
      { title: 'الإحباط وضعف الثقة', desc: 'الاستسلام بعد إخفاق واحد، أو الخجل من طرح الأسئلة في الفصل.', color: C.NAVY },
      { title: 'التشتت وقلة النوم', desc: 'السهر الطويل، أو المذاكرة في مكان مزدحم بالمشتتات والضوضاء.', color: C.TURQ },
      { title: 'الصحبة غير الداعمة', desc: 'التأثر بأصدقاء لا يشجعون على الاجتهاد أو الانضباط المدرسي.', color: C.GOLD },
      { title: 'الإرهاق والضغوط', desc: 'تجاهل مشكلات النظر أو السمع أو القلق الشديد وضعف المتابعة الأسرية.', color: C.GREEN },
    ];

    const wCard = 3.96;
    const hCard = 2.15;
    const gx = 0.245;
    const gy = 0.24;

    obstacles.forEach((ob, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = +(12.85 - (col + 1) * wCard - col * gx).toFixed(4);
      const y = +(1.26 + row * (hCard + gy)).toFixed(4);

      addCard(pres, s, { x, y, w: wCard, h: hCard, rightAccent: ob.color });
      addBadge(pres, s, { x: x + wCard - 0.64, y: y + 0.22, size: 0.40, text: `${idx + 1}`, fill: ob.color, fontSize: 13 });
      s.addText(ob.title, {
        x: x + 0.18,
        y: y + 0.22,
        w: wCard - 0.92,
        h: 0.40,
        fontFace: FONT,
        fontSize: 16,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(ob.desc, {
        x: x + 0.20,
        y: y + 0.78,
        w: wCard - 0.44,
        h: 1.15,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    addCard(pres, s, { x: 0.48, y: 6.02, w: 12.37, h: 0.74, fill: C.NAVY, borderColor: C.NAVY });
    s.addText('تذكّر دائماً: اكتشاف العقبة مبكراً يمنحك القوة لتغييرها بسرعة — وضعف الدرجة ليس نهاية الطريق!', {
      x: 0.70,
      y: 6.08,
      w: 11.93,
      h: 0.62,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('لفت نظر الطلاب إلى أن تدني التحصيل غالباً سببه عادة غير منظمة أو مشتت تقني وليس نقصاً في الذكاء.');
  }

  // =========================================================================
  // SLIDE 7: محطة تفاعلية (1): موقف واقعي — لو كنت مكان فهد! (Dark #1D2739)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'محطة تفاعلية (1)  •  موقف واقعي',
      title: 'لو كنت مكان فهد.. ماذا ستختار؟',
      pageNum: 7,
      dark: true,
    });

    // Case Story Card
    addCard(pres, s, { x: 0.48, y: 1.24, w: 12.37, h: 1.38, fill: '24334B', borderColor: C.TURQ, rightAccent: C.TURQ });
    s.addText(
      'الموقف: فهد طالب في الصف الثاني المتوسط؛ ذكي ومبدع، لكنه يسهر على الألعاب الإلكترونية، يؤجّل مذاكرته لآخر يوم قبل الاختبار، ثم يشعر بالقلق والإحباط عند رؤية درجته.',
      {
        x: 0.76,
        y: 1.36,
        w: 11.80,
        h: 1.14,
        fontFace: FONT,
        fontSize: 15.5,
        bold: true,
        color: C.WHITE,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      }
    );

    // Question prompt
    s.addText('ما أفضل خطوة عملية يبدأ بها فهد هذا الأسبوع ليغيّر نتيجته؟', {
      x: 0.48,
      y: 2.78,
      w: 12.37,
      h: 0.48,
      fontFace: FONT,
      fontSize: 18,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // 4 Options (2x2)
    const opts = [
      { l: 'أ', text: 'يضغط نفسه ويذاكر 6 ساعات متواصلة ليلة الاختبار فقط', col: C.BLUE, x: 6.78, y: 3.38 },
      { l: 'ب', text: 'يضع جدولاً متوازناً بين المذاكرة واللعب، وينام مبكراً', col: C.GREEN, x: 0.48, y: 3.38 },
      { l: 'ج', text: 'يترك الأنشطة المدرسية تماماً ويجلس وحيداً', col: C.GOLD, x: 6.78, y: 4.58 },
      { l: 'د', text: 'ينتظر بداية الفصل الدراسي القادم ليبدأ من جديد', col: C.PURPLE, x: 0.48, y: 4.58 },
    ];

    for (const o of opts) {
      addCard(pres, s, { x: o.x, y: o.y, w: 6.07, h: 1.02, fill: C.WHITE, borderColor: C.BORDER, rightAccent: o.col });
      addBadge(pres, s, { x: o.x + 5.36, y: o.y + 0.27, size: 0.48, text: o.l, fill: o.col, fontSize: 15 });
      s.addText(o.text, {
        x: o.x + 0.22,
        y: o.y + 0.12,
        w: 4.98,
        h: 0.78,
        fontFace: FONT,
        fontSize: 14,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    }

    // Bottom answer cue
    addCard(pres, s, { x: 0.48, y: 5.86, w: 12.37, h: 0.90, fill: '1D3B36', borderColor: C.GREEN, rightAccent: C.GREEN });
    s.addText('الإجابة الأنسب: (ب) — التوازن بين المذاكرة والترفيه، والنوم الكافي، والبدء المبكر هي أسرار العادات الدراسية الناجحة.', {
      x: 0.75,
      y: 5.94,
      w: 11.82,
      h: 0.74,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.WHITE,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('اسأل الطلاب عن اختيارهم قبل كشف الإجابة (ب). ناقش لماذا الحفظ السريع ليلة الاختبار لا يثبت المعلومة بينما التنظيم والنوم يرفعان التركيز.');
  }

  // =========================================================================
  // SLIDE 8: عادات الأبطال الدراسية (3 أعمدة عملية من مقياس المتوسط)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'مهارات عملية',
      title: 'عادات الأبطال الدراسية في المرحلة المتوسطة',
      pageNum: 8,
    });

    const cols = [
      {
        num: '1',
        title: 'التنظيم الذكي',
        sub: 'خطّط لوقتك بذكاء',
        color: C.BLUE,
        tint: C.BLUE_TINT,
        bullets: [
          'ابدأ المذاكرة بانتظام منذ بداية الفصل.',
          'أدِّ واجباتك اليومية دون تأجيل.',
          'وازن بين المذاكرة والألعاب والأنشطة.',
          'احصل على نوم كافٍ لرفع تركيزك.',
          'التزم بجدول واضح قبل الاختبارات.',
        ],
      },
      {
        num: '2',
        title: 'التدرّب الفعّال',
        sub: 'ذاكر بطريقة نشطة',
        color: C.TURQ,
        tint: C.TURQ_TINT,
        bullets: [
          'صمّم خرائط ذهنية وجداول ملخّصة.',
          'كرّر المعلومات بصوت مسموع لتثبيتها.',
          'تدرّب على أنشطة وتمارين إضافية.',
          'استثمر المنصات التعليمية الرقمية.',
          'اربط الدرس الجديد بما تعلمته سابقاً.',
        ],
      },
      {
        num: '3',
        title: 'البيئة والقلق الإيجابي',
        sub: 'هيّئ مكانك ومشاعرك',
        color: C.GREEN,
        tint: C.GREEN_TINT,
        bullets: [
          'اختر مكاناً هادئاً ومنظماً في المنزل.',
          'أبعِد الجوال والمشتتات وقت المذاكرة.',
          'اجعل قلق الاختبار البسيط دافعاً للترتيب.',
          'اسأل معلمك فوراً عند صعوبة أي فكرة.',
          'استعن بمجموعة مذاكرة إيجابية (الأقران).',
        ],
      },
    ];

    const wCol = 3.94;
    const gap = 0.275;
    cols.forEach((col, idx) => {
      const x = +(12.85 - (idx + 1) * wCol - idx * gap).toFixed(4);
      addCard(pres, s, { x, y: 1.28, w: wCol, h: 5.48, topAccent: col.color });

      // Header band inside card
      addCard(pres, s, { x: x + 0.18, y: 1.50, w: wCol - 0.36, h: 0.92, fill: col.tint, borderColor: col.tint });
      addBadge(pres, s, { x: x + wCol - 0.78, y: 1.72, size: 0.48, text: col.num, fill: col.color, fontSize: 15 });
      s.addText(col.title, {
        x: x + 0.26,
        y: 1.56,
        w: wCol - 1.15,
        h: 0.42,
        fontFace: FONT,
        fontSize: 16.5,
        bold: true,
        color: C.NAVY,
        align: 'right',
        rtlMode: true,
        margin: 0,
      });
      s.addText(col.sub, {
        x: x + 0.26,
        y: 1.98,
        w: wCol - 1.15,
        h: 0.34,
        fontFace: FONT,
        fontSize: 12,
        bold: true,
        color: col.color,
        align: 'right',
        rtlMode: true,
        margin: 0,
      });

      // Explicit bullet rows (no auto-bullets!)
      col.bullets.forEach((b, bIdx) => {
        const by = 2.66 + bIdx * 0.78;
        s.addShape(pres.ShapeType.ellipse, {
          x: x + wCol - 0.42,
          y: by + 0.18,
          w: 0.12,
          h: 0.12,
          fill: { color: col.color },
          line: { type: 'none' },
        });
        s.addText(b, {
          x: x + 0.20,
          y: by,
          w: wCol - 0.72,
          h: 0.56,
          fontFace: FONT,
          fontSize: 13.5,
          color: C.TEXT_BODY,
          align: 'right',
          valign: 'middle',
          rtlMode: true,
          margin: 0,
        });
      });
    });

    s.addNotes('كل هذه العادات مأخوذة مباشرة من بنود مقياس المرحلة المتوسطة (التنظيم، التدرب، وبيئة الدراسة).');
  }

  // =========================================================================
  // SLIDE 9: سر الحماس في 4 خطوات: نموذج آركس (ARCS) ببساطة
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'استراتيجية التحفيز الذاتي',
      title: 'سر الحماس في 4 خطوات: نموذج آركس (ARCS)',
      pageNum: 9,
    });

    const pillars = [
      {
        letter: 'A',
        ar: 'أشعل انتباهك',
        en: 'Attention',
        color: C.BLUE,
        points: ['ابدأ بسؤال مثير للفضول.', 'نوّع مصادر التعلّم (فيديو، خرائط، تجارب).', 'اطرد الملل بالمشاركة الصفية.'],
      },
      {
        letter: 'R',
        ar: 'اربطها بحياتك',
        en: 'Relevance',
        color: C.TURQ,
        points: ['اسأل: كيف يفيدني الدرس واقعياً؟', 'اربط المادة بهواياتك وطموحك.', 'استحضر أهدافك الشخصية دائماً.'],
      },
      {
        letter: 'C',
        ar: 'ابنِ ثقتك',
        en: 'Confidence',
        color: C.GREEN,
        points: ['قسّم المهمة الكبيرة لخطوات صغيرة.', 'احتفل بكل تقدم تحرزه يومياً.', 'تحكّم في خطتك ولا تتركها للصدفة.'],
      },
      {
        letter: 'S',
        ar: 'استمتع بالإنجاز',
        en: 'Satisfaction',
        color: C.NAVY,
        points: ['كافئ نفسك بعد إنهاء جدولك.', 'شارك نجاحك مع أسرتك ومعلمك.', 'استشعر فخر الإنجاز والعدل.'],
      },
    ];

    const pw = 2.91;
    const pgap = 0.24;
    pillars.forEach((p, idx) => {
      const x = +(12.85 - (idx + 1) * pw - idx * pgap).toFixed(4);
      addCard(pres, s, { x, y: 1.32, w: pw, h: 4.55, topAccent: p.color });

      // Big Letter Circle
      addBadge(pres, s, { x: x + (pw - 0.86) / 2, y: 1.60, size: 0.86, text: p.letter, fill: p.color, fontSize: 26 });

      s.addText(p.ar, {
        x: x + 0.16,
        y: 2.60,
        w: pw - 0.32,
        h: 0.44,
        fontFace: FONT,
        fontSize: 17,
        bold: true,
        color: C.NAVY,
        align: 'center',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
      s.addText(p.en, {
        x: x + 0.16,
        y: 3.00,
        w: pw - 0.32,
        h: 0.28,
        fontFace: FONT,
        fontSize: 11,
        bold: true,
        color: p.color,
        align: 'center',
        margin: 0,
      });

      p.points.forEach((pt, pi) => {
        const py = 3.45 + pi * 0.74;
        s.addShape(pres.ShapeType.ellipse, {
          x: x + pw - 0.36,
          y: py + 0.16,
          w: 0.10,
          h: 0.10,
          fill: { color: p.color },
          line: { type: 'none' },
        });
        s.addText(pt, {
          x: x + 0.16,
          y: py,
          w: pw - 0.62,
          h: 0.60,
          fontFace: FONT,
          fontSize: 12.5,
          color: C.TEXT_BODY,
          align: 'right',
          valign: 'top',
          rtlMode: true,
          margin: 0,
        });
      });
    });

    // Golden Rule Bottom Banner
    addCard(pres, s, { x: 0.48, y: 6.08, w: 12.37, h: 0.70, fill: C.GOLD_TINT, borderColor: C.GOLD, rightAccent: C.GOLD });
    s.addText('قاعدة ذهبية (Keller, 2010): عندما تجتمع (الانتباه + الصلة + الثقة + الرضا) يتحوّل التعلّم إلى متعة وإنجاز!', {
      x: 0.72,
      y: 6.14,
      w: 11.88,
      h: 0.58,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.NAVY,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('نموذج آركس (ARCS) من أشهر نماذج استثارة الدافعية في الدليل الإجرائي. تبسيطه بهذه الخطوات الأربع يجعل الطالب يطبقه بنفسه يومياً.');
  }

  // =========================================================================
  // SLIDE 10: مقياس الدافعية للمرحلة المتوسطة (57 فقرة)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'أداة القياس المقننة',
      title: 'مقياس الدافعية للمرحلة المتوسطة: كيف تكتشف مستواك؟',
      pageNum: 10,
    });

    // Overview Card
    addCard(pres, s, { x: 0.48, y: 1.26, w: 12.37, h: 1.30, fill: C.WHITE, borderColor: C.BLUE, rightAccent: C.BLUE });
    s.addText('مقياس عوامل واستراتيجيات الدافعية للتعلّم (للمرحلة المتوسطة)', {
      x: 0.76,
      y: 1.36,
      w: 11.80,
      h: 0.40,
      fontFace: FONT,
      fontSize: 17,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });
    s.addText(
      'أداة تقرير ذاتي سرّية ومقننة تتكوّن من 57 فقرة (تدرج خماسي من 1 إلى 5، والدرجة الكلية من 57 إلى 285)، تقيس 6 أبعاد رئيسية، وقد طُبّقت على عينة وطنية بلغت 8,102 طالب وطالبة.',
      {
        x: 0.76,
        y: 1.80,
        w: 11.80,
        h: 0.64,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'right',
        rtlMode: true,
        margin: 0,
      }
    );

    // 4 Stat Badges Row
    const stats = [
      { v: '57 فقرة', l: 'للمرحلة المتوسطة', col: C.BLUE },
      { v: '1 – 5', l: 'تدريج ليكرت الخماسي', col: C.TURQ },
      { v: '57 – 285', l: 'نطاق الدرجات الكلي', col: C.GREEN },
      { v: '8,102', l: 'طالب وطالبة بعينة التقنين', col: C.NAVY },
    ];
    const sw = 2.91;
    stats.forEach((st, idx) => {
      const x = +(12.85 - (idx + 1) * sw - idx * 0.24).toFixed(4);
      addCard(pres, s, { x, y: 2.76, w: sw, h: 1.05, fill: C.WHITE, borderColor: C.BORDER, topAccent: st.col });
      s.addText(st.v, {
        x: x + 0.12,
        y: 2.92,
        w: sw - 0.24,
        h: 0.42,
        fontFace: FONT,
        fontSize: 19,
        bold: true,
        color: st.col,
        align: 'center',
        margin: 0,
      });
      s.addText(st.l, {
        x: x + 0.12,
        y: 3.38,
        w: sw - 0.24,
        h: 0.34,
        fontFace: FONT,
        fontSize: 11.5,
        color: C.TEXT_MUTED,
        align: 'center',
        rtlMode: true,
        margin: 0,
      });
    });

    // Section title for 5 Tiers
    s.addText('مستويات الدافعية الخمسة وفق درجتك على المقياس:', {
      x: 0.48,
      y: 3.98,
      w: 12.37,
      h: 0.36,
      fontFace: FONT,
      fontSize: 15,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });

    // 5 Tier Cards (RTL right-to-left: highest on right or progression from 1 to 5)
    const tiers = [
      { range: '241 – 285', level: 'مرتفع جداً', note: 'تميّز وقيادة — حافظ على شغفك!', col: C.GREEN },
      { range: '195 – 240', level: 'مرتفع', note: 'أداء رائع — واصل التقدم!', col: C.TURQ },
      { range: '149 – 194', level: 'متوسط', note: 'بداية جيدة — طوّر عاداتك للقمة.', col: C.BLUE },
      { range: '103 – 148', level: 'ضعيف', note: 'فرصة للاستفادة من الموجه الطلابي.', col: C.GOLD },
      { range: '57 – 102', level: 'ضعيف جداً', note: 'نبدأ معاً خطة دعم وتشجيع قريبة!', col: C.PURPLE },
    ];
    const tw = 2.33;
    const tgap = 0.18;
    tiers.forEach((tr, idx) => {
      const x = +(12.85 - (idx + 1) * tw - idx * tgap).toFixed(4);
      addCard(pres, s, { x, y: 4.44, w: tw, h: 2.30, fill: C.WHITE, borderColor: tr.col, topAccent: tr.col });

      // Score pill
      addCard(pres, s, { x: x + 0.24, y: 4.68, w: tw - 0.48, h: 0.42, fill: tr.col, borderColor: tr.col });
      s.addText(tr.range, {
        x: x + 0.24,
        y: 4.68,
        w: tw - 0.48,
        h: 0.42,
        fontFace: FONT,
        fontSize: 13.5,
        bold: true,
        color: tr.col === C.GOLD ? C.NAVY : C.WHITE,
        align: 'center',
        valign: 'middle',
        margin: 0,
      });

      s.addText(tr.level, {
        x: x + 0.14,
        y: 5.22,
        w: tw - 0.28,
        h: 0.44,
        fontFace: FONT,
        fontSize: 16,
        bold: true,
        color: C.NAVY,
        align: 'center',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });

      s.addText(tr.note, {
        x: x + 0.14,
        y: 5.72,
        w: tw - 0.28,
        h: 0.86,
        fontFace: FONT,
        fontSize: 12,
        color: C.TEXT_BODY,
        align: 'center',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    s.addNotes('اشرح للطلاب أن المقياس ليس اختباراً للنجاح أو الرسوب، بل أداة سرّية تساعدنا نعرف نقاط قوتهم ونساندهم في الجوانب التي تحتاج دعماً.');
  }

  // =========================================================================
  // SLIDE 11: محطة تفاعلية (2): اختبر نفسك الآن! (Self-check + Quiz)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'محطة تفاعلية (2)  •  تقييم ذاتي وسؤال سريع',
      title: 'اختبر نفسك الآن! كم عبارة تنطبق عليك؟',
      pageNum: 11,
    });

    // Right Card: 4 Real Middle School Scale Items
    addCard(pres, s, { x: 6.78, y: 1.28, w: 6.07, h: 4.44, topAccent: C.TURQ });
    s.addText('قيّم نفسك من فقرات مقياس المرحلة المتوسطة:', {
      x: 7.05,
      y: 1.46,
      w: 5.52,
      h: 0.42,
      fontFace: FONT,
      fontSize: 16,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });

    const selfItems = [
      'أحرص على تنظيم الوقت بين المذاكرة والألعاب والأنشطة.',
      'أستمتع بتحليل الأفكار وربط المعلومات ببعضها.',
      'أطلب المساعدة من معلمي أو أسرتي عند مواجهة صعوبة.',
      'أستخدم الخرائط الذهنية والمنصات التعليمية للمراجعة.',
    ];
    selfItems.forEach((txt, i) => {
      const iy = 2.02 + i * 0.88;
      addCard(pres, s, { x: 7.05, y: iy, w: 5.52, h: 0.74, fill: C.BG_LIGHT, borderColor: C.BORDER });
      addBadge(pres, s, { x: 12.02, y: iy + 0.16, size: 0.42, text: `${i + 1}`, fill: C.TURQ, fontSize: 13 });
      s.addText(txt, {
        x: 7.18,
        y: iy + 0.08,
        w: 4.72,
        h: 0.58,
        fontFace: FONT,
        fontSize: 13.5,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    });

    // Left Card: Quick Multiple Choice Question
    addCard(pres, s, { x: 0.48, y: 1.28, w: 6.07, h: 4.44, topAccent: C.BLUE });
    s.addText('سؤال ذكي للتحدّي:', {
      x: 0.75,
      y: 1.46,
      w: 5.52,
      h: 0.36,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.BLUE,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });
    s.addText('هل الشعور بقلق بسيط قبل الاختبار يُعدّ دائماً أمراً سلبياً؟', {
      x: 0.75,
      y: 1.84,
      w: 5.52,
      h: 0.64,
      fontFace: FONT,
      fontSize: 16,
      bold: true,
      color: C.NAVY,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    const quizOpts = [
      { l: 'أ', t: 'نعم، يمنعني تماماً من المذاكرة والاستعداد', c: C.PURPLE },
      { l: 'ب', t: 'لا، القلق المعتدل يدفعني لزيادة جهدي وتنظيم وقتي', c: C.GREEN },
      { l: 'ج', t: 'القلق لا علاقة له بالدراسة إطلاقاً', c: C.BLUE },
      { l: 'د', t: 'الأفضل عدم الاستعداد للاختبار لتجنّب القلق', c: C.GOLD },
    ];
    quizOpts.forEach((q, qi) => {
      const qy = 2.60 + qi * 0.76;
      addCard(pres, s, { x: 0.75, y: qy, w: 5.52, h: 0.64, fill: C.BG_LIGHT, borderColor: C.BORDER, rightAccent: q.c });
      addBadge(pres, s, { x: 5.72, y: qy + 0.12, size: 0.40, text: q.l, fill: q.c, fontSize: 13 });
      s.addText(q.t, {
        x: 0.88,
        y: qy + 0.06,
        w: 4.72,
        h: 0.52,
        fontFace: FONT,
        fontSize: 13,
        bold: true,
        color: C.NAVY,
        align: 'right',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    });

    // Bottom answer cue
    addCard(pres, s, { x: 0.48, y: 5.92, w: 12.37, h: 0.84, fill: C.GREEN_TINT, borderColor: C.GREEN, rightAccent: C.GREEN });
    s.addText('إجابة السؤال السريع: (ب) — كما يوضح المقياس، القلق المعتدل محفّز إيجابي يدفعك للاستعداد المنظّم وتنظيم وقتك!', {
      x: 0.72,
      y: 5.98,
      w: 11.88,
      h: 0.72,
      fontFace: FONT,
      fontSize: 14.5,
      bold: true,
      color: C.NAVY,
      align: 'right',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('امنح الطلاب دقيقة لتقييم أنفسهم من 1 إلى 4 في العبارات اليمنى، ثم اطلب إجابتهم على سؤال القلق (الإجابة ب).');
  }

  // =========================================================================
  // SLIDE 12: لست وحدك! فريقك الداعم نحو التفوق (4 Cards + 3 Pathways)
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'شراكة وتكامل',
      title: 'لست وحدك! فريقك الداعم نحو التفوّق',
      pageNum: 12,
    });

    const team = [
      {
        role: 'أنت (القائد)',
        desc: 'تحدّد أهدافك، تنظّم وقتك، وتبادر بالسؤال والتجربة واستثمار المنصات.',
        color: C.GREEN,
        n: '1',
      },
      {
        role: 'معلمك',
        desc: 'يبسّط لك المادة، يشجّعك، ويمنحك تغذية راجعة إيجابية ترفع مستواك.',
        color: C.BLUE,
        n: '2',
      },
      {
        role: 'الموجه الطلابي',
        desc: 'يساعدك في اكتشاف نقاط قوتك وتجاوز أي تحدٍّ عبر جلسات وبرامج ممتعة.',
        color: C.TURQ,
        n: '3',
      },
      {
        role: 'أسرتك',
        desc: 'سندك الأول بالتشجيع وتوفير بيئة المذاكرة والتواصل الإيجابي مع المدرسة.',
        color: C.NAVY,
        n: '4',
      },
    ];

    const tw = 2.91;
    team.forEach((tm, idx) => {
      const x = +(12.85 - (idx + 1) * tw - idx * 0.24).toFixed(4);
      addCard(pres, s, { x, y: 1.32, w: tw, h: 3.16, topAccent: tm.color });
      addBadge(pres, s, { x: x + (tw - 0.64) / 2, y: 1.62, size: 0.64, text: tm.n, fill: tm.color, fontSize: 18 });
      s.addText(tm.role, {
        x: x + 0.16,
        y: 2.40,
        w: tw - 0.32,
        h: 0.44,
        fontFace: FONT,
        fontSize: 17,
        bold: true,
        color: C.NAVY,
        align: 'center',
        rtlMode: true,
        margin: 0,
      });
      s.addText(tm.desc, {
        x: x + 0.18,
        y: 2.96,
        w: tw - 0.36,
        h: 1.34,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'center',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    // Bottom 3 Guidance Pathways
    s.addText('تقدّم لك المدرسة 3 مسارات توجيهية متكاملة:', {
      x: 0.48,
      y: 4.72,
      w: 12.37,
      h: 0.36,
      fontFace: FONT,
      fontSize: 15,
      bold: true,
      color: C.NAVY,
      align: 'right',
      rtlMode: true,
      margin: 0,
    });

    const paths = [
      { title: 'برامج تطويرية', desc: 'لتنمية مهاراتك واستثارة قدراتك نحو التميز.', col: C.BLUE },
      { title: 'برامج وقائية', desc: 'لتبصيرك وحمايتك من العقبات قبل وقوعها.', col: C.TURQ },
      { title: 'برامج علاجية', desc: 'لمساندتك بخطط فردية ومشوّقة عند أي تعثّر.', col: C.GREEN },
    ];
    const pw = 3.94;
    paths.forEach((pt, idx) => {
      const x = +(12.85 - (idx + 1) * pw - idx * 0.275).toFixed(4);
      addCard(pres, s, { x, y: 5.18, w: pw, h: 1.54, fill: C.WHITE, borderColor: pt.col, rightAccent: pt.col });
      s.addText(pt.title, {
        x: x + 0.20,
        y: 5.32,
        w: pw - 0.48,
        h: 0.40,
        fontFace: FONT,
        fontSize: 16,
        bold: true,
        color: pt.col,
        align: 'right',
        rtlMode: true,
        margin: 0,
      });
      s.addText(pt.desc, {
        x: x + 0.20,
        y: 5.78,
        w: pw - 0.48,
        h: 0.76,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'right',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
    });

    s.addNotes('ذكّر الطلاب أن طلب المساعدة من المعلم أو الموجه الطلابي علامة ذكاء وقوة، وأن المدرسة والأسرة يعملان معاً لنجاحهم.');
  }

  // =========================================================================
  // SLIDE 13: محطة تفاعلية (3): تحدّي الـ 7 أيام لأبطال المتوسط!
  // =========================================================================
  {
    const s = pres.addSlide();
    addChrome(pres, s, {
      sectionTag: 'محطة تفاعلية (3)  •  تحدّي التطبيق',
      title: 'تحدّي الـ 7 أيام لأبطال المرحلة المتوسطة!',
      pageNum: 13,
    });

    // Top Gradient Banner
    s.addImage({ path: ASSETS.darkCardGrad, x: 0.48, y: 1.26, w: 12.37, h: 1.15 });
    s.addText('تحدّي الأسبوع: اختر عادة واحدة فقط تلتزم بها بدءاً من اليوم!', {
      x: 0.85,
      y: 1.36,
      w: 11.63,
      h: 0.94,
      fontFace: FONT,
      fontSize: 22,
      bold: true,
      color: C.WHITE,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    // 3 Challenge Cards
    const challenges = [
      {
        num: '1',
        title: 'تحدّي التنظيم',
        desc: 'أؤدّي واجباتي اليومية أولاً قبل الألعاب والجوال لمدة 7 أيام متتالية.',
        tip: 'التأثير: راحة بال ونوم مبكر',
        col: C.BLUE,
        tint: C.BLUE_TINT,
      },
      {
        num: '2',
        title: 'تحدّي المذاكرة الذكية',
        desc: 'ألخّص درساً واحداً هذا الأسبوع باستخدام خريطة ذهنية ملونة أو جدول.',
        tip: 'التأثير: فهم أعمق وتذكّر أسرع',
        col: C.TURQ,
        tint: C.TURQ_TINT,
      },
      {
        num: '3',
        title: 'تحدّي الشجاعة',
        desc: 'أطرح سؤالاً واحداً في الحصة أو أستعين بمعلمي فيما لم أفهمه فوراً.',
        tip: 'التأثير: ثقة بالنفس وتفاعل إيجابي',
        col: C.GREEN,
        tint: C.GREEN_TINT,
      },
    ];

    const cw = 3.94;
    challenges.forEach((ch, idx) => {
      const x = +(12.85 - (idx + 1) * cw - idx * 0.275).toFixed(4);
      addCard(pres, s, { x, y: 2.66, w: cw, h: 2.86, topAccent: ch.col });
      addBadge(pres, s, { x: x + (cw - 0.56) / 2, y: 2.92, size: 0.56, text: ch.num, fill: ch.col, fontSize: 16 });
      s.addText(ch.title, {
        x: x + 0.18,
        y: 3.60,
        w: cw - 0.36,
        h: 0.42,
        fontFace: FONT,
        fontSize: 17,
        bold: true,
        color: C.NAVY,
        align: 'center',
        rtlMode: true,
        margin: 0,
      });
      s.addText(ch.desc, {
        x: x + 0.22,
        y: 4.10,
        w: cw - 0.44,
        h: 0.84,
        fontFace: FONT,
        fontSize: 13.5,
        color: C.TEXT_BODY,
        align: 'center',
        valign: 'top',
        rtlMode: true,
        margin: 0,
      });
      addCard(pres, s, { x: x + 0.24, y: 4.98, w: cw - 0.48, h: 0.38, fill: ch.tint, borderColor: ch.tint });
      s.addText(ch.tip, {
        x: x + 0.24,
        y: 4.98,
        w: cw - 0.48,
        h: 0.38,
        fontFace: FONT,
        fontSize: 11.5,
        bold: true,
        color: C.NAVY,
        align: 'center',
        valign: 'middle',
        rtlMode: true,
        margin: 0,
      });
    });

    // Closing Question Strip
    addCard(pres, s, { x: 0.48, y: 5.76, w: 12.37, h: 0.98, fill: C.NAVY, borderColor: C.NAVY });
    s.addText('سؤال ختامي للمشاركة: ما الحلم أو التخصص الذي تتمنى الوصول إليه مستقبلاً؟ وكيف يقرّبك اجتهادك اليوم منه؟', {
      x: 0.72,
      y: 5.84,
      w: 11.90,
      h: 0.82,
      fontFace: FONT,
      fontSize: 15,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('اطلب من كل طالب اختيار تحدٍّ واحد يبدأ به اليوم، ثم استمع لـ 3 طلاب يشاركون أحلامهم المستقبلية في دقيقة واحدة.');
  }

  // =========================================================================
  // SLIDE 14: الخاتمة (Dark MoE Signature Slide #1D2739)
  // =========================================================================
  {
    const s = pres.addSlide();
    s.addImage({ path: ASSETS.coverBg, x: 0, y: 0, w: W, h: H });
    s.addImage({ path: ASSETS.gradBar, x: 0, y: H - 0.12, w: W, h: 0.12 });

    const logoW = 2.15;
    const logoH = +(logoW / LOGO_ASPECT).toFixed(4);
    s.addImage({
      path: ASSETS.logoWhite,
      x: +((W - logoW) / 2).toFixed(4),
      y: 1.35,
      w: logoW,
      h: logoH,
    });

    s.addText('تفوّقك يبدأ بخطوة.. وثقتك بنفسك تصنع مستقبلك!', {
      x: 1.0,
      y: 3.60,
      w: 11.333,
      h: 0.85,
      fontFace: FONT,
      fontSize: 30,
      bold: true,
      color: C.WHITE,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addImage({ path: ASSETS.gradBar, x: 4.86, y: 4.65, w: 3.6, h: 0.06 });

    s.addText('شكراً لحسن استماعكم وتفاعلكم يا أبطال المرحلة المتوسطة', {
      x: 1.5,
      y: 4.95,
      w: 10.333,
      h: 0.55,
      fontFace: FONT,
      fontSize: 19,
      bold: true,
      color: C.TURQ_LIGHT,
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addText('WWW.MOE.GOV.SA   |   وزارة التعليم — الإدارة العامة للتوجيه الطلابي', {
      x: 1.0,
      y: 6.45,
      w: 11.333,
      h: 0.40,
      fontFace: FONT,
      fontSize: 12,
      color: 'CBD5E1',
      align: 'center',
      valign: 'middle',
      rtlMode: true,
      margin: 0,
    });

    s.addNotes('ختام مشجع للطلاب: تذكير ببدء التحدي من اليوم والتواصل مع الموجه الطلابي متى احتاجوا لدعم.');
  }

  const rawBuf = await pres.write({ outputType: 'nodebuffer' });
  const finalBuf = await postProcessRtlOoxml(rawBuf);
  fs.writeFileSync(outPath, finalBuf);
  console.log(`Built PPTX successfully: ${outPath} (${finalBuf.length} bytes)`);
}

await buildPresentation();
