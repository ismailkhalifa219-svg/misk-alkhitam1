const CapPrefs = window.Capacitor?.Plugins?.Preferences; // 1
const CapNotif = window.Capacitor?.Plugins?.LocalNotifications; // 2
async function setData(key, val) { const s = String(val); localStorage.setItem(key, s); if (CapPrefs) { try { await CapPrefs.set({ key, value: s }); } catch (e) {} } } // 3
async function getData(key) { if (CapPrefs) { try { const r = await CapPrefs.get({ key }); if (r && r.value !== null) { localStorage.setItem(key, r.value); return r.value; } } catch (e) {} } return localStorage.getItem(key); } // 4
const surahNames = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"]; // 5
let mushafPages = {}; // 6
let currentPage = parseInt(localStorage.getItem("wirdPage"), 10) || 1; // 7
function renderSurahs() { const g = document.getElementById("surah-grid"); if (!g) return; g.innerHTML = ""; surahNames.forEach((n, i) => { const c = document.createElement("div"); c.className = "surah-card"; c.innerHTML = `<span class="surah-num">${i + 1}</span><strong>سورة ${n}</strong>`; c.onclick = () => openSurah(n); g.appendChild(c); }); } // 8
fetch("quran_pages.json").then(r => r.json()).then(d => { mushafPages = d; updateWird(); }).catch(() => {}); // 9
function openSurah(n) { const k = Object.keys(mushafPages); if (!k.length) return; const f = k.find(p => mushafPages[p].some(v => v.surah.includes(n))); openMushafPage(f ? parseInt(f, 10) : 1); } // 10
function openMushafPage(p) { const k = Object.keys(mushafPages); if (!k.length) return; const t = k.length; currentPage = Math.max(1, Math.min(parseInt(p, 10) || 1, t)); document.getElementById("surah-list-view").style.display = "none"; document.getElementById("surah-reader-view").style.display = "block"; const d = mushafPages[currentPage]; document.getElementById("page-indicator").innerText = `صفحة ${currentPage} من ${t} — ${d[0].surah}`; let h = ""; d.forEach(v => { if (v.first) h += `<div class="surah-banner">﷽<br>${v.surah}</div>`; h += `${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `; }); document.getElementById("quran-display").innerHTML = h; window.scrollTo(0, 0); } // 11
async function saveWird() { await setData("wirdPage", currentPage); updateWird(); alert("تم حفظ صفحة " + currentPage + " كورد يومي في ذاكرة الهاتف ✓"); } // 12
function updateWird() { const e = document.getElementById("wird-status"); if (e) e.innerText = "علامة الورد اليومي: صفحة " + currentPage; } // 13
function backToSurahs() { document.getElementById("surah-reader-view").style.display = "none"; document.getElementById("surah-list-view").style.display = "block"; } // 14
const defaultHisn = [ // 15
  { title: "أذكار الصباح", items: [{ text: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ.", count: 1 }, { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: 1 }, { text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 }] }, // 16
  { title: "أذكار المساء", items: [{ text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.", count: 1 }, { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.", count: 1 }, { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 }] }, // 17
  { title: "أذكار النوم والاستيقاظ", items: [{ text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 }, { text: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.", count: 1 }] }, // 18
  { title: "سيد الاستغفار وأذكار بعد الصلاة", items: [{ text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.", count: 1 }, { text: "أَسْتَغْفِرُ اللَّهَ (ثلاثاً)، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.", count: 1 }] } // 19
]; // 20
let loadedHisn = []; // 21
function normalizeHisn(raw) { const arr = Array.isArray(raw) ? raw : Object.values(raw || {}).find(Array.isArray) || []; return arr.map((ch, i) => { const rawItems = Array.isArray(ch?.TEXT) ? ch.TEXT : (Array.isArray(ch?.items) ? ch.items : (ch?.TEXT ? [ch.TEXT] : (ch?.items ? [ch.items] : []))); const items = rawItems.map(x => typeof x === "string" ? { text: x, count: 1 } : { text: x?.ARABIC_TEXT || x?.text || x?.zekr || x?.content || Object.values(x || {}).find(v => typeof v === "string" && v.trim().length > 2) || "", count: Number(x?.REPEAT ?? x?.count ?? x?.repeat ?? 1) || 1 }).filter(x => x.text); return { title: ch?.TITLE || ch?.title || ch?.category || ch?.name || ("باب " + (i + 1)), items }; }); } // 22
function loadHisnFile() { if (typeof hisnBook !== "undefined" && Array.isArray(hisnBook) && hisnBook.length) { loadedHisn = normalizeHisn(hisnBook); renderHisn(loadedHisn); return; } fetch("hisn.json").then(r => r.json()).then(d => { const n = normalizeHisn(d); if (n.length) { loadedHisn = n; renderHisn(loadedHisn); } }).catch(() => {}); } // 23
function getHisnData() { if (typeof hisnBook !== "undefined" && Array.isArray(hisnBook) && hisnBook.length) return normalizeHisn(hisnBook); return loadedHisn.length ? loadedHisn : defaultHisn; } // 24
function renderHisn(list) { const c = document.getElementById("hisn-list"); if (!c) return; const data = Array.isArray(list) ? list : getHisnData(); c.innerHTML = ""; data.forEach((ch, i) => { const d = document.createElement("div"); d.className = "surah-card"; d.style.marginBottom = "8px"; d.innerHTML = `<span class="surah-num">${i + 1}</span><strong>${ch.title}</strong>`; d.onclick = () => openHisn(ch); c.appendChild(d); }); } // 25
function filterHisn(q) { const term = String(q || "").trim(); renderHisn(getHisnData().filter(ch => ch.title.includes(term))); } // 26
function openHisn(ch) { const c = document.getElementById("hisn-list"); if (!c) return; c.innerHTML = `<button class="btn btn-dark" onclick="renderHisn()">➡️ رجوع لأبواب حصن المسلم</button><h3 style="margin-top:8px">${ch.title}</h3>`; ch.items.forEach(x => { const b = document.createElement("div"); b.className = "dhikr-box"; b.innerHTML = `<p>${x.text}</p><button class="dhikr-btn" onclick="decD(this)">التكرار المتبقي: ${x.count}</button>`; c.appendChild(b); }); } // 27
function decD(b) { const n = parseInt(b.innerText.replace(/\D/g, ""), 10); if (n > 1) b.innerText = "التكرار المتبقي: " + (n - 1); else { b.innerText = "تم بحمد الله ✓"; b.style.background = "#9ece6a"; } } // 28
const BUILTIN_SVG = { hands: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="28" fill="#1a1b26" stroke="#e0af68" stroke-width="2"/><path d="M22 42V24a3 3 0 0 1 6 0v10m0-12a3 3 0 0 1 6 0v12m0-10a3 3 0 0 1 6 0v18c0 6-4 10-10 10h-4c-5 0-8-4-8-9v-7a3 3 0 0 1 4 0" fill="none" stroke="#7aa2f7" stroke-width="2.5" stroke-linecap="round"/></svg>`, face: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="22" fill="none" stroke="#e0af68" stroke-width="2.5"/><path d="M24 27h2m12 0h2M25 38c3 4 11 4 14 0" stroke="#7aa2f7" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M16 20c3-4 6 0 6 0m20 0c3-4 6 0 6 0" stroke="#9ece6a" stroke-width="2"/></svg>`, arm: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M14 44l16-16 20 8" fill="none" stroke="#e0af68" stroke-width="4" stroke-linecap="round"/><path d="M24 22c2 3 6 3 8 0m4 4c2 3 6 3 8 0" stroke="#7aa2f7" stroke-width="2" fill="none"/></svg>`, head: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="34" r="18" fill="none" stroke="#e0af68" stroke-width="2.5"/><path d="M16 22c8-8 24-8 32 0" fill="none" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round"/></svg>`, foot: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M26 14v24c0 4-8 6-8 10s6 4 16 4h10c4 0 6-3 4-6l-8-8V14" fill="none" stroke="#e0af68" stroke-width="2.5" stroke-linecap="round"/></svg>`, qiyam: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="12" r="5" fill="#e0af68"/><path d="M32 19v22m0-16l-8 8 8 2m0-10l8 8-8 2m0 14l-5 15m5-15l5 15" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`, ruku: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="46" cy="24" r="5" fill="#e0af68"/><path d="M22 24h18m-18 0v28m14-28l-2 16" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`, sujud: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="48" cy="46" r="4.5" fill="#e0af68"/><path d="M16 48l10-14 16 12h6m-22-12l-6 14" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/><line x1="10" y1="52" x2="54" y2="52" stroke="#9ece6a" stroke-width="2"/></svg>`, julus: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="30" cy="16" r="5" fill="#e0af68"/><path d="M30 23v18h14m-14 0l-8 9h20" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`, pushup: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="48" cy="26" r="4.5" fill="#9ece6a"/><path d="M12 44l30-14m0 0v16" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round"/><line x1="8" y1="48" x2="56" y2="48" stroke="#e0af68" stroke-width="2"/></svg>`, squat: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="16" r="5" fill="#9ece6a"/><path d="M32 23v12l-10 6 4 12m6-18l10 6-4 12m-6-26h12" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`, plank: `<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="50" cy="34" r="4.5" fill="#9ece6a"/><path d="M12 42l32-6m0 0v8h6" stroke="#7aa2f7" stroke-width="3" stroke-linecap="round" fill="none"/><line x1="8" y1="46" x2="56" y2="46" stroke="#e0af68" stroke-width="2"/></svg>` }; // 29
function getIcon(name) { const src = window.svgIcons || (typeof svgIcons !== "undefined" ? svgIcons : null) || BUILTIN_SVG; return src[name] || BUILTIN_SVG[name] || ""; } // 30
const wuduSteps = [ // 31
  { t: "1. النية والتسمية", d: "استحضار النية بالقلب ثم قول: بسم الله.", icon: "hands" }, // 32
  { t: "2. غسل الكفين", d: "غسل الكفين إلى الرسغين ثلاث مرات مع تخليل الأصابع.", icon: "hands" }, // 33
  { t: "3. المضمضة والاستنشاق", d: "المضمضة والاستنشاق باليمنى والاستنثار باليسرى ثلاث مرات.", icon: "face" }, // 34
  { t: "4. غسل الوجه", d: "من منبت شعر الرأس إلى أسفل الذقن ومن الأذن إلى الأذن ثلاث مرات.", icon: "face" }, // 35
  { t: "5. غسل اليدين إلى المرفقين", d: "غسل اليد اليمنى ثم اليسرى من أطراف الأصابع إلى المرفقين ثلاث مرات.", icon: "arm" }, // 36
  { t: "6. مسح الرأس والأذنين", d: "مسح الرأس بالماء من الأمام للخلف والعودة، ثم مسح الأذنين مرة واحدة.", icon: "head" }, // 37
  { t: "7. غسل الرجلين إلى الكعبين", d: "غسل اليمنى ثم اليسرى إلى الكعبين ثلاث مرات مع تخليل الأصابع.", icon: "foot" } // 38
]; // 39
function renderWudu() { const c = document.getElementById("wudu-visual-list"); if (!c) return; c.innerHTML = wuduSteps.map(s => `<div class="visual-card"><div class="visual-svg">${getIcon(s.icon)}</div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>دعاء بعد الوضوء:</strong> أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.</div>`; } // 40
const salahSteps = [ // 41
  { t: "1. القيام وتكبيرة الإحرام", d: "استقبال القبلة والنية ثم رفع اليدين وقول: الله أكبر.", icon: "qiyam" }, // 42
  { t: "2. القراءة", d: "دعاء الاستفتاح ثم سورة الفاتحة وما تيسر من القرآن.", icon: "qiyam" }, // 43
  { t: "3. الركوع", d: "التكبير والانحناء مع وضع اليدين على الركبتين وقول: سبحان ربي العظيم (ثلاثاً).", icon: "ruku" }, // 44
  { t: "4. الرفع من الركوع", d: "الاعتدال قائماً وقول: سمع الله لمن حمده، ربنا ولك الحمد.", icon: "qiyam" }, // 45
  { t: "5. السجود الأول والجلوس", d: "السجود على الأعضاء السبعة وقول: سبحان ربي الأعلى (ثلاثاً)، ثم الجلوس وقول: رب اغفر لي.", icon: "sujud" }, // 46
  { t: "6. السجود الثاني والتشهد والتسليم", d: "السجود مرة ثانية، ثم قراءة التشهد والصلاة الإبراهيمية والتسليم يميناً ويساراً.", icon: "julus" } // 47
]; // 48
function renderSalah() { const c = document.getElementById("salah-visual-list"); if (!c) return; c.innerHTML = salahSteps.map(s => `<div class="visual-card"><div class="visual-svg">${getIcon(s.icon)}</div><div class="visual-info"><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("") + `<div class="tashahhud-box"><strong>التشهد الكامل والصلاة الإبراهيمية:</strong><br>التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ. اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ.</div>`; } // 49
const fitnessItems = [ // 50
  { t: "تمارين الضغط (Push-ups)", d: "3 مجموعات × 10 إلى 15 تكرار لتقوية الصدر والذراعين.", icon: "pushup" }, // 51
  { t: "تمرين القرفصاء (Squats)", d: "3 مجموعات × 15 تكرار مع استقامة الظهر لتقوية الأرجل.", icon: "squat" }, // 52
  { t: "تمرين البلانك (Plank)", d: "3 جولات × 30 إلى 45 ثانية لثبات عضلات البطن والظهر.", icon: "plank" }, // 53
  { t: "المشي السريع والإطالة", d: "20 إلى 30 دقيقة يومياً مع إطالة هادئة بعد التمرين.", icon: "squat" } // 54
]; // 55
function renderFitness() { const c = document.getElementById("fitness-visual-list"); if (!c) return; c.innerHTML = fitnessItems.map(x => `<div class="visual-card"><div class="visual-svg">${getIcon(x.icon)}</div><div class="visual-info"><h4>${x.t}</h4><p>${x.d}</p></div></div>`).join(""); } // 56
const nawafil = [ // 57
  { id: 1, n: "سنة الفجر القبلية", d: "ركعتان قبل الفجر" }, // 58
  { id: 2, n: "صلاة الضحى", d: "من ركعتين إلى 8 ركعات" }, // 59
  { id: 3, n: "السنن الرواتب للظهر", d: "4 قبلها و2 بعدها" }, // 60
  { id: 4, n: "سنة المغرب البعدية", d: "ركعتان بعد المغرب" }, // 61
  { id: 5, n: "سنة العشاء البعدية", d: "ركعتان بعد العشاء" }, // 62
  { id: 6, n: "قيام الليل والوتر", d: "مثنى مثنى وتُختم بركعة" } // 63
]; // 64
async function renderNawafil() { const c = document.getElementById("nawafil-cards-list"); if (!c) return; let ok = 0; let html = ""; for (const x of nawafil) { const d = (await getData("naf_" + x.id)) === "true"; if (d) ok++; html += `<div class="nafila-card ${d ? "done" : ""}" onclick="togNaf(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? "✅" : "⬜"}</span></div>`; } c.innerHTML = html; const p = Math.round((ok / nawafil.length) * 100); const fill = document.getElementById("nafila-progress-fill"); const txt = document.getElementById("nafila-progress-text"); if (fill) fill.style.width = p + "%"; if (txt) txt.innerText = `إنجازك اليوم: ${ok} من ${nawafil.length} (${p}%)`; } // 65
async function togNaf(id) { const cur = await getData("naf_" + id); await setData("naf_" + id, !(cur === "true")); renderNawafil(); } // 66
let todayPrayers = {}; // 67
let prayerDateObjs = {}; // 68
async function getLocationAndPrayers() { const st = document.getElementById("loc-status"); if (st) st.innerText = "جاري تحديد الموقع..."; navigator.geolocation.getCurrentPosition(async p => { await setData("lat", p.coords.latitude); await setData("lng", p.coords.longitude); calcP(p.coords.latitude, p.coords.longitude); calcQibla(false); scheduleAllNotifications(); }, () => { calcP(30.0444, 31.2357); calcQibla(false); scheduleAllNotifications(); }); } // 69
function calcP(lat, lng) { const now = new Date(); let fajr, dhuhr, asr, maghrib, isha; if (typeof adhan !== "undefined") { const pt = new adhan.PrayerTimes(new adhan.Coordinates(lat, lng), now, adhan.CalculationMethod.Egyptian()); fajr = pt.fajr; dhuhr = pt.dhuhr; asr = pt.asr; maghrib = pt.maghrib; isha = pt.isha; } else { const mk = (h, m) => new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0); fajr = mk(5, 10); dhuhr = mk(12, 0); asr = mk(14, 45); maghrib = mk(17, 5); isha = mk(18, 25); } const f = d => d.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }); const f24 = d => d.getHours().toString().padStart(2, "0") + ":" + d.getMinutes().toString().padStart(2, "0"); todayPrayers = { Fajr: f24(fajr), Dhuhr: f24(dhuhr), Asr: f24(asr), Maghrib: f24(maghrib), Isha: f24(isha) }; prayerDateObjs = { "الفجر": fajr, "الظهر": dhuhr, "العصر": asr, "المغرب": maghrib, "العشاء": isha }; const st = document.getElementById("loc-status"); if (st) st.innerText = "تم ضبط المواقيت حسب موقعك ✓"; const list = document.getElementById("prayer-times-list"); if (list) list.innerHTML = `<div class="prayer-row"><span>الفجر</span><strong>${f(fajr)}</strong></div><div class="prayer-row"><span>الظهر</span><strong>${f(dhuhr)}</strong></div><div class="prayer-row"><span>العصر</span><strong>${f(asr)}</strong></div><div class="prayer-row"><span>المغرب</span><strong>${f(maghrib)}</strong></div><div class="prayer-row"><span>العشاء</span><strong>${f(isha)}</strong></div>`; updateRamadanCountdown(); } // 70
const quitMotivations = [ // 71
  "أنت أقوى من أي رغبة عابرة، استمر في طريق التعافي!",
  "رئتاك وقلبك يشكراك على كل ساعة تمر بدون تدخين.",
  "تذكر هدفك: صحة أفضل، نفس أطول، ومال مُدّخر في جيبك.",
  "الرغبة في التدخين تستمر دقائق قليلة فقط وتزول.. تنفس بعمق وقاوم!",
  "كل ساعة تمر تزيد فيها مناعتك ويعود جسمك لطبيعته النقية.",
  "فخورون بإرادتك القوية، لا تتراجع بعد كل هذا الإنجاز!",
  "اشرب كوباً من الماء البارد الآن، سيساعدك على تخطي اللحظة بنجاح.",
  "أنت تبني نسخة أقوى وأصح من نفسك مع كل يوم يمر.",
  "الحرية الحقيقية هي ألا تتحكم فيك سيجارة.. واصل صمودك!",
  "استعن بالله وجدد نيتك في الحفاظ على صحتك التي هي أمانة.",
  "مستوى الأكسجين في دمك يتحسن الآن وطاقتك تتجدد باستمرار.",
  "خطوة بخطوة تصل إلى التعافي الكامل.. استمر يا بطل!"
]; // 72
async function ensureNotificationChannels() { // 73
  if (!CapNotif || typeof CapNotif.createChannel !== "function") return;
  try {
    await CapNotif.createChannel({
      id: "adhan_channel",
      name: "إشعارات الأذان والصلوات",
      description: "تنبيهات مواقيت الصلاة بصوت الأذان",
      importance: 5,
      visibility: 1,
      sound: "adhan",
      vibration: true
    });
    await CapNotif.createChannel({
      id: "general_channel",
      name: "التنبيهات العامة والمتابعة",
      description: "إشعارات الورد والأذكار والتمارين وشرب الماء والتعافي",
      importance: 4,
      visibility: 1,
      vibration: true
    });
  } catch (e) {}
} // 74
async function scheduleAllNotifications() { // 75
  const statusEl = document.getElementById("notif-status");
  const parseT = (id, def) => {
    const v = document.getElementById(id)?.value || def;
    const [h, m] = v.split(":").map(Number);
    return { raw: v, hour: Number.isFinite(h) ? h : 8, minute: Number.isFinite(m) ? m : 0 };
  };
  const wirdT = parseT("notif-wird-time", "20:00");
  const mornT = parseT("notif-morning-time", "07:00");
  const eveT = parseT("notif-evening-time", "17:30");
  const workT = parseT("notif-workout-time", "18:30");
  await setData("notif_wird", wirdT.raw);
  await setData("notif_morning", mornT.raw);
  await setData("notif_evening", eveT.raw);
  await setData("notif_workout", workT.raw);
  if (!CapNotif) {
    if (statusEl) statusEl.innerText = "تم حفظ المواعيد وضبط التنبيهات بنجاح ✓";
    return;
  }
  try {
    await CapNotif.requestPermissions();
    await ensureNotificationChannels();
    const pending = await CapNotif.getPending();
    if (pending?.notifications?.length) {
      await CapNotif.cancel({ notifications: pending.notifications.map(n => ({ id: n.id })) });
    }
    const now = new Date();
    const notifs = new Array();
    let idCounter = 101;
    for (const [pName, pDate] of Object.entries(prayerDateObjs)) {
      if (pDate > now) {
        notifs.push({
          id: idCounter++,
          title: `🕌 حان الآن موعد صلاة ${pName}`,
          body: "حي على الصلاة، حي على الفلاح - تطبيق مسك الختام",
          channelId: "adhan_channel",
          sound: "adhan",
          schedule: { at: pDate, allowWhileIdle: true }
        });
      }
    }
    notifs.push({
      id: 201,
      title: "📖 وردك اليومي من القرآن الكريم",
      body: "حان موعد قراءة وردك اليومي",
      channelId: "general_channel",
      schedule: { on: { hour: wirdT.hour, minute: wirdT.minute }, allowWhileIdle: true, repeats: true }
    });
    notifs.push({
      id: 202,
      title: "📿 أذكار الصباح",
      body: "ابدأ يومك بذكر الله وأذكار الصباح",
      channelId: "general_channel",
      schedule: { on: { hour: mornT.hour, minute: mornT.minute }, allowWhileIdle: true, repeats: true }
    });
    notifs.push({
      id: 203,
      title: "🌇 أذكار المساء",
      body: "اختم نهارك بالطمأنينة وأذكار المساء",
      channelId: "general_channel",
      schedule: { on: { hour: eveT.hour, minute: eveT.minute }, allowWhileIdle: true, repeats: true }
    });
    notifs.push({
      id: 204,
      title: "💪 وقت التمارين اليومية",
      body: "حان موعد تمرينك اليومي لصحة ونشاط أفضل",
      channelId: "general_channel",
      schedule: { on: { hour: workT.hour, minute: workT.minute }, allowWhileIdle: true, repeats: true }
    });
    for (let h = 0; h < 24; h += 3) {
      notifs.push({
        id: 300 + h,
        title: "💧 تذكير شرب الماء",
        body: "اشرب كوباً من الماء الآن للحفاظ على ترطيب جسمك",
        channelId: "general_channel",
        schedule: { on: { hour: h, minute: 0 }, allowWhileIdle: true, repeats: true }
      });
    }
    let msgIdx = 0;
    for (let h = 0; h < 24; h += 2) {
      const msg = quitMotivations[msgIdx % quitMotivations.length];
      msgIdx++;
      notifs.push({
        id: 400 + h,
        title: "🚭 رحلة التعافي من التدخين",
        body: msg,
        channelId: "general_channel",
        schedule: { on: { hour: h, minute: 0 }, allowWhileIdle: true, repeats: true }
      });
    }
    await CapNotif.schedule({ notifications: notifs });
    if (statusEl) statusEl.innerText = "تم ضبط إشعارات الأذان وجميع التنبيهات التحفيزية بنجاح ✓";
  } catch (e) {
    if (statusEl) statusEl.innerText = "تم حفظ المواعيد بنجاح ✓";
  }
} // 76
const adhanPlayer = new Audio("adhan.mp3"); // 77
function toggleAdhanAudio() { if (!adhanPlayer.paused) { adhanPlayer.pause(); adhanPlayer.currentTime = 0; return; } adhanPlayer.play().catch(() => { if ("speechSynthesis" in window) { const m = new SpeechSynthesisUtterance("الله أكبر، الله أكبر، حان الآن موعد الأذان"); m.lang = "ar-SA"; window.speechSynthesis.speak(m); } }); } // 78
const ramadanTasks = [ // 79
  { id: 1, n: "صيام اليوم إيماناً واحتساباً", d: "الإمساك عن المفطرات من الفجر للمغرب" }, // 80
  { id: 2, n: "قراءة الجزء اليومي من القرآن", d: "ختمة رمضان المباركة" }, // 81
  { id: 3, n: "صلاة التراويح والقيام", d: "في المسجد أو في البيت" }, // 82
  { id: 4, n: "إخراج صدقة اليوم", d: "ولو بشق تمرة أو إطعام صائم" }, // 83
  { id: 5, n: "الدعاء قبل الإفطار", d: "للصائم عند فطره دعوة لا تُرد" } // 84
]; // 85
async function renderRamadan() { const c = document.getElementById("ramadan-checklist"); if (!c) return; let ok = 0; let html = ""; for (const x of ramadanTasks) { const d = (await getData("ram_" + x.id)) === "true"; if (d) ok++; html += `<div class="nafila-card ${d ? "done" : ""}" onclick="togRam(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d ? "✅" : "⬜"}</span></div>`; } c.innerHTML = html; const p = Math.round((ok / ramadanTasks.length) * 100); const fill = document.getElementById("ramadan-progress-fill"); const txt = document.getElementById("ramadan-progress-text"); if (fill) fill.style.width = p + "%"; if (txt) txt.innerText = `إنجازك الرمضاني اليوم: ${ok} من ${ramadanTasks.length} (${p}%)`; } // 86
async function togRam(id) { const cur = await getData("ram_" + id); await setData("ram_" + id, !(cur === "true")); renderRamadan(); } // 87
function updateRamadanCountdown() { const labelEl = document.getElementById("ramadan-countdown-label"); const timerEl = document.getElementById("ramadan-countdown"); if (!labelEl || !timerEl || !prayerDateObjs["المغرب"]) return; const now = new Date(); let targetTime = null; let labelText = ""; if (now < prayerDateObjs["الفجر"]) { targetTime = prayerDateObjs["الفجر"]; labelText = "⏳ المتبقي على أذان الفجر (الإمساك):"; } else if (now < prayerDateObjs["المغرب"]) { targetTime = prayerDateObjs["المغرب"]; labelText = "🌅 المتبقي على أذان المغرب (الإفطار):"; } else { targetTime = new Date(prayerDateObjs["الفجر"].getTime() + 86400000); labelText = "🌙 المتبقي على فجر الغد (السحور):"; } const diff = Math.max(0, Math.floor((targetTime - now) / 1000)); labelEl.innerText = labelText; timerEl.innerText = `${Math.floor(diff / 3600).toString().padStart(2, "0")}:${Math.floor((diff % 3600) / 60).toString().padStart(2, "0")}:${(diff % 60).toString().padStart(2, "0")}`; } // 88
let cnt = 0; // 89
function changeDhikr() { document.getElementById("current-dhikr-text").innerText = document.getElementById("dhikr-select").value; resetTasbih(); } // 90
async function addTasbih() { cnt++; document.getElementById("tasbih-count").innerText = cnt; await setData("tc", cnt); if (navigator.vibrate) navigator.vibrate(30); } // 91
async function resetTasbih() { cnt = 0; document.getElementById("tasbih-count").innerText = cnt; await setData("tc", cnt); } // 92
function calcZakat() { const a = parseFloat(document.getElementById("zakat-amount").value); document.getElementById("zakat-result").innerText = a > 0 ? "الزكاة الواجبة: " + (a * 0.025).toFixed(2) : ""; } // 93
let tInt = null; // 94
let tLeft = 45; // 95
let isRest = false; // 96
function startTimer(sec) { if (sec) { tLeft = sec; isRest = sec === 15; } clearInterval(tInt); document.getElementById("timer-mode").innerText = isRest ? "⏳ وقت الراحة" : "🔥 وقت التمرين"; tInt = setInterval(() => { if (tLeft <= 0) { clearInterval(tInt); document.getElementById("workout-timer").innerText = "أحسنت! ✓"; return; } tLeft--; document.getElementById("workout-timer").innerText = `${Math.floor(tLeft / 60).toString().padStart(2, "0")}:${(tLeft % 60).toString().padStart(2, "0")}`; }, 1000); } // 97
function resetTimer() { clearInterval(tInt); tLeft = 45; document.getElementById("timer-mode").innerText = "جاهز للتمرين"; document.getElementById("workout-timer").innerText = "00:45"; } // 98
async function saveHabit() { const qDate = document.getElementById("quit-date").value; const dCost = document.getElementById("daily-cost").value || "0"; if (!qDate) { alert("يرجى اختيار تاريخ التوقف أولاً"); return; } await setData("quitDate", qDate); await setData("dailyCost", dCost); calcHabitStats(qDate, parseFloat(dCost)); scheduleAllNotifications(); const msg = document.getElementById("habit-saved-msg"); if (msg) msg.innerText = "تم حفظ البيانات وتفعيل التنبيه التحفيزي كل ساعتين ✓"; } // 99
function calcHabitStats(qDate, dCost) { if (!qDate) return; const start = new Date(qDate); const now = new Date(); start.setHours(0, 0, 0, 0); now.setHours(0, 0, 0, 0); const diffDays = Math.max(0, Math.floor((now - start) / 86400000)); document.getElementById("clean-days").innerText = diffDays; document.getElementById("saved-money").innerText = (diffDays * (dCost || 0)).toFixed(0); } // 100
let qiblaAngle = 0; // 101
let smoothHeading = null; // 102
let compassActive = false; // 103
let gotAbsoluteCompass = false; // 104
function drawCompassTicks() { const g = document.getElementById("compass-ticks"); if (!g || g.children.length) return; let html = ""; for (let deg = 0; deg < 360; deg += 15) { const isMajor = deg % 45 === 0; const y2 = isMajor ? 18 : 14; const stroke = deg === 0 ? "#f7768e" : (isMajor ? "#e0af68" : "rgba(169,177,214,0.4)"); html += `<line x1="120" y1="8" x2="120" y2="${y2}" stroke="${stroke}" stroke-width="${isMajor ? 2 : 1}" transform="rotate(${deg} 120 120)"/>`; } g.innerHTML = html; } // 105
function updateQiblaMarkerOnDial() { const marker = document.getElementById("qibla-kaaba-marker"); if (marker) marker.setAttribute("transform", `rotate(${qiblaAngle} 120 120)`); } // 106
async function calcQibla(refreshGps) { drawCompassTicks(); if (refreshGps && navigator.geolocation) { await new Promise(res => navigator.geolocation.getCurrentPosition(async p => { await setData("lat", p.coords.latitude); await setData("lng", p.coords.longitude); res(); }, () => res(), { enableHighAccuracy: true, timeout: 8000 })); } const sLat = await getData("lat"); const sLng = await getData("lng"); const latDeg = sLat ? parseFloat(sLat) : 30.0444; const lngDeg = sLng ? parseFloat(sLng) : 31.2357; if (typeof adhan !== "undefined" && typeof adhan.Qibla === "function") { qiblaAngle = (adhan.Qibla(new adhan.Coordinates(latDeg, lngDeg)) + 360) % 360; } else { const lat = latDeg * Math.PI / 180; const lng = lngDeg * Math.PI / 180; const kLat = 21.422487 * Math.PI / 180; const kLng = 39.826206 * Math.PI / 180; const dLng = kLng - lng; qiblaAngle = (Math.atan2(Math.sin(dLng), Math.cos(lat) * Math.tan(kLat) - Math.sin(lat) * Math.cos(dLng)) * 180 / Math.PI + 360) % 360; } updateQiblaMarkerOnDial(); const info = document.getElementById("qibla-info"); if (info) info.innerText = `زاوية القبلة: ${Math.round(qiblaAngle)}° من الشمال (${sLat ? "GPS" : "افتراضي"})`; } // 107
let absSensor = null; // 108a
function updateCompassUI(rawHeading) {
  compassActive = true;
  const screenAngle = window.screen?.orientation?.angle ?? window.orientation ?? 0;
  const targetHeading = (rawHeading - screenAngle + 360) % 360;
  if (smoothHeading === null) {
    smoothHeading = targetHeading;
  } else {
    let delta = targetHeading - smoothHeading;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    smoothHeading = (smoothHeading + delta * 0.25 + 360) % 360;
  }
  const dial = document.getElementById("qibla-dial");
  if (dial) dial.style.transform = `rotate(${-smoothHeading}deg)`;
  const diff = (qiblaAngle - smoothHeading + 360) % 360;
  const isAligned = diff <= 7 || diff >= 353;
  const box = document.getElementById("compass-box");
  if (box) box.classList.toggle("aligned", isAligned);
  const info = document.getElementById("qibla-info");
  if (info) {
    if (isAligned) {
      info.innerText = `أنت الآن باتجاه القبلة تماماً ✓ (${Math.round(qiblaAngle)}°)`;
    } else {
      const turnDeg = Math.round(diff <= 180 ? diff : 360 - diff);
      const turnDir = diff <= 180 ? "يميناً" : "يساراً";
      info.innerText = `القبلة: ${Math.round(qiblaAngle)}° — أدر الهاتف ${turnDeg}° ${turnDir}`;
    }
  }
} // 108b

function handleCompass(e, isAbsolute) {
  if (absSensor) return;
  if (isAbsolute && typeof e.alpha === "number" && !Number.isNaN(e.alpha)) {
    gotAbsoluteCompass = true;
  } else if (!isAbsolute && gotAbsoluteCompass) {
    return;
  }
  let rawHeading = null;
  if (typeof e.webkitCompassHeading === "number" && !Number.isNaN(e.webkitCompassHeading)) {
    rawHeading = e.webkitCompassHeading;
  } else if (typeof e.alpha === "number" && !Number.isNaN(e.alpha)) {
    rawHeading = (360 - e.alpha) % 360;
  }
  if (rawHeading !== null) updateCompassUI(rawHeading);
} // 108

const onAbsCompassEvent = e => handleCompass(e, true);
const onRelCompassEvent = e => handleCompass(e, false);
function enableQiblaCompass() {
  smoothHeading = null;
  compassActive = false;
  gotAbsoluteCompass = false;
  calcQibla(true);
  if (absSensor) { try { absSensor.stop(); } catch (e) {} absSensor = null; }
  window.removeEventListener("deviceorientationabsolute", onAbsCompassEvent, true);
  window.removeEventListener("deviceorientation", onRelCompassEvent, true);

  if ("AbsoluteOrientationSensor" in window) {
    try {
      const sensor = new AbsoluteOrientationSensor({ frequency: 30, referenceFrame: "device" });
      sensor.addEventListener("reading", () => {
        const q = sensor.quaternion;
        if (!q) return;
        const siny = 2 * (q[3] * q[2] + q[0] * q[1]);
        const cosy = 1 - 2 * (q[1] * q[1] + q[2] * q[2]);
        const yawDeg = Math.atan2(siny, cosy) * (180 / Math.PI);
        const heading = (360 - yawDeg) % 360;
        updateCompassUI(heading);
      });
      sensor.addEventListener("error", () => { absSensor = null; });
      sensor.start();
      absSensor = sensor;
    } catch (e) { absSensor = null; }
  }

  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    DeviceOrientationEvent.requestPermission().then(r => {
      if (r === "granted") window.addEventListener("deviceorientation", onRelCompassEvent, true);
    }).catch(() => {});
  } else {
    window.addEventListener("deviceorientationabsolute", onAbsCompassEvent, true);
    window.addEventListener("deviceorientation", onRelCompassEvent, true);
    setTimeout(() => {
      if (!compassActive) {
        const info = document.getElementById("qibla-info");
        if (info) info.innerText = `زاوية القبلة: ${Math.round(qiblaAngle)}° من الشمال (حرّك الهاتف على شكل 8 أو تأكد من وجود بوصلة بالهاتف)`;
      }
    }, 2000);
  }
} // 109
const waterGoal = 8; // 110
function todayWaterKey() { const d = new Date(); return "water_" + d.getFullYear() + "_" + (d.getMonth() + 1) + "_" + d.getDate(); } // 111
async function renderWater() { const raw = await getData(todayWaterKey()); const n = Math.max(0, parseInt(raw || "0", 10) || 0); const p = Math.min(100, Math.round((n / waterGoal) * 100)); const cEl = document.getElementById("water-count"); const tEl = document.getElementById("water-text"); const fEl = document.getElementById("water-fill"); if (cEl) cEl.innerText = n; if (tEl) tEl.innerText = n + " من " + waterGoal + " أكواب (" + p + "%)"; if (fEl) fEl.style.width = p + "%"; } // 112
async function changeWater(delta) { const raw = await getData(todayWaterKey()); const next = Math.max(0, (parseInt(raw || "0", 10) || 0) + delta); await setData(todayWaterKey(), next); renderWater(); } // 113
async function resetWater() { await setData(todayWaterKey(), 0); renderWater(); } // 114
function switchTab(id, btn) { document.querySelectorAll(".tab").forEach(t => t.classList.remove("active")); document.querySelectorAll("nav button").forEach(b => b.classList.remove("active")); const target = document.getElementById("tab-" + id); if (target) { target.classList.add("active"); if (!target.querySelector(".sub.active")) { const firstSub = target.querySelector(".sub"); if (firstSub) firstSub.classList.add("active"); } } if (btn) btn.classList.add("active"); window.scrollTo(0, 0); } // 115
function showSub(id) { const target = document.getElementById(id); if (!target) return; const parentTab = target.closest(".tab") || document; parentTab.querySelectorAll(".sub").forEach(s => s.classList.remove("active")); target.classList.add("active"); } // 116
setInterval(() => { const n = new Date(); const c = n.getHours().toString().padStart(2, "0") + ":" + n.getMinutes().toString().padStart(2, "0"); if (Object.values(todayPrayers).includes(c) && n.getSeconds() === 0) toggleAdhanAudio(); updateRamadanCountdown(); }, 1000); // 117
async function initAppData() { // 118
  renderSurahs(); loadHisnFile(); renderHisn(); // 119
  if (!document.getElementById("wudu-visual-list")?.children.length) renderWudu(); // 120
  if (!document.getElementById("salah-visual-list")?.children.length) renderSalah(); // 121
  if (!document.getElementById("fitness-visual-list")?.children.length) renderFitness(); // 122
  const savedPage = await getData("wirdPage"); if (savedPage) { currentPage = parseInt(savedPage, 10); updateWird(); } const savedCnt = await getData("tc"); if (savedCnt) { cnt = parseInt(savedCnt, 10); const tEl = document.getElementById("tasbih-count"); if (tEl) tEl.innerText = cnt; } const savedLat = await getData("lat"); const savedLng = await getData("lng"); calcP(savedLat ? parseFloat(savedLat) : 30.0444, savedLng ? parseFloat(savedLng) : 31.2357); const savedQuit = await getData("quitDate"); const savedCost = await getData("dailyCost"); if (savedQuit) { const qEl = document.getElementById("quit-date"); const cEl = document.getElementById("daily-cost"); if (qEl) qEl.value = savedQuit; if (cEl && savedCost) cEl.value = savedCost; calcHabitStats(savedQuit, parseFloat(savedCost || "0")); } const sw = await getData("notif_wird"); const sm = await getData("notif_morning"); const se = await getData("notif_evening"); const sk = await getData("notif_workout"); if (sw && document.getElementById("notif-wird-time")) document.getElementById("notif-wird-time").value = sw; if (sm && document.getElementById("notif-morning-time")) document.getElementById("notif-morning-time").value = sm; if (se && document.getElementById("notif-evening-time")) document.getElementById("notif-evening-time").value = se; if (sk && document.getElementById("notif-workout-time")) document.getElementById("notif-workout-time").value = sk; renderNawafil(); renderRamadan(); calcQibla(false); renderWater(); scheduleAllNotifications(); // 123
} initAppData(); // 124
