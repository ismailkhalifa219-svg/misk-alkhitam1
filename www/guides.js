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

  const salahEl = document.getElementById('salah-visual-list');
  if (salahEl) {
    const salahSteps = [
      { icon: svgIcons.qiyam, title: "1. القيام وتكبيرة الإحرام والقراءة", desc: "تستقبل القبلة وتكبر (الله أكبر) رافعاً يديك، ثم تضع اليمنى على اليسرى على صدرك وتقرأ دعاء الاستفتاح، ثم سورة الفاتحة، ثم ما تيسر من القرآن." },
      { icon: svgIcons.ruku, title: "2. الركوع والرفع منه", desc: "تكبر وتركع مستوي الظهر واضعاً يديك على ركبتيك وتقول (سبحان ربي العظيم) ثلاثاً، ثم ترفع قائلاً (سمع الله لمن حمده، ربنا ولك الحمد)." },
      { icon: svgIcons.sujud, title: "3. السجود والجلوس بين السجدتين", desc: "تكبر وتسجد على الأعضاء السبعة وتقول (سبحان ربي الأعلى) ثلاثاً، ثم ترفع جالساً وتقول (رب اغفر لي) مرتين، ثم تسجد السجدة الثانية." },
      { icon: svgIcons.julus, title: "4. التشهد الكامل والتسليم", desc: "في الجلوس الأوسط تقرأ التحيات، وفي الجلوس الأخير تقرأ التشهد كاملاً والصلاة الإبراهيمية ثم تسلم عن يمينك ويسارك: (السلام عليكم ورحمة الله)." }
    ];
    salahEl.innerHTML = salahSteps.map(s => `<div class="visual-card"><div class="visual-svg">${s.icon}</div><div class="visual-info"><h4>${s.title}</h4><p>${s.desc}</p></div></div>`).join('') +
    `<div class="tashahhud-box"><strong style="color:var(--gold)">📜 نص التشهد الكامل والصلاة الإبراهيمية:</strong><br>
    «التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.<br>
    اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.<br>
    اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ».</div>`;
  }

  const fitEl = document.getElementById('fitness-visual-list');
  if (fitEl) {
    const exercises = [
      { id: "ex-1", icon: svgIcons.qiyam, title: "1. إحماء وقفز في المكان (دقيقتان)", desc: "قف مستقيماً واقفز مع فتح القدمين ورفع اليدين للأعلى لتنشيط الدورة الدموية." },
      { id: "ex-2", icon: svgIcons.pushup, title: "2. تمرين الضغط Push-ups (3 × 12)", desc: "استند على كفيك وأطراف قدميك مع استقامة الظهر، وانزل بصدرك نحو الأرض ثم ادفع للأعلى." },
      { id: "ex-3", icon: svgIcons.squat, title: "3. تمرين القرفصاء Squats (3 × 15)", desc: "باعد بين قدميك بعرض الكتفين وانزل بوركيك للخلف كأنك تجلس على كرسي مع إبقاء الظهر مستقيماً." },
      { id: "ex-4", icon: svgIcons.plank, title: "4. تمرين البلانك Plank (3 × 45 ثانية)", desc: "ارتكز على ساعديك وأطراف قدميك وحافظ على جسمك مستقيماً كاللوح لشد عضلات البطن والظهر." },
      { id: "ex-5", icon: svgIcons.sujud, title: "5. تمرين الإطالة وتهدئة العضلات (3 دقائق)", desc: "اجلس على ركبتيك ومد ذراعيك للأمام على الأرض مع أخذ نفس عميق لإرخاء العضلات." }
    ];
    fitEl.innerHTML = exercises.map(e => `<div class="visual-card"><div class="visual-svg">${e.icon}</div><div class="visual-info"><h4>${e.title}</h4><p>${e.desc}</p><div class="check-item" style="border:none;padding:4px 0 0"><span>إتمام التمرين اليوم</span><input type="checkbox" id="${e.id}" onchange="saveChecks('ex',5)"></div></div></div>`).join('');
  }
}
renderGuides();
