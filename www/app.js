const surahNames=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let mushafPages = [];
let currentPage = parseInt(localStorage.getItem('wirdPage')) || 1;

function buildMushafPages(quranData) {
  let allVerses = [];
  quranData.forEach(s => {
    s.verses.forEach(v => {
      allVerses.push({ surah: s.name, num: v.id, text: v.text, isFirst: v.id === 1 });
    });
  });
  const perPage = Math.ceil(allVerses.length / 604);
  mushafPages = [];
  for (let i = 0; i < allVerses.length; i += perPage) {
    mushafPages.push(allVerses.slice(i, i + perPage));
  }
  updateWirdInfo();
}

function renderSurahGrid() {
  const g = document.getElementById('surah-grid');
  if (!g) return;
  g.innerHTML = "";
  surahNames.forEach((n, i) => {
    const id = i + 1;
    const c = document.createElement('div');
    c.className = "surah-card";
    c.innerHTML = `<span class="surah-num">${id}</span><strong>سورة ${n}</strong>`;
    c.onclick = () => openSurahPage(n);
    g.appendChild(c);
  });
}
renderSurahGrid();

fetch('quran.json').then(r => r.json()).then(d => { buildMushafPages(d); }).catch(() => {});

function openSurahPage(surahName) {
  if (!mushafPages.length) return;
  const pIdx = mushafPages.findIndex(p => p.some(v => v.surah === surahName));
  openMushafPage(pIdx >= 0 ? pIdx + 1 : 1);
}

function openMushafPage(pageNum) {
  if (!mushafPages.length) return;
  currentPage = Math.max(1, Math.min(pageNum, mushafPages.length));
  document.getElementById('surah-list-view').style.display = 'none';
  document.getElementById('surah-reader-view').style.display = 'block';
  const pageData = mushafPages[currentPage - 1];
  document.getElementById('page-indicator').innerText = `صفحة ${currentPage} من ${mushafPages.length} — سورة ${pageData[0].surah}`;
  let html = "";
  pageData.forEach(v => {
    if (v.isFirst) html += `<div class="surah-banner">﷽<br>سورة ${v.surah}</div>`;
    html += `${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `;
  });
  document.getElementById('quran-display').innerHTML = html;
  window.scrollTo(0, 0);
}

function saveWird() {
  localStorage.setItem('wirdPage', currentPage);
  updateWirdInfo();
  alert(`تم حفظ الصفحة (${currentPage}) كعلامة لوردك اليومي ✓`);
}

function updateWirdInfo() {
  const el = document.getElementById('wird-status');
  if (el) el.innerText = `علامة الورد اليومي المحفوظة: صفحة ${currentPage}`;
}
updateWirdInfo();

function backToSurahs() {
  document.getElementById('surah-reader-view').style.display = 'none';
  document.getElementById('surah-list-view').style.display = 'block';
}

// كتاب حصن المسلم الكامل
let fullHisnBook = [];
fetch('hisn.json').then(r => r.json()).then(data => {
  if (Array.isArray(data)) {
    fullHisnBook = data;
  } else if (typeof data === 'object') {
    fullHisnBook = Object.keys(data).map((k, idx) => ({ id: idx + 1, category: k, array: data[k] }));
  }
  renderHisnChapters(fullHisnBook);
}).catch(() => {
  document.getElementById('hisn-list').innerHTML = "<p>جاري تجهيز كتاب حصن المسلم...</p>";
});

function renderHisnChapters(list) {
  const container = document.getElementById('hisn-list');
  if (!container) return;
  container.innerHTML = "";
  list.forEach((chapter, idx) => {
    const title = chapter.category || chapter.title || chapter.name || `باب رقم ${idx + 1}`;
    const items = chapter.array || chapter.adhkar || chapter.items || [];
    const div = document.createElement('div');
    div.className = "surah-card";
    div.style.marginBottom = "8px";
    div.innerHTML = `<span class="surah-num">${idx + 1}</span><strong>${title}</strong>`;
    div.onclick = () => openHisnChapter(title, items);
    container.appendChild(div);
  });
}

function filterHisnChapters(query) {
  if (!fullHisnBook.length) return;
  const filtered = fullHisnBook.filter(ch => {
    const title = ch.category || ch.title || ch.name || "";
    return title.includes(query.trim());
  });
  renderHisnChapters(filtered);
}

function openHisnChapter(title, items) {
  const container = document.getElementById('hisn-list');
  container.innerHTML = `<button class="btn btn-dark" style="margin-bottom:10px" onclick="renderHisnChapters(fullHisnBook)">➡️ العودة لجميع أبواب حصن المسلم</button><h3 style="color:var(--gold);margin-bottom:10px">${title}</h3>`;
  items.forEach(item => {
    const text = item.text || item.zekr || item.content || item.t || "";
    const count = parseInt(item.count || item.repeat || item.c) || 1;
    const box = document.createElement('div');
    box.className = "dhikr-box";
    box.innerHTML = `<p>${text}</p><button class="dhikr-btn" onclick="decD(this)">التكرار المتبقي: ${count}</button>`;
    container.appendChild(box);
  });
}

function decD(b) {
  let n = parseInt(b.innerText.replace(/\D/g, ''));
  if (n > 1) b.innerText = "التكرار المتبقي: " + (n - 1);
  else { b.innerText = "تم بحمد الله ✓"; b.style.background = "#9ece6a"; }
}

// المواقيت والأذان
function getLocationAndPrayers() {
  document.getElementById('loc-status').innerText = "جاري تحديد موقعك...";
  navigator.geolocation.getCurrentPosition(p => calcPrayers(p.coords.latitude, p.coords.longitude), () => calcPrayers(30.0444, 31.2357));
}
function calcPrayers(lat, lng) {
  if (typeof adhan === 'undefined') return;
  const pt = new adhan.PrayerTimes(new adhan.Coordinates(lat, lng), new Date(), adhan.CalculationMethod.Egyptian());
  const fmt = d => d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('loc-status').innerText = "تم ضبط المواقيت حسب موقعك ✓";
  document.getElementById('prayer-times-list').innerHTML = `<div class="prayer-row"><span>الفجر</span><strong>${fmt(pt.fajr)}</strong></div><div class="prayer-row"><span>الظهر</span><strong>${fmt(pt.dhuhr)}</strong></div><div class="prayer-row"><span>العصر</span><strong>${fmt(pt.asr)}</strong></div><div class="prayer-row"><span>المغرب</span><strong>${fmt(pt.maghrib)}</strong></div><div class="prayer-row"><span>العشاء</span><strong>${fmt(pt.isha)}</strong></div>`;
}
function playAdhanChime() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  osc.frequency.setValueAtTime(523.25, ctx.currentTime);
  osc.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.8);
}

// السبحة والزكاة والنوافل
let cnt = parseInt(localStorage.getItem('tc')) || 0;
document.getElementById('tasbih-count').innerText = cnt;
function addTasbih() { cnt++; document.getElementById('tasbih-count').innerText = cnt; localStorage.setItem('tc', cnt); }
function resetTasbih() { cnt = 0; document.getElementById('tasbih-count').innerText = cnt; localStorage.setItem('tc', cnt); }
function calcZakat() { let a = parseFloat(document.getElementById('zakat-amount').value); document.getElementById('zakat-result').innerText = a > 0 ? "الزكاة الواجبة: " + (a * 0.025).toFixed(2) : ""; }
function saveChecks(p, m) { for (let i = 1; i <= m; i++) localStorage.setItem(p + i, document.getElementById(p + '-' + i).checked); }

// التمارين والمؤقت
let tInt, tLeft = 45;
function startTimer() { clearInterval(tInt); tInt = setInterval(() => { if (tLeft <= 0) { clearInterval(tInt); document.getElementById('workout-timer').innerText = "أحسنت! ✓"; return; } tLeft--; document.getElementById('workout-timer').innerText = "00:" + (tLeft < 10 ? "0" + tLeft : tLeft); }, 1000); }
function resetTimer() { clearInterval(tInt); tLeft = 45; document.getElementById('workout-timer').innerText = "00:45"; }

// التعافي
function saveHabit() {
  let q = document.getElementById('quit-date').value, c = parseFloat(document.getElementById('daily-cost').value) || 0;
  if (!q) return;
  let d = Math.max(0, Math.floor((new Date() - new Date(q)) / 864e5));
  document.getElementById('clean-days').innerText = d;
  document.getElementById('saved-money').innerText = (d * c).toFixed(0);
}

function showSub(id) { document.querySelectorAll('.sub').forEach(e => e.classList.remove('active')); document.getElementById(id).classList.add('active'); }
function switchTab(id, b) { document.querySelectorAll('.tab').forEach(e => e.classList.remove('active')); document.querySelectorAll('nav button').forEach(e => e.classList.remove('active')); document.getElementById('tab-' + id).classList.add('active'); b.classList.add('active'); }
