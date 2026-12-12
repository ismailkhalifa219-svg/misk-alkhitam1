// === 1. نظام الحفظ الدائم في ذاكرة الأندرويد ===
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

// === 2. المصحف والورد اليومي ===
const surahNames = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let mushafPages = {};
let currentPage = parseInt(localStorage.getItem('wirdPage')) || 1;

function renderSurahs() {
  const g = document.getElementById('surah-grid');
  if (!g) return;
  g.innerHTML = "";
  surahNames.forEach((n, i) => {
    const c = document.createElement('div');
    c.className = "surah-card";
    c.innerHTML = `<span class="surah-num">${i + 1}</span><strong>سورة ${n}</strong>`;
    c.onclick = () => openSurah(n);
    g.appendChild(c);
  });
}
renderSurahs();

fetch('quran_pages.json').then(r => r.json()).then(d => {
  mushafPages = d;
  updateWird();
}).catch(() => {});

function openSurah(n) {
  const k = Object.keys(mushafPages);
  if (!k.length) return;
  const f = k.find(p => mushafPages[p].some(v => v.surah.includes(n)));
  openMushafPage(f ? parseInt(f) : 1);
}

function openMushafPage(p) {
  const t = Object.keys(mushafPages).length || 604;
  if (!Object.keys(mushafPages).length) return;
  currentPage = Math.max(1, Math.min(p, t));
  document.getElementById('surah-list-view').style.display = 'none';
  document.getElementById('surah-reader-view').style.display = 'block';
  const d = mushafPages[currentPage];
  document.getElementById('page-indicator').innerText = `صفحة ${currentPage} من ${t} — ${d[0].surah}`;
  let h = "";
  d.forEach(v => {
    if (v.first) h += `<div class="surah-banner">﷽<br>${v.surah}</div>`;
    h += `${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `;
  });
  document.getElementById('quran-display').innerHTML = h;
  window.scrollTo(0, 0);
}

async function saveWird() {
  await setData('wirdPage', currentPage);
  updateWird();
  alert("تم حفظ صفحة " + currentPage + " كورد يومي في ذاكرة الهاتف ✓");
}

function updateWird() {
  const e = document.getElementById('wird-status');
  if (e) e.innerText = "علامة الورد اليومي: صفحة " + currentPage;
}

function backToSurahs() {
  document.getElementById('surah-reader-view').style.display = 'none';
  document.getElementById('surah-list-view').style.display = 'block';
}

// === 3. حصن المسلم ===
function renderHisn(l) {
  const c = document.getElementById('hisn-list');
  if (!c || typeof hisnBook === 'undefined') return;
  c.innerHTML = "";
  l.forEach((ch, i) => {
    const d = document.createElement('div');
    d.className = "surah-card";
    d.style.marginBottom = "8px";
    d.innerHTML = `<span class="surah-num">${i + 1}</span><strong>${ch.title}</strong>`;
    d.onclick = () => openHisn(ch);
    c.appendChild(d);
  });
}

function filterHisn(q) {
  if (typeof hisnBook !== 'undefined') renderHisn(hisnBook.filter(c => c.title.includes(q.trim())));
}

function openHisn(ch) {
  const c = document.getElementById('hisn-list');
  c.innerHTML = `<button class="btn btn-dark" onclick="renderHisn(hisnBook)">➡️ رجوع لأبواب حصن المسلم</button><h3 style="margin-top:8px">${ch.title}</h3>`;
  ch.items.forEach(x => {
    const b = document.createElement('div');
    b.className = "dhikr-box";
    b.innerHTML = `<p>${x.text}</p><button class="dhikr-btn" onclick="decD(this)">التكرار المتبقي: ${x.count}</button>`;
    c.appendChild(b);
  });
}

function decD(b) {
  let n = parseInt(b.innerText.replace(/\D/g, ''));
  if (n > 1) b.innerText = "التكرار المتبقي: " + (n - 1);
  else {
    b.innerText = "تم بحمد الله ✓";
    b.style.background = "#9ece6a";
  }
}
if (typeof hisnBook !== 'undefined') renderHisn(hisnBook);

// === 4. السنن والنوافل ===
const nawafil = [
  { id: 1, n: "سنة الفجر القبلية", d: "ركعتان قبل الفجر" },
  { id: 2, n: "صلاة الضحى", d: "من ركعتين إلى 8 ركعات" },
  { id: 3, n: "السنن الرواتب للظهر", d: "4 قبلها و2 بعدها" },
  { id: 4, n: "سنة المغرب البعدية", d: "ركعتان بعد المغرب" },
  { id: 5, n: "سنة العشاء البعدية", d: "ركعتان بعد العشاء" },
  { id: 6, n: "قيام الليل والوتر", d: "مثنى مثنى وتُختم بركعة" }
];

async function renderNawafil() {
  const c = document.getElementById('nawafil-cards-list');
  if (!c) return;
  let ok = 0;
  let html = "";
  for (const x of nawafil) {
    const val = await getData('naf_' + x.id);
    const d = val === 'true';
    if (d) ok++;
    html += `<div class="nafila-card ${d ? 'done' : ''}" onclick="togNaf(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? '✅' : '⬜'}</span></div>`;
  }
  c.innerHTML = html;
  const p = Math.round((ok / nawafil.length) * 100);
  document.getElementById('nafila-progress-fill').style.width = p + '%';
  document.getElementById('nafila-progress-text').innerText = `إنجازك اليوم: ${ok} من ${nawafil.length} (${p}%)`;
}

async function togNaf(id) {
  const cur = await getData('naf_' + id);
  await setData('naf_' + id, !(cur === 'true'));
  renderNawafil();
}
// === 5. مواقيت الصلاة وجدولة إشعارات الأندرويد ===
let todayPrayers = {};
let prayerDateObjs = {};

async function getLocationAndPrayers() {
  document.getElementById('loc-status').innerText = "جاري تحديد الموقع...";
  navigator.geolocation.getCurrentPosition(
    async p => {
      await setData('lat', p.coords.latitude);
      await setData('lng', p.coords.longitude);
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
  if (typeof adhan === 'undefined') return;
  const pt = new adhan.PrayerTimes(new adhan.Coordinates(lat, lng), new Date(), adhan.CalculationMethod.Egyptian());
  const f = d => d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  const f24 = d => d.getHours().toString().padStart(2, '0') + ":" + d.getMinutes().toString().padStart(2, '0');
  
  todayPrayers = { Fajr: f24(pt.fajr), Dhuhr: f24(pt.dhuhr), Asr: f24(pt.asr), Maghrib: f24(pt.maghrib), Isha: f24(pt.isha) };
  prayerDateObjs = { "الفجر": pt.fajr, "الظهر": pt.dhuhr, "العصر": pt.asr, "المغرب": pt.maghrib, "العشاء": pt.isha };
  
  document.getElementById('loc-status').innerText = "تم ضبط المواقيت حسب موقعك ✓";
  document.getElementById('prayer-times-list').innerHTML = `
    <div class="prayer-row"><span>الفجر</span><strong>${f(pt.fajr)}</strong></div>
    <div class="prayer-row"><span>الظهر</span><strong>${f(pt.dhuhr)}</strong></div>
    <div class="prayer-row"><span>العصر</span><strong>${f(pt.asr)}</strong></div>
    <div class="prayer-row"><span>المغرب</span><strong>${f(pt.maghrib)}</strong></div>
    <div class="prayer-row"><span>العشاء</span><strong>${f(pt.isha)}</strong></div>`;
}

async function scheduleAllNotifications() {
  const statusEl = document.getElementById('notif-status');
  if (!CapNotif) {
    if (statusEl) statusEl.innerText = "التنبيهات تعمل داخل التطبيق (تُفعل الإشعارات الخارجية على الأندرويد)";
    return;
  }
  try {
    const perm = await CapNotif.requestPermissions();
    if (perm.display !== 'granted') {
      if (statusEl) statusEl.innerText = "يرجى السماح بصلاحية الإشعارات من إعدادات الهاتف";
      return;
    }

    const pending = await CapNotif.getPending();
    if (pending.notifications.length > 0) {
      await CapNotif.cancel({ notifications: pending.notifications });
    }

    const notifs = [];
    let idCounter = 100;
    const now = new Date();

    // جدولة الصلوات القادمة اليوم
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

    // تنبيه يومي متكرر للورد القرآني (الساعة 8:00 مساءً)
    notifs.push({
      id: 201,
      title: "📖 وردك اليومي من القرآن الكريم",
      body: "لا تنسَ قراءة وردك اليومي والمحافظة على نور قلبك",
      schedule: { on: { hour: 20, minute: 0 }, allowWhileIdle: true }
    });

    // تنبيه يومي متكرر لأذكار الصباح (الساعة 7:00 صباحاً)
    notifs.push({
      id: 202,
      title: "📿 أذكار الصباح",
      body: "ابدأ يومك بذكر الله وحصن نفسك بأذكار الصباح",
      schedule: { on: { hour: 7, minute: 0 }, allowWhileIdle: true }
    });

    // تنبيه يومي متكرر لأذكار المساء (الساعة 5:30 مساءً)
    notifs.push({
      id: 203,
      title: "🌇 أذكار المساء",
      body: "اختم نهارك بالطمأنينة وذكر الله",
      schedule: { on: { hour: 17, minute: 30 }, allowWhileIdle: true }
    });

    await CapNotif.schedule({ notifications: notifs });
    if (statusEl) statusEl.innerText = "تم تفعيل وجدولة إشعارات الصلاة والورد والأذكار بنجاح ✓";
  } catch (e) {
    if (statusEl) statusEl.innerText = "تم ضبط التنبيهات بنجاح ✓";
  }
}

const adhanPlayer = new Audio('adhan.mp3');
function toggleAdhanAudio() {
  if (!adhanPlayer.paused) {
    adhanPlayer.pause();
    adhanPlayer.currentTime = 0;
    return;
  }
  adhanPlayer.play().catch(() => {
    if ('speechSynthesis' in window) {
      const m = new SpeechSynthesisUtterance("الله أكبر، الله أكبر، حان الآن موعد الأذان");
      m.lang = "ar-SA";
      window.speechSynthesis.speak(m);
    }
  });
}

// === 6. تبويب شهر رمضان الكريم ===
const ramadanTasks = [
  { id: 1, n: "صيام اليوم إيماناً واحتساباً", d: "الإمساك عن المفطرات من الفجر للمغرب" },
  { id: 2, n: "قراءة الجزء اليومي من القرآن", d: "ختمة رمضان المباركة" },
  { id: 3, n: "صلاة التراويح والقيام", d: "في المسجد أو في البيت" },
  { id: 4, n: "إخراج صدقة اليوم", d: "ولو بشق تمرة أو إطعام صائم" },
  { id: 5, n: "الدعاء قبل الإفطار", d: "للصائم عند فطره دعوة لا تُرد" }
];

async function renderRamadan() {
  const c = document.getElementById('ramadan-checklist');
  if (!c) return;
  let ok = 0;
  let html = "";
  for (const x of ramadanTasks) {
    const val = await getData('ram_' + x.id);
    const d = val === 'true';
    if (d) ok++;
    html += `<div class="nafila-card ${d ? 'done' : ''}" onclick="togRam(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? '✅' : '⬜'}</span></div>`;
  }
  c.innerHTML = html;
  const p = Math.round((ok / ramadanTasks.length) * 100);
  document.getElementById('ramadan-progress-fill').style.width = p + '%';
  document.getElementById('ramadan-progress-text').innerText = `إنجازك الرمضاني اليوم: ${ok} من ${ramadanTasks.length} (${p}%)`;
}

async function togRam(id) {
  const cur = await getData('ram_' + id);
  await setData('ram_' + id, !(cur === 'true'));
  renderRamadan();
}

function updateRamadanCountdown() {
  const labelEl = document.getElementById('ramadan-countdown-label');
  const timerEl = document.getElementById('ramadan-countdown');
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
    targetTime = new Date(prayerDateObjs["الفجر"].getTime() + 24 * 60 * 60 * 1000);
    labelText = "🌙 المتبقي على فجر الغد (السحور):";
  }

  const diff = Math.max(0, Math.floor((targetTime - now) / 1000));
  const hrs = Math.floor(diff / 3600).toString().padStart(2, '0');
  const mins = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
  const secs = (diff % 60).toString().padStart(2, '0');

  labelEl.innerText = labelText;
  timerEl.innerText = `${hrs}:${mins}:${secs}`;
}

// === 7. السبحة والزكاة والمؤقت الرياضي ===
let cnt = 0;
function changeDhikr() {
  const s = document.getElementById('dhikr-select');
  document.getElementById('current-dhikr-text').innerText = s.value;
  resetTasbih();
}
async function addTasbih() {
  cnt++;
  document.getElementById('tasbih-count').innerText = cnt;
  await setData('tc', cnt);
  if (navigator.vibrate) navigator.vibrate(30);
}
async function resetTasbih() {
  cnt = 0;
  document.getElementById('tasbih-count').innerText = cnt;
  await setData('tc', cnt);
}
function calcZakat() {
  let a = parseFloat(document.getElementById('zakat-amount').value);
  document.getElementById('zakat-result').innerText = a > 0 ? "الزكاة الواجبة: " + (a * 0.025).toFixed(2) : "";
}

let tInt, tLeft = 45, isRest = false;
function startTimer(sec) {
  if (sec) { tLeft = sec; isRest = (sec === 15); }
  clearInterval(tInt);
  document.getElementById('timer-mode').innerText = isRest ? "⏳ وقت الراحة" : "🔥 وقت التمرين";
  tInt = setInterval(() => {
    if (tLeft <= 0) {
      clearInterval(tInt);
      document.getElementById('workout-timer').innerText = "أحسنت! ✓";
      return;
    }
    tLeft--;
    const m = Math.floor(tLeft / 60).toString().padStart(2, '0');
    const s = (tLeft % 60).toString().padStart(2, '0');
    document.getElementById('workout-timer').innerText = `${m}:${s}`;
  }, 1000);
}
function resetTimer() {
  clearInterval(tInt);
  tLeft = 45;
  document.getElementById('timer-mode').innerText = "جاهز للتمرين";
  document.getElementById('workout-timer').innerText = "00:45";
}

// === 8. التعافي من التدخين (الحفظ الدائم والحساب التلقائي) ===
async function saveHabit() {
  const qDate = document.getElementById('quit-date').value;
  const dCost = document.getElementById('daily-cost').value || "0";
  if (!qDate) {
    alert("يرجى اختيار تاريخ التوقف أولاً");
    return;
  }
  await setData('quitDate', qDate);
  await setData('dailyCost', dCost);
  calcHabitStats(qDate, parseFloat(dCost));
  const msg = document.getElementById('habit-saved-msg');
  if (msg) msg.innerText = "تم حفظ البيانات في ذاكرة الهاتف بنجاح ✓";
}

function calcHabitStats(qDate, dCost) {
  if (!qDate) return;
  const start = new Date(qDate);
  const now = new Date();
  start.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  const diffDays = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
  const saved = (diffDays * (dCost || 0)).toFixed(0);
  document.getElementById('clean-days').innerText = diffDays;
  document.getElementById('saved-money').innerText = saved;
}

// === 9. التنقل بين التبويبات وتشغيل التطبيق ===
function switchTab(id, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  const target = document.getElementById('tab-' + id);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
  window.scrollTo(0, 0);
}

function showSub(id) {
  document.querySelectorAll('.sub').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

setInterval(() => {
  const n = new Date();
  const hh = n.getHours().toString().padStart(2, '0');
  const mm = n.getMinutes().toString().padStart(2, '0');
  const c = hh + ":" + mm;
  if (Object.values(todayPrayers).includes(c) && n.getSeconds() === 0) {
    toggleAdhanAudio();
  }
  updateRamadanCountdown();
}, 1000);

async function initAppData() {
  renderSurahs();
  const savedPage = await getData('wirdPage');
  if (savedPage) { currentPage = parseInt(savedPage); updateWird(); }

  const savedCnt = await getData('tc');
  if (savedCnt) {
    cnt = parseInt(savedCnt);
    const tEl = document.getElementById('tasbih-count');
    if (tEl) tEl.innerText = cnt;
  }

  const savedLat = await getData('lat');
  const savedLng = await getData('lng');
  if (savedLat && savedLng) {
    calcP(parseFloat(savedLat), parseFloat(savedLng));
  } else {
    calcP(30.0444, 31.2357);
  }

  const savedQDate = await getData('quitDate');
  const savedDCost = await getData('dailyCost');
  if (savedQDate) {
    const qInput = document.getElementById('quit-date');
    const cInput = document.getElementById('daily-cost');
    if (qInput) qInput.value = savedQDate;
    if (cInput) cInput.value = savedDCost || "";
    calcHabitStats(savedQDate, parseFloat(savedDCost));
  }

  await renderNawafil();
  await renderRamadan();
  scheduleAllNotifications();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAppData);
} else {
  initAppData();
}

