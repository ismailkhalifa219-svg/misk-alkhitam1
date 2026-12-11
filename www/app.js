const surahNames=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let mushafPages=[];let currentPage=parseInt(localStorage.getItem('wirdPage'))||1;
function buildMushaf(q){let v=[];q.forEach(s=>s.verses.forEach(x=>v.push({surah:s.name,num:x.id,text:x.text,first:x.id===1})));const p=Math.ceil(v.length/604);mushafPages=[];for(let i=0;i<v.length;i+=p)mushafPages.push(v.slice(i,i+p));updateWird()}
function renderSurahs(){const g=document.getElementById('surah-grid');if(!g)return;g.innerHTML="";surahNames.forEach((n,i)=>{const c=document.createElement('div');c.className="surah-card";c.innerHTML=`<span class="surah-num">${i+1}</span><strong>سورة ${n}</strong>`;c.onclick=()=>openSurah(n);g.appendChild(c)})}
renderSurahs();
fetch('quran.json').then(r=>r.json()).then(d=>buildMushaf(d)).catch(()=>{});
function openSurah(n){if(!mushafPages.length)return;const i=mushafPages.findIndex(p=>p.some(v=>v.surah===n));openMushafPage(i>=0?i+1:1)}
function openMushafPage(p){if(!mushafPages.length)return;currentPage=Math.max(1,Math.min(p,mushafPages.length));document.getElementById('surah-list-view').style.display='none';document.getElementById('surah-reader-view').style.display='block';const d=mushafPages[currentPage-1];document.getElementById('page-indicator').innerText=`صفحة ${currentPage} من ${mushafPages.length} — سورة ${d[0].surah}`;let h="";d.forEach(v=>{if(v.first)h+=`<div class="surah-banner">﷽<br>سورة ${v.surah}</div>`;h+=`${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `});document.getElementById('quran-display').innerHTML=h;window.scrollTo(0,0)}
function saveWird(){localStorage.setItem('wirdPage',currentPage);updateWird();alert("تم حفظ صفحة "+currentPage+" كورد يومي ✓")}
function updateWird(){const e=document.getElementById('wird-status');if(e)e.innerText="علامة الورد اليومي: صفحة "+currentPage}
updateWird();
function backToSurahs(){document.getElementById('surah-reader-view').style.display='none';document.getElementById('surah-list-view').style.display='block'}

let hisnBook=[];
fetch('hisn.json').then(r=>r.json()).then(d=>{hisnBook=Array.isArray(d)?d:Object.keys(d).map((k,i)=>({ID:i+1,TITLE:k,TEXT:d[k]}));renderHisn(hisnBook)}).catch(()=>{});
function renderHisn(list){const c=document.getElementById('hisn-list');if(!c)return;c.innerHTML="";list.forEach((ch,i)=>{const t=ch.TITLE||ch.title||`باب ${i+1}`,items=ch.TEXT||ch.array||[];const d=document.createElement('div');d.className="surah-card";d.style.marginBottom="8px";d.innerHTML=`<span class="surah-num">${i+1}</span><strong>${t}</strong>`;d.onclick=()=>openHisn(t,items);c.appendChild(d)})}
function filterHisn(q){renderHisn(hisnBook.filter(c=>(c.TITLE||c.title||"").includes(q.trim())))}
function openHisn(t,items){const c=document.getElementById('hisn-list');c.innerHTML=`<button class="btn btn-dark" onclick="renderHisn(hisnBook)">➡️ رجوع للأبواب</button><h3 style="margin-top:8px">${t}</h3>`;items.forEach(x=>{const txt=x.ARABIC_TEXT||x.text||"",rep=parseInt(x.REPEAT||x.count)||1;const b=document.createElement('div');b.className="dhikr-box";b.innerHTML=`<p>${txt}</p><button class="dhikr-btn" onclick="decD(this)">التكرار: ${rep}</button>`;c.appendChild(b)})}
function decD(b){let n=parseInt(b.innerText.replace(/\D/g,''));if(n>1)b.innerText="التكرار: "+(n-1);else{b.innerText="تم ✓";b.style.background="#9ece6a"}}

const nawafil=[{id:1,n:"سنة الفجر القبلية",d:"ركعتان قبل الفجر"},{id:2,n:"صلاة الضحى",d:"من ركعتين إلى 8 ركعات"},{id:3,n:"السنن الرواتب للظهر",d:"4 قبلها و2 بعدها"},{id:4,n:"سنة المغرب البعدية",d:"ركعتان بعد المغرب"},{id:5,n:"سنة العشاء البعدية",d:"ركعتان بعد العشاء"},{id:6,n:"قيام الليل والوتر",d:"مثنى مثنى وتُختم بركعة"}];
function renderNawafil(){const c=document.getElementById('nawafil-cards-list');if(!c)return;let ok=0;c.innerHTML=nawafil.map(x=>{const d=localStorage.getItem('naf_'+x.id)==='true';if(d)ok++;return`<div class="nafila-card ${d?'done':''}" onclick="togNaf(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d?'✅':'⬜'}</span></div>`}).join('');const p=Math.round((ok/nawafil.length)*100);document.getElementById('nafila-progress-fill').style.width=p+'%';document.getElementById('nafila-progress-text').innerText=`إنجازك اليوم: ${ok} من ${nawafil.length} (${p}%)`}
function togNaf(id){localStorage.setItem('naf_'+id,!(localStorage.getItem('naf_'+id)==='true'));renderNawafil()}
renderNawafil();

function getLocationAndPrayers(){document.getElementById('loc-status').innerText="جاري تحديد الموقع...";navigator.geolocation.getCurrentPosition(p=>calcP(p.coords.latitude,p.coords.longitude),()=>calcP(30.0444,31.2357))}
function calcP(lat,lng){if(typeof adhan==='undefined')return;const pt=new adhan.PrayerTimes(new adhan.Coordinates(lat,lng),new Date(),adhan.CalculationMethod.Egyptian());const f=d=>d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});document.getElementById('loc-status').innerText="تم ضبط المواقيت ✓";document.getElementById('prayer-times-list').innerHTML=`<div class="prayer-row"><span>الفجر</span><strong>${f(pt.fajr)}</strong></div><div class="prayer-row"><span>الظهر</span><strong>${f(pt.dhuhr)}</strong></div><div class="prayer-row"><span>العصر</span><strong>${f(pt.asr)}</strong></div><div class="prayer-row"><span>المغرب</span><strong>${f(pt.maghrib)}</strong></div><div class="prayer-row"><span>العشاء</span><strong>${f(pt.isha)}</strong></div>`}
function playAdhanChime(){const ctx=new(window.AudioContext||window.webkitAudioContext)(),o=ctx.createOscillator();o.frequency.setValueAtTime(523.25,ctx.currentTime);o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.8)}

let cnt=parseInt(localStorage.getItem('tc'))||0;document.getElementById('tasbih-count').innerText=cnt;
function addTasbih(){cnt++;document.getElementById('tasbih-count').innerText=cnt;localStorage.setItem('tc',cnt)}
function resetTasbih(){cnt=0;document.getElementById('tasbih-count').innerText=cnt;localStorage.setItem('tc',cnt)}
function calcZakat(){let a=parseFloat(document.getElementById('zakat-amount').value);document.getElementById('zakat-result').innerText=a>0?"الزكاة الواجبة: "+(a*.025).toFixed(2):""}
function saveChecks(p,m){for(let i=1;i<=m;i++){const e=document.getElementById(p+'-'+i);if(e)localStorage.setItem(p+i,e.checked)}}

let tInt,tLeft=45;
function startTimer(){clearInterval(tInt);tInt=setInterval(()=>{if(tLeft<=0){clearInterval(tInt);document.getElementById('workout-timer').innerText="أحسنت! ✓";return}tLeft--;document.getElementById('workout-timer').innerText="00:"+(tLeft<10?"0"+tLeft:tLeft)},1000)}
function resetTimer(){clearInterval(tInt);tLeft=45;document.getElementById('workout-timer').innerText="00:45"}

function saveHabit(){let q=document.getElementById('quit-date').value,c=parseFloat(document.getElementById('daily-cost').value)||0;if(!q)return;let d=Math.max(0,Math.floor((new Date()-new Date(q))/864e5));document.getElementById('clean-days').innerText=d;document.getElementById('saved-money').innerText=(d*c).toFixed(0)}
function showSub(id){document.querySelectorAll('.sub').forEach(e=>e.classList.remove('active'));const t=document.getElementById(id);if(t)t.classList.add('active')}
function switchTab(id,b){document.querySelectorAll('.tab').forEach(e=>e.classList.remove('active'));document.querySelectorAll('nav button').forEach(e=>e.classList.remove('active'));const t=document.getElementById('tab-'+id);if(t)t.classList.add('active');if(b)b.classList.add('active')}
