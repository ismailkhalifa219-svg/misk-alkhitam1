const svgIcons = {
  hands: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="28" fill="#1a1b26" stroke="#e0af68" stroke-width="2"/><path d="M22 42V24a3 3 0 0 1 6 0v10m0-12a3 3 0 0 1 6 0v12m0-10a3 3 0 0 1 6 0v18c0 6-4 10-10 10h-4c-5 0-8-4-8-9v-7a3 3 0 0 1 4 0" fill="none" stroke="#7aa2f7" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  face: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="22" fill="none" stroke="#e0af68" stroke-width="2.5"/><path d="M24 27h2m12 0h2M25 38c3 4 11 4 14 0" stroke="#7aa2f7" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M16 20c3-4 6 0 6 0m20 0c3-4 6 0 6 0" stroke="#9ece6a" stroke-width="2"/></svg>`,
  arm: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M14 44l16-16 20 8" fill="none" stroke="#e0af68" stroke-width="4" stroke-linecap="round"/><path d="M24 22c2 3 6 3 8 0m4 4c2 3 6 3 8 0" stroke="#7aa2f7" stroke-width="2" fill="none"/></svg>`,
  head: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="34" r="18" fill="none" stroke="#e0af68" stroke-width="2.5"/><path d="M16 22c8-8 24-8 32 0" fill="none" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round"/></svg>`,
  foot: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M26 14v24c0 4-8 6-8 10s6 4 16 4h10c4 0 6-3 4-6l-8-8V14" fill="none" stroke="#e0af68" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  qiyam: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="12" r="5" fill="#e0af68"/><path d="M32 19v22m0-16l-8 8 8 2m0-10l8 8-8 2m0 14l-5 15m5-15l5 15" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
  ruku: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="46" cy="24" r="5" fill="#e0af68"/><path d="M22 24h18m-18 0v28m14-28l-2 16" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
  sujud: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="48" cy="46" r="4.5" fill="#e0af68"/><path d="M16 48l10-14 16 12h6m-22-12l-6 14" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/><line x1="10" y1="52" x2="54" y2="52" stroke="#9ece6a" stroke-width="2"/></svg>`,
  julus: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="30" cy="16" r="5" fill="#e0af68"/><path d="M30 23v18h14m-14 0l-8 9h20" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
  pushup: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="48" cy="26" r="4.5" fill="#9ece6a"/><path d="M12 44l30-14m0 0v16" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round"/><line x1="8" y1="48" x2="56" y2="48" stroke="#e0af68" stroke-width="2"/></svg>`,
  squat: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="16" r="5" fill="#9ece6a"/><path d="M32 23v12l-10 6 4 12m6-18l10 6-4 12m-6-26h12" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
  plank: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="50" cy="34" r="4.5" fill="#9ece6a"/><path d="M12 42l32-6m0 0v8h6" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/><line x1="8" y1="46" x2="56" y2="46" stroke="#e0af68" stroke-width="2"/></svg>`
};

function renderGuides() {
  const wuduEl = document.getElementById('wudu-visual-list');
  if (wuduEl) {
    const wuduSteps = [
      { icon: svgIcons.hands, title: "1. النية والتسمية وغسل الكفين", desc: "تنوي بقلبك الوضوء، وتقول (بسم الله)، ثم تغسل كفيك ثلاث مرات مع تخليل الأصابع." },
      { icon: svgIcons.face, title: "2. المضمضة والاستنشاق وغسل الوجه", desc: "تتمضمض وتستنشق ثلاث مرات، ثم تغسل وجهك كاملاً ثلاث مرات من منبت الشعر إلى الذقن." },
      { icon: svgIcons.arm, title: "3. غسل اليدين إلى المرفقين", desc: "تغسل يدك اليمنى من أطراف الأصابع إلى المرفق ثلاث مرات، ثم اليسرى ثلاث مرات." },
      { icon: svgIcons.head, title: "4. مسح الرأس والأذنين", desc: "تمسح رأسك بيديك مبللتين مرة واحدة من الأمام للخلف ثم تعود، وتمسح أذنيك." },
      { icon: svgIcons.foot, title: "5. غسل الرجلين إلى الكعبين", desc: "تغسل رجلك اليمنى إلى الكعبين ثلاث مرات مع تخليل الأصابع، ثم اليسرى ثلاث مرات." }
    ];
    wuduEl.innerHTML = wuduSteps.map(s => `<div class="visual-card"><div class="visual-svg">${s.icon}</div><div class="visual-info"><h4>${s.title}</h4><p>${s.desc}</p></div></div>`).join('');
  }

const wuduSteps = [ // 29
  { t: "1. النية والتسمية", d: "استحضار النية بالقلب ثم قول: بسم الله.", icon: "hands" }, // 30
  { t: "2. غسل الكفين", d: "غسل الكفين إلى الرسغين ثلاث مرات مع تخليل الأصابع.", icon: "hands" }, // 31
  { t: "3. المضمضة والاستنشاق", d: "المضمضة والاستنشاق باليمنى والاستنثار باليسرى ثلاث مرات.", icon: "face" }, // 32
  { t: "4. غسل الوجه", d: "من منبت شعر الرأس إلى أسفل الذقن ومن الأذن إلى الأذن ثلاث مرات.", icon: "face" }, // 33
  { t: "5. غسل اليدين إلى المرفقين", d: "غسل اليد اليمنى ثم اليسرى من أطراف الأصابع إلى المرفقين ثلاث مرات.", icon: "arm" }, // 34
  { t: "6. مسح الرأس والأذنين", d: "مسح الرأس بالماء من الأمام للخلف والعودة، ثم مسح الأذنين مرة واحدة.", icon: "head" }, // 35
  { t: "7. غسل الرجلين إلى الكعبين", d: "غسل اليمنى ثم اليسرى إلى الكعبين ثلاث مرات مع تخليل الأصابع.", icon: "foot" } // 36
]; // 37
function renderWudu() { const c = document.getElementById("wudu-visual-list"); if (!c) return; const icons = typeof svgIcons !== "undefined" ? svgIcons : {}; c.innerHTML = wuduSteps.map(s => `<div class="visual-card"><div class="visual-svg">${icons[s.icon] || ""}</div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>دعاء بعد الوضوء:</strong> أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.</div>`; } // 38
const salahSteps = [ // 39
  { t: "1. القيام وتكبيرة الإحرام", d: "استقبال القبلة والنية ثم رفع اليدين وقول: الله أكبر.", icon: "qiyam" }, // 40
  { t: "2. القراءة", d: "دعاء الاستفتاح ثم سورة الفاتحة وما تيسر من القرآن.", icon: "qiyam" }, // 41
  { t: "3. الركوع", d: "التكبير والانحناء مع وضع اليدين على الركبتين وقول: سبحان ربي العظيم (ثلاثاً).", icon: "ruku" }, // 42
  { t: "4. الرفع من الركوع", d: "الاعتدال قائماً وقول: سمع الله لمن حمده، ربنا ولك الحمد.", icon: "qiyam" }, // 43
  { t: "5. السجود الأول والجلوس", d: "السجود على الأعضاء السبعة وقول: سبحان ربي الأعلى (ثلاثاً)، ثم الجلوس وقول: رب اغفر لي.", icon: "sujud" }, // 44
  { t: "6. السجود الثاني والتشهد والتسليم", d: "السجود مرة ثانية، ثم قراءة التشهد والصلاة الإبراهيمية والتسليم يميناً ويساراً.", icon: "julus" } // 45
]; // 46
function renderSalah() { const c = document.getElementById("salah-visual-list"); if (!c) return; const icons = typeof svgIcons !== "undefined" ? svgIcons : {}; c.innerHTML = salahSteps.map(s => `<div class="visual-card"><div class="visual-svg">${icons[s.icon] || ""}</div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>التشهد الكامل والصلاة الإبراهيمية:</strong><br>التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.</div>`; } // 47
const fitnessItems = [ // 48
  { t: "تمارين الضغط (Push-ups)", d: "3 مجموعات × 10 إلى 15 تكرار لتقوية الصدر والذراعين.", icon: "pushup" }, // 49
  { t: "تمرين القرفصاء (Squats)", d: "3 مجموعات × 15 تكرار مع استقامة الظهر لتقوية الأرجل.", icon: "squat" }, // 50
  { t: "تمرين البلانك (Plank)", d: "3 جولات × 30 إلى 45 ثانية لثبات عضلات البطن والظهر.", icon: "plank" }, // 51
  { t: "المشي السريع والإطالة", d: "20 إلى 30 دقيقة يومياً مع إطالة هادئة بعد التمرين.", icon: "squat" } // 52
]; // 53
function renderFitness() { const c = document.getElementById("fitness-visual-list"); if (!c) return; const icons = typeof svgIcons !== "undefined" ? svgIcons : {}; c.innerHTML = fitnessItems.map(x => `<div class="visual-card"><div class="visual-svg">${icons[x.icon] || ""}</div><div class="visual-info"><h4>${x.t}</h4><p>${x.d}</p></div></div>`).join(""); } // 54
window.svgIcons = svgIcons; // 1

