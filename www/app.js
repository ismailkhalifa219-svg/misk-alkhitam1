const CapPrefs = window.Capacitor?.Plugins?.Preferences;
const CapNotif = window.Capacitor?.Plugins?.LocalNotifications;

async function setData(key, val) {
  const strVal = String(val);
  localStorage.setItem(key, strVal);
  if (CapPrefs) {
    try { await CapPrefs.set({ key, value: strVal }); } catch (e) {}
  }
}

async function getData(key) {
  if (CapPrefs) {
    try {
      const res = await CapPrefs.get({ key });
      if (res && res.value !== null) {
        localStorage.setItem(key, res.value);
        return res.value;
      }
    } catch (e) {}
  }
  return localStorage.getItem(key);
}

const surahNames = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let mushafPages = {};
let currentPage = parseInt(localStorage.getItem("wirdPage"), 10) || 1;

function renderSurahs() {
  const g = document.getElementById("surah-grid");
  if (!g) return;
  g.innerHTML = "";
  surahNames.forEach((n, i) => {
    const c = document.createElement("div");
    c.className = "surah-card";
    c.innerHTML = `<span class="surah-num">${i + 1}</span><strong>سورة ${n}</strong>`;
    c.onclick = () => openSurah(n);
    g.appendChild(c);
  });
}

fetch("quran_pages.json").then(r => r.json()).then(d => {
  mushafPages = d;
  updateWird();
}).catch(() => {});

function openSurah(n) {
  const k = Object.keys(mushafPages);
  if (!k.length) return;
  const f = k.find(p => mushafPages[p].some(v => v.surah.includes(n)));
  openMushafPage(f ? parseInt(f, 10) : 1);
}

function openMushafPage(p) {
  const k = Object.keys(mushafPages);
  if (!k.length) return;
  const t = k.length;
  currentPage = Math.max(1, Math.min(parseInt(p, 10) || 1, t));
  document.getElementById("surah-list-view").style.display = "none";
  document.getElementById("surah-reader-view").style.display = "block";
  const d = mushafPages[currentPage];
  document.getElementById("page-indicator").innerText = `صفحة ${currentPage} من ${t} — ${d[0].surah}`;
  let h = "";
  d.forEach(v => {
    if (v.first) h += `<div class="surah-banner">﷽<br>${v.surah}</div>`;
    h += `${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `;
  });
  document.getElementById("quran-display").innerHTML = h;
  window.scrollTo(0, 0);
}

async function saveWird() {
  await setData("wirdPage", currentPage);
  updateWird();
  alert("تم حفظ صفحة " + currentPage + " كورد يومي في ذاكرة الهاتف ✓");
}

function updateWird() {
  const e = document.getElementById("wird-status");
  if (e) e.innerText = "علامة الورد اليومي: صفحة " + currentPage;
}

function backToSurahs() {
  document.getElementById("surah-reader-view").style.display = "none";
  document.getElementById("surah-list-view").style.display = "block";
}

const defaultHisn = [
  {
    title: "أذكار الصباح",
    items: [
      { text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ.", count: 1 },
      { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: 1 },
      { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 }
    ]
  },
  {
    title: "أذكار المساء",
    items: [
      { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: 1 },
      { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: 1 },
      { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 }
    ]
  },
  {
    title: "أذكار النوم والاستيقاظ",
    items: [
      { text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 },
      { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", count: 1 }
    ]
  },
  {
    title: "سيد الاستغفار وأذكار بعد الصلاة",
    items: [
      { text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.", count: 1 },
      { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1 }
    ]
  }
];

function getHisnData() {
  return (typeof hisnBook !== "undefined" && Array.isArray(hisnBook) && hisnBook.length) ? hisnBook : defaultHisn;
}

function renderHisn(list) {
  const c = document.getElementById("hisn-list");
  if (!c) return;
  const data = Array.isArray(list) ? list : getHisnData();
  c.innerHTML = "";
  data.forEach((ch, i) => {
    const d = document.createElement("div");
    d.className = "surah-card";
    d.style.marginBottom = "8px";
    d.innerHTML = `<span class="surah-num">${i + 1}</span><strong>${ch.title}</strong>`;
    d.onclick = () => openHisn(ch);
    c.appendChild(d);
  });
}

function filterHisn(q) {
  const term = String(q || "").trim();
  renderHisn(getHisnData().filter(ch => ch.title.includes(term)));
}

function openHisn(ch) {
  const c = document.getElementById("hisn-list");
  if (!c) return;
  c.innerHTML = `<button class="btn btn-dark" onclick="renderHisn()">➡️ رجوع لأبواب حصن المسلم</button><h3 style="margin-top:8px">${ch.title}</h3>`;
  ch.items.forEach(x => {
    const b = document.createElement("div");
    b.className = "dhikr-box";
    b.innerHTML = `<p>${x.text}</p><button class="dhikr-btn" onclick="decD(this)">التكرار المتبقي: ${x.count}</button>`;
    c.appendChild(b);
  });
}

function decD(b) {
  const n = parseInt(b.innerText.replace(/\D/g, ""), 10);
  if (n > 1) b.innerText = "التكرار المتبقي: " + (n - 1);
  else {
    b.innerText = "تم بحمد الله ✓";
    b.style.background = "#9ece6a";
  }
}

const wuduSteps = [
  { t: "1. النية والتسمية", d: "استحضار النية بالقلب ثم قول: بسم الله.", n: "١" },
  { t: "2. غسل الكفين", d: "غسل الكفين إلى الرسغين ثلاث مرات مع تخليل الأصابع.", n: "٢" },
  { t: "3. المضمضة والاستنشاق", d: "المضمضة والاستنشاق باليمنى والاستنثار باليسرى ثلاث مرات.", n: "٣" },
  { t: "4. غسل الوجه", d: "من منبت شعر الرأس إلى أسفل الذقن ومن الأذن إلى الأذن ثلاث مرات.", n: "٤" },
  { t: "5. غسل اليدين إلى المرفقين", d: "غسل اليد اليمنى ثم اليسرى من أطراف الأصابع إلى المرفقين ثلاث مرات.", n: "٥" },
  { t: "6. مسح الرأس والأذنين", d: "مسح الرأس بالماء من الأمام للخلف والعودة، ثم مسح الأذنين مرة واحدة.", n: "٦" },
  { t: "7. غسل الرجلين إلى الكعبين", d: "غسل اليمنى ثم اليسرى إلى الكعبين ثلاث مرات مع تخليل الأصابع.", n: "٧" }
];

function renderWudu() {
  const c = document.getElementById("wudu-visual-list");
  if (!c) return;
  c.innerHTML = wuduSteps.map(s => `<div class="visual-card"><div class="visual-svg"><strong style="color:var(--gold);font-size:1.5rem">${s.n}</strong></div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>دعاء بعد الوضوء:</strong> أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.</div>`;
}

const salahSteps = [
  { t: "1. القيام وتكبيرة الإحرام", d: "استقبال القبلة والنية ثم رفع اليدين وقول: الله أكبر.", n: "١" },
  { t: "2. القراءة", d: "دعاء الاستفتاح ثم سورة الفاتحة وما تيسر من القرآن.", n: "٢" },
  { t: "3. الركوع", d: "التكبير والانحناء مع وضع اليدين على الركبتين وقول: سبحان ربي العظيم (ثلاثاً).", n: "٣" },
  { t: "4. الرفع من الركوع", d: "الاعتدال قائماً وقول: سمع الله لمن حمده، ربنا ولك الحمد.", n: "٤" },
  { t: "5. السجود الأول والجلوس", d: "السجود على الأعضاء السبعة وقول: سبحان ربي الأعلى (ثلاثاً)، ثم الجلوس وقول: رب اغفر لي.", n: "٥" },
  { t: "6. السجود الثاني والتشهد والتسليم", d: "السجود مرة ثانية، ثم قراءة التشهد والصلاة الإبراهيمية والتسليم يميناً ويساراً.", n: "٦" }
];

function renderSalah() {
  const c = document.getElementById("salah-visual-list");
  if (!c) return;
  c.innerHTML = salahSteps.map(s => `<div class="visual-card"><div class="visual-svg"><strong style="color:var(--gold);font-size:1.5rem">${s.n}</strong></div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>التشهد الكامل والصلاة الإبراهيمية:</strong><br>التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.</div>`;
}

const fitnessItems = [
  { t: "تمارين الضغط (Push-ups)", d: "3 مجموعات × 10 إلى 15 تكرار لتقوية الصدر والذراعين.", n: "١" },
  { t: "تمرين القرفصاء (Squats)", d: "3 مجموعات × 15 تكرار مع استقامة الظهر لتقوية الأرجل.", n: "٢" },
  { t: "تمرين البلانك (Plank)", d: "3 جولات × 30 إلى 45 ثانية لثبات عضلات البطن والظهر.", n: "٣" },
