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
