const surahNames=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let fullQuranData = null;

function renderSurahGrid() {
  const g = document.getElementById('surah-grid');
  if (!g) return;
  g.innerHTML = "";
  surahNames.forEach((n, i) => {
    const id = i + 1;
    const c = document.createElement('div');
    c.className = "surah-card";
    c.innerHTML = `<span class="surah-num">${id}</span><strong>سورة ${n}</strong>`;
    c.onclick = () => openSurah(id, n);
    g.appendChild(c);
  });
}
renderSurahGrid();

fetch('quran.json').then(r => r.json()).then(d => { fullQuranData = d; }).catch(() => {});

function openSurah(id, name) {
  document.getElementById('surah-list-view').style.display = 'none';
  document.getElementById('surah-reader-view').style.display = 'block';
  document.getElementById('reader-title').innerText = "سورة " + name;
  const d = document.getElementById('quran-display');
  if (!fullQuranData) {
    d.innerText = "جاري تحميل السورة...";
    fetch('quran.json').then(r => r.json()).then(data => { fullQuranData = data; showVerses(id); }).catch(() => { d.innerText = "تعذر تحميل المصحف."; });
    return;
  }
  showVerses(id);
}

function showVerses(id) {
  const s = fullQuranData.find(x => x.id == id);
  if (!s) return;
  let h = "";
  s.verses.forEach(v => h += `${v.text} ﴿${v.id}﴾ `);
  document.getElementById('quran-display').innerHTML = h;
}

function backToSurahs() {
  document.getElementById('surah-reader-view').style.display = 'none';
  document.getElementById('surah-list-view').style.display = 'block';
}

document.getElementById('hisn-list').innerHTML = "<p>• أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ.<br>• سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (100 مرة).<br>• بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ (3 مرات).<br>• أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ (3 مرات).</p>";

function getLocationAndPrayers() {
  document.getElementById('loc-status').innerText = "جاري تحديد الموقع...";
  navigator.geolocation.getCurrentPosition(p => calcPrayers(p.coords.latitude, p.coords.longitude), () => calcPrayers(30.0444, 31.2357));
}

function calcPrayers(lat, lng) {
  if (typeof adhan === 'undefined') return;
  const pt = new adhan.PrayerTimes(new adhan.Coordinates(lat, lng), new Date(), adhan.CalculationMethod.Egyptian());
  const fmt = d => d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('loc-status').innerText = "تم ضبط المواقيت ✓";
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

let cnt = parseInt(localStorage.getItem('tc')) || 0;
document.getElementById('tasbih-count').innerText = cnt;
function addTasbih() { cnt++; document.getElementById('tasbih-count').innerText = cnt; localStorage.setItem('tc', cnt); }
function resetTasbih() { cnt = 0; document.getElementById('tasbih-count').innerText = cnt; localStorage.setItem('tc', cnt); }
function calcZakat() { let a = parseFloat(document.getElementById('zakat-amount').value); document.getElementById('zakat-result').innerText = a > 0 ? "الزكاة: " + (a * 0.025).toFixed(2) : ""; }
function saveChecks(p, m) { for (let i = 1; i <= m; i++) localStorage.setItem(p + i, document.getElementById(p + '-' + i).checked); }

let tInt, tLeft = 45;
function startTimer() { clearInterval(tInt); tInt = setInterval(() => { if (tLeft <= 0) { clearInterval(tInt); document.getElementById('workout-timer').innerText = "تم!"; return; } tLeft--; document.getElementById('workout-timer').innerText = "00:" + (tLeft < 10 ? "0" + tLeft : tLeft); }, 1000); }
function resetTimer() { clearInterval(tInt); tLeft = 45; document.getElementById('workout-timer').innerText = "00:45"; }

function saveHabit() {
  let q = document.getElementById('quit-date').value, c = parseFloat(document.getElementById('daily-cost').value) || 0;
  if (!q) return;
  let d = Math.max(0, Math.floor((new Date() - new Date(q)) / 864e5));
  document.getElementById('clean-days').innerText = d;
  document.getElementById('saved-money').innerText = (d * c).toFixed(0);
}

function showSub(id) { document.querySelectorAll('.sub').forEach(e => e.classList.remove('active')); document.getElementById(id).classList.add('active'); }
function switchTab(id, b) { document.querySelectorAll('.tab').forEach(e => e.classList.remove('active')); document.querySelectorAll('nav button').forEach(e => e.classList.remove('active')); document.getElementById('tab-' + id).classList.add('active'); b.classList.add('active'); }
