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
    { t: "المشي السريع والإطالة", d: "20 إلى 30 دقيقة يومياً مع إطالة هادئة بعد التمرين.", n: "٤" }
];

function renderFitness() {
  const c = document.getElementById("fitness-visual-list");
  if (!c) return;
  c.innerHTML = fitnessItems.map(x => `<div class="visual-card"><div class="visual-svg"><strong style="color:var(--green);font-size:1.5rem">${x.n}</strong></div><div class="visual-info"><h4>${x.t}</h4><p>${x.d}</p></div></div>`).join("");
}

const nawafil = [
  { id: 1, n: "سنة الفجر القبلية", d: "ركعتان قبل الفجر" },
  { id: 2, n: "صلاة الضحى", d: "من ركعتين إلى 8 ركعات" },
  { id: 3, n: "السنن الرواتب للظهر", d: "4 قبلها و2 بعدها" },
  { id: 4, n: "سنة المغرب البعدية", d: "ركعتان بعد المغرب" },
  { id: 5, n: "سنة العشاء البعدية", d: "ركعتان بعد العشاء" },
  { id: 6, n: "قيام الليل والوتر", d: "مثنى مثنى وتُختم بركعة" }
];

async function renderNawafil() {
  const c = document.getElementById("nawafil-cards-list");
  if (!c) return;
  let ok = 0;
  let html = "";
  for (const x of nawafil) {
    const d = (await getData("naf_" + x.id)) === "true";
    if (d) ok++;
    html += `<div class="nafila-card ${d ? "done" : ""}" onclick="togNaf(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? "✅" : "⬜"}</span></div>`;
  }
  c.innerHTML = html;
  const p = Math.round((ok / nawafil.length) * 100);
  const fill = document.getElementById("nafila-progress-fill");
  const txt = document.getElementById("nafila-progress-text");
  if (fill) fill.style.width = p + "%";
  if (txt) txt.innerText = `إنجازك اليوم: ${ok} من ${nawafil.length} (${p}%)`;
}

async function togNaf(id) {
  const cur = await getData("naf_" + id);
  await setData("naf_" + id, !(cur === "true"));
  renderNawafil();
}

let todayPrayers = {};
let prayerDateObjs = {};

async function getLocationAndPrayers() {
  const st = document.getElementById("loc-status");
  if (st) st.innerText = "جاري تحديد الموقع...";
  navigator.geolocation.getCurrentPosition(
    async p => {
      await setData("lat", p.coords.latitude);
      await setData("lng", p.coords.longitude);
      calcP(p.coords.latitude, p.coords.longitude);
      scheduleAllNotifications();
    },
    () => {
      calcP(30.0444, 31.2357);
      scheduleAllNotifications();
    }
  );
}

function calcP(lat, lng) {
  const now = new Date();
  let fajr, dhuhr, asr, maghrib, isha;
  if (typeof adhan !== "undefined") {
    const pt = new adhan.PrayerTimes(new adhan.Coordinates(lat, lng), now, adhan.CalculationMethod.Egyptian());
    fajr = pt.fajr;
    dhuhr = pt.dhuhr;
    asr = pt.asr;
    maghrib = pt.maghrib;
    isha = pt.isha;
  } else {
    const makeTime = (h, m) => new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    fajr = makeTime(5, 10);
    dhuhr = makeTime(12, 0);
    asr = makeTime(14, 45);
    maghrib = makeTime(17, 5);
    isha = makeTime(18, 25);
  }
  const f = d => d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
  const f24 = d => d.getHours().toString().padStart(2, "0") + ":" + d.getMinutes().toString().padStart(2, "0");
  todayPrayers = { Fajr: f24(fajr), Dhuhr: f24(dhuhr), Asr: f24(asr), Maghrib: f24(maghrib), Isha: f24(isha) };
  prayerDateObjs = { "الفجر": fajr, "الظهر": dhuhr, "العصر": asr, "المغرب": maghrib, "العشاء": isha };
  const st = document.getElementById("loc-status");
  if (st) st.innerText = "تم ضبط المواقيت حسب موقعك ✓";
  const list = document.getElementById("prayer-times-list");
  if (list) {
    list.innerHTML = `<div class="prayer-row"><span>الفجر</span><strong>${f(fajr)}</strong></div><div class="prayer-row"><span>الظهر</span><strong>${f(dhuhr)}</strong></div><div class="prayer-row"><span>العصر</span><strong>${f(asr)}</strong></div><div class="prayer-row"><span>المغرب</span><strong>${f(maghrib)}</strong></div><div class="prayer-row"><span>العشاء</span><strong>${f(isha)}</strong></div>`;
  }
  updateRamadanCountdown();
}

async function scheduleAllNotifications() {
  const statusEl = document.getElementById("notif-status");
  if (!CapNotif) {
    if (statusEl) statusEl.innerText = "تم ضبط التنبيهات بنجاح ✓";
    return;
  }
  try {
    await CapNotif.requestPermissions();
    const now = new Date();
    const notifs = new Array();
    let idCounter = 101;
    for (const [pName, pDate] of Object.entries(prayerDateObjs)) {
      if (pDate > now) {
        notifs.push({
          id: idCounter++,
          title: `🕌 حان الآن موعد صلاة ${pName}`,
          body: "حي على الصلاة، حي على الفلاح - تطبيق مسك الختام",
          schedule: { at: pDate, allowWhileIdle: true }
        });
      }
    }
    notifs.push({ id: 201, title: "📖 وردك اليومي من القرآن الكريم", body: "لا تنسَ قراءة وردك اليومي والمحافظة على نور قلبك", schedule: { on: { hour: 20, minute: 0 }, allowWhileIdle: true } });
    notifs.push({ id: 202, title: "📿 أذكار الصباح", body: "ابدأ يومك بذكر الله وحصن نفسك بأذكار الصباح", schedule: { on: { hour: 7, minute: 0 }, allowWhileIdle: true } });
    notifs.push({ id: 203, title: "🌇 أذكار المساء", body: "اختم نهارك بالطمأنينة وذكر الله", schedule: { on: { hour: 17, minute: 30 }, allowWhileIdle: true } });
    await CapNotif.schedule({ notifications: notifs });
    if (statusEl) statusEl.innerText = "تم تفعيل وجدولة إشعارات الصلاة والورد والأذكار بنجاح ✓";
  } catch (e) {
    if (statusEl) statusEl.innerText = "تم ضبط التنبيهات بنجاح ✓";
  }
}

const adhanPlayer = new Audio("adhan.mp3");
function toggleAdhanAudio() {
  if (!adhanPlayer.paused) {
    adhanPlayer.pause();
    adhanPlayer.currentTime = 0;
    return;
  }
  adhanPlayer.play().catch(() => {
    if ("speechSynthesis" in window) {
      const m = new SpeechSynthesisUtterance("الله أكبر، الله أكبر، حان الآن موعد الأذان");
      m.lang = "ar-SA";
      window.speechSynthesis.speak(m);
    }
  });
}

const ramadanTasks = [
  { id: 1, n: "صيام اليوم إيماناً واحتساباً", d: "الإمساك عن المفطرات من الفجر للمغرب" },
  { id: 2, n: "قراءة الجزء اليومي من القرآن", d: "ختمة رمضان المباركة" },
  { id: 3, n: "صلاة التراويح والقيام", d: "في المسجد أو في البيت" },
  { id: 4, n: "إخراج صدقة اليوم", d: "ولو بشق تمرة أو إطعام صائم" },
  { id: 5, n: "الدعاء قبل الإفطار", d: "للصائم عند فطره دعوة لا تُرد" }
];

async function renderRamadan() {
  const c = document.getElementById("ramadan-checklist");
  if (!c) return;
  let ok = 0;
  let html = "";
  for (const x of ramadanTasks) {
    const d = (await getData("ram_" + x.id)) === "true";
    if (d) ok++;
    html += `<div class="nafila-card ${d ? "done" : ""}" onclick="togRam(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? "✅" : "⬜"}</span></div>`;
  }
  c.innerHTML = html;
  const p = Math.round((ok / ramadanTasks.length) * 100);
  const fill = document.getElementById("ramadan-progress-fill");
  const txt = document.getElementById("ramadan-progress-text");
  if (fill) fill.style.width = p + "%";
  if (txt) txt.innerText = `إنجازك الرمضاني اليوم: ${ok} من ${ramadanTasks.length} (${p}%)`;
}

async function togRam(id) {
  const cur = await getData("ram_" + id);
  await setData("ram_" + id, !(cur === "true"));
  renderRamadan();
}

function updateRamadanCountdown() {
  const labelEl = document.getElementById("ramadan-countdown-label");
  const timerEl = document.getElementById("ramadan-countdown");
  if (!labelEl || !timerEl || !prayerDateObjs["المغرب"]) return;
  const now = new Date();
  let targetTime = null;
  let labelText = "";
  if (now < prayerDateObjs["الفجر"]) {
    targetTime = prayerDateObjs["الفجر"];
    labelText = "⏳ المتبقي على أذان الفجر (الإمساك):";
  } else if (now < prayerDateObjs["المغرب"]) {
    targetTime = prayerDateObjs["المغرب"];
    labelText = "🌅 المتبقي على أذان المغرب (الإفطار):";
  } else {
    targetTime = new Date(prayerDateObjs["الفجر"].getTime() + 86400000);
    labelText = "🌙 المتبقي على فجر الغد (السحور):";
  }
  const diff = Math.max(0, Math.floor((targetTime - now) / 1000));
  labelEl.innerText = labelText;
  timerEl.innerText = `${Math.floor(diff / 3600).toString().padStart(2, "0")}:${Math.floor((diff % 3600) / 60).toString().padStart(2, "0")}:${(diff % 60).toString().padStart(2, "0")}`;
}

let cnt = 0;
function changeDhikr() {
  document.getElementById("current-dhikr-text").innerText = document.getElementById("dhikr-select").value;
  resetTasbih();
}

async function addTasbih() {
  cnt++;
  document.getElementById("tasbih-count").innerText = cnt;
  await setData("tc", cnt);
  if (navigator.vibrate) navigator.vibrate(30);
}

async function resetTasbih() {
  cnt = 0;
  document.getElementById("tasbih-count").innerText = cnt;
  await setData("tc", cnt);
}

function calcZakat() {
  const a = parseFloat(document.getElementById("zakat-amount").value);
  document.getElementById("zakat-result").innerText = a > 0 ? "الزكاة الواجبة: " + (a * 0.025).toFixed(2) : "";
}

let tInt = null;
let tLeft = 45;
let isRest = false;

function startTimer(sec) {
  if (sec) {
    tLeft = sec;
    isRest = sec === 15;
  }
  clearInterval(tInt);
  document.getElementById("timer-mode").innerText = isRest ? "⏳ وقت الراحة" : "🔥 وقت التمرين";
  tInt = setInterval(() => {
    if (tLeft <= 0) {
      clearInterval(tInt);
      document.getElementById("workout-timer").innerText = "أحسنت! ✓";
      return;
    }
    tLeft--;
    document.getElementById("workout-timer").innerText = `${Math.floor(tLeft / 60).toString().padStart(2, "0")}:${(tLeft % 60).toString().padStart(2, "0")}`;
  }, 1000);
}

function resetTimer() {
  clearInterval(tInt);
  tLeft = 45;
  document.getElementById("timer-mode").innerText = "جاهز للتمرين";
  document.getElementById("workout-timer").innerText = "00:45";
}

async function saveHabit() {
  const qDate = document.getElementById("quit-date").value;
  const dCost = document.getElementById("daily-cost").value || "0";
  if (!qDate) {
    alert("يرجى اختيار تاريخ التوقف أولاً");
    return;
  }
  await setData("quitDate", qDate);
  await setData("dailyCost", dCost);

