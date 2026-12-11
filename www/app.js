const surahNames=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
let mushafPages={};
let currentPage=parseInt(localStorage.getItem('wirdPage'))||1;

function renderSurahs(){
  const g=document.getElementById('surah-grid');
  if(!g)return;
  g.innerHTML="";
  surahNames.forEach((n,i)=>{
    const c=document.createElement('div');
    c.className="surah-card";
    c.innerHTML=`<span class="surah-num">${i+1}</span><strong>سورة ${n}</strong>`;
    c.onclick=()=>openSurah(n);
    g.appendChild(c);
  });
}
renderSurahs();

fetch('quran_pages.json').then(r=>r.json()).then(d=>{mushafPages=d;updateWird()}).catch(()=>{});

function openSurah(n){
  const keys=Object.keys(mushafPages);
  if(!keys.length)return;
  const found=keys.find(p=>mushafPages[p].some(v=>v.surah.includes(n)));
  openMushafPage(found?parseInt(found):1);
}

function openMushafPage(p){
  const total=Object.keys(mushafPages).length||604;
  if(!Object.keys(mushafPages).length)return;
  currentPage=Math.max(1,Math.min(p,total));
  document.getElementById('surah-list-view').style.display='none';
  document.getElementById('surah-reader-view').style.display='block';
  const d=mushafPages[currentPage];
  document.getElementById('page-indicator').innerText=`صفحة ${currentPage} من ${total} — ${d[0].surah}`;
  let h="";
  d.forEach(v=>{
    if(v.first)h+=`<div class="surah-banner">﷽<br>${v.surah}</div>`;
    h+=`${v.text} <span class="ayah-num">﴿${v.num}﴾</span> `;
  });
  document.getElementById('quran-display').innerHTML=h;
  window.scrollTo(0,0);
}

function saveWird(){
  localStorage.setItem('wirdPage',currentPage);
  updateWird();
  alert("تم حفظ صفحة "+currentPage+" كورد يومي ✓");
}

function updateWird(){
  const e=document.getElementById('wird-status');
  if(e)e.innerText="علامة الورد اليومي: صفحة "+currentPage;
}
updateWird();

function backToSurahs(){
  document.getElementById('surah-reader-view').style.display='none';
  document.getElementById('surah-list-view').style.display='block';
}

function renderHisn(list){
  const c=document.getElementById('hisn-list');
  if(!c||typeof hisnBook==='undefined')return;
  c.innerHTML="";
  list.forEach((ch,i)=>{
    const d=document.createElement('div');
    d.className="surah-card";
    d.style.marginBottom="8px";
    d.innerHTML=`<span class="surah-num">${i+1}</span><strong>${ch.title}</strong>`;
    d.onclick=()=>openHisn(ch);
    c.appendChild(d);
  });
}

function filterHisn(q){
  if(typeof hisnBook==='undefined')return;
  renderHisn(hisnBook.filter(c=>c.title.includes(q.trim())));
}

function openHisn(ch){
  const c=document.getElementById('hisn-list');
  c.innerHTML=`<button class="btn btn-dark" onclick="renderHisn(hisnBook)">➡️ رجوع لأبواب حصن المسلم</button><h3 style="margin-top:8px">${ch.title}</h3>`;
  ch.items.forEach(x=>{
    const b=document.createElement('div');
    b.className="dhikr-box";
    b.innerHTML=`<p>${x.text}</p><button class="dhikr-btn" onclick="decD(this)">التكرار المتبقي: ${x.count}</button>`;
    c.appendChild(b);
  });
}

function decD(b){
  let n=parseInt(b.innerText.replace(/\D/g,''));
  if(n>1)b.innerText="التكرار المتبقي: "+(n-1);
  else{b.innerText="تم بحمد الله ✓";b.style.background="#9ece6a";}
}
if(typeof hisnBook!=='undefined')renderHisn(hisnBook);

const nawafil=[
  {id:1,n:"سنة الفجر القبلية",d:"ركعتان قبل الفجر"},
  {id:2,n:"صلاة الضحى",d:"من ركعتين إلى 8 ركعات"},
  {id:3,n:"السنن الرواتب للظهر",d:"4 قبلها و2 بعدها"},
  {id:4,n:"سنة المغرب البعدية",d:"ركعتان بعد المغرب"},
  {id:5,n:"سنة العشاء البعدية",d:"ركعتان بعد العشاء"},
  {id:6,n:"قيام الليل والوتر",d:"مثنى مثنى وتُختم بركعة"}
];

function renderNawafil(){
  const c=document.getElementById('nawafil-cards-list');
  if(!c)return;
  let ok=0;
  c.innerHTML=nawafil.map(x=>{
    const d=localStorage.getItem('naf_'+x.id)==='true';
    if(d)ok++;
    return`<div class="nafila-card ${d?'done':''}" onclick="togNaf(${x.id})"><div><strong>${x.n}</strong><br><span class="nafila-badge">${x.d}</span></div><span>${d?'✅':'⬜'}</span></div>`;
  }).join('');
  const p=Math.round((ok/nawafil.length)*100);
  document.getElementById('nafila-progress-fill').style.width=p+'%';
  document.getElementById('nafila-progress-text').innerText=`إنجازك اليوم: ${ok} من ${nawafil.length} (${p}%)`;
}

function togNaf(id){
  localStorage.setItem('naf_'+id,!(localStorage.getItem('naf_'+id)==='true'));
  renderNawafil();
}
renderNawafil();

let todayPrayers={};
function getLocationAndPrayers(){
  document.getElementById('loc-status').innerText="جاري تحديد الموقع...";
  navigator.geolocation.getCurrentPosition(p=>{
    localStorage.setItem('lat',p.coords.latitude);
    localStorage.setItem('lng',p.coords.longitude);
    calcP(p.coords.latitude,p.coords.longitude);
  },()=>calcP(30.0444,31.2357));
}

function calcP(lat,lng){
  if(typeof adhan==='undefined')return;
  const pt=new adhan.PrayerTimes(new adhan.Coordinates(lat,lng),new Date(),adhan.CalculationMethod.Egyptian());
  const f=d=>d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
  const f24=d=>d.getHours().toString().padStart(2,'0')+":"+d.getMinutes().toString().padStart(2,'0');
  todayPrayers={Fajr:f24(pt.fajr),Dhuhr:f24(pt.dhuhr),Asr:f24(pt.asr),Maghrib:f24(pt.maghrib),Isha:f24(pt.isha)};
  document.getElementById('loc-status').innerText="تم ضبط المواقيت حسب موقعك ✓";
  document.getElementById('prayer-times-list').innerHTML=`<div class="prayer-row"><span>الفجر</span><strong>${f(pt.fajr)}</strong></div><div class="prayer-row"><span>الظهر</span><strong>${f(pt.dhuhr)}</strong></div><div class="prayer-row"><span>العصر</span><strong>${f(pt.asr)}</strong></div><div class="prayer-row"><span>المغرب</span><strong>${f(pt.maghrib)}</strong></div><div class="prayer-row"><span>العشاء</span><strong>${f(pt.isha)}</strong></div>`;
}
if(localStorage.getItem('lat'))calcP(parseFloat(localStorage.getItem('lat')),parseFloat(localStorage.getItem('lng')));

const adhanPlayer = new Audio('adhan.mp3');
function toggleAdhanAudio(){
  if(!adhanPlayer.paused){
    adhanPlayer.pause();
    adhanPlayer.currentTime = 0;
    return;
  }
  adhanPlayer.play().catch(() => {
    if('speechSynthesis' in window){
      const msg = new SpeechSynthesisUtterance("الله أكبر، الله أكبر، حان الآن موعد الأذان");
      msg.lang = "ar-SA";
      window.speechSynthesis.speak(msg);
    }
  });
}

setInterval(()=>{
  const n=new Date(),c=n.getHours().toString().padStart(2,'0')+":"+n.getMinutes().toString().padStart(2,'0');
  if(Object.values(todayPrayers).includes(c)&&n.getSeconds()===0){
    toggleAdhanAudio();
    alert("حان الآن موعد الأذان!");
  }
},1000);

let cnt=parseInt(localStorage.getItem('tc'))||0;
const tEl=document.getElementById('tasbih-count');
if(tEl)tEl.innerText=cnt;

function changeDhikr(){
  const s=document.getElementById('dhikr-select');
  document.getElementById('current-dhikr-text').innerText=s.value;
  resetTasbih();
}

function addTasbih(){
  cnt++;
  document.getElementById('tasbih-count').innerText=cnt;
  localStorage.setItem('tc',cnt);
  if(navigator.vibrate)navigator.vibrate(30);
}

function resetTasbih(){
  cnt=0;
  document.getElementById('tasbih-count').innerText=cnt;
  localStorage.setItem('tc',cnt);
}

function calcZakat(){
  let a=parseFloat(document.getElementById('zakat-amount').value);
  document.getElementById('zakat-result').innerText=a>0?"الزكاة الواجبة: "+(a*.025).toFixed(2):"";
}

function saveChecks(p,m){
  for(let i=1;i<=m;i++){
    const e=document.getElementById(p+'-'+i);
    if(e)localStorage.setItem(p+i,e.checked);
  }
}

let tInt,tLeft=45,isRest=false;
function startTimer(sec){
  if(sec){tLeft=sec;isRest=(sec===15)}
  clearInterval(tInt);
  document.getElementById('timer-mode').innerText=isRest?"⏳ وقت الراحة والاستشفاء":"🔥 وقت التمرين الفعلي";
  tInt=setInterval(()=>{
    if(tLeft<=0){
      clearInterval(tInt);
      document.getElementById('workout-timer').innerText="أحسنت! ✓";
      if(navigator.vibrate)navigator.vibrate([200,100,200]);
      return;
    }
    tLeft--;
    document.getElementById('workout-timer').innerText="00:"+(tLeft<10?"0"+tLeft:tLeft);
  },1000);
}

function resetTimer(){
  clearInterval(tInt);
  tLeft=45;
  isRest=false;
  document.getElementById('timer-mode').innerText="جاهز للتمرين";
  document.getElementById('workout-timer').innerText="00:45";
}

function saveHabit(){
  let q=document.getElementById('quit-date').value,c=parseFloat(document.getElementById('daily-cost').value)||0;
  if(!q)return;
  let d=Math.max(0,Math.floor((new Date()-new Date(q))/864e5));
  document.getElementById('clean-days').innerText=d;
  document.getElementById('saved-money').innerText=(d*c).toFixed(0);
}

function showSub(id){
  document.querySelectorAll('.sub').forEach(e=>e.classList.remove('active'));
  const t=document.getElementById(id);
  if(t)t.classList.add('active');
}

function switchTab(id,b){
  document.querySelectorAll('.tab').forEach(e=>e.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(e=>e.classList.remove('active'));
  const t=document.getElementById('tab-'+id);
