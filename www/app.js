const $ = (id) => document.getElementById(id);
const read = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const todayIso = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const state = read("misk_state_v2", { wird: 0, tasbih: 0, checks: {}, recoveryStart: todayIso() });
const save = () => write("misk_state_v2", state);

function bindGroup(btnSel, panelSel, attr, panelAttr, storeKey, fallback) {
  const btns = document.querySelectorAll(btnSel);
  const panels = document.querySelectorAll(panelSel);
  const open = (name) => {
    localStorage.setItem(storeKey, name);
    btns.forEach((b) => b.classList.toggle("active", b.getAttribute(attr) === name));
    panels.forEach((p) => { p.hidden = p.getAttribute(panelAttr) !== name; });
  };
  btns.forEach((b) => b.addEventListener("click", () => open(b.getAttribute(attr))));
  open(localStorage.getItem(storeKey) || fallback);
}

function renderChecks(listId, prefix, items) {
  const ul = $(listId);
  ul.replaceChildren(...items.map((label, i) => {
    const key = prefix + "_" + todayIso() + "_" + i;
    const li = document.createElement("li");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(state.checks[key]);
    cb.onchange = () => { state.checks[key] = cb.checked; save(); };
    const span = document.createElement("span");
    span.textContent = label;
    li.append(cb, span);
    return li;
  }));
}

function updateRecovery() {
  const start = new Date((state.recoveryStart || todayIso()) + "T00:00:00");
  const now = new Date(todayIso() + "T00:00:00");
  const days = Math.max(0, Math.floor((now - start) / 86400000));
  $("recovery-start").value = state.recoveryStart || todayIso();
  $("recovery-days").textContent = days + " يوم";
}

function init() {
  $("today-label").textContent = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  bindGroup(".nav-tab", ".tab-view", "data-tab", "id", "misk_main_tab", "tab-quran");
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.tab;
    localStorage.setItem("misk_main_tab", t);
    document.querySelectorAll(".nav-tab").forEach((x) => x.classList.toggle("active", x.dataset.tab === t));
    document.querySelectorAll(".tab-view").forEach((v) => { v.hidden = v.id !== "tab-" + t; });
  }));
  const savedMain = localStorage.getItem("misk_main_tab") || "quran";
  document.querySelectorAll(".nav-tab").forEach((x) => x.classList.toggle("active", x.dataset.tab === savedMain));
  document.querySelectorAll(".tab-view").forEach((v) => { v.hidden = v.id !== "tab-" + savedMain; });

  bindGroup(".quran-sub-btn", ".quran-sub-panel", "data-sub", "data-sub-panel", "misk_quran_sub", "quran");
  bindGroup(".health-sub-btn", ".health-sub-panel", "data-health-sub", "data-health-panel", "misk_health_sub", "workouts");

  const syncWird = () => { $("wird-pages").value = state.wird; $("wird-status").textContent = "تم حفظ " + state.wird + " صفحة."; };
  $("wird-pages").oninput = () => { state.wird = Math.max(0, Number($("wird-pages").value) || 0); save(); syncWird(); };
  $("wird-add").onclick = () => { state.wird += 1; save(); syncWird(); };
  syncWird();

  $("tasbih-count").textContent = state.tasbih;
  $("tasbih-tap").onclick = () => { state.tasbih += 1; $("tasbih-count").textContent = state.tasbih; save(); };
  $("tasbih-reset").onclick = () => { state.tasbih = 0; $("tasbih-count").textContent = 0; save(); };

  renderChecks("hisn-list", "hisn", ["آية الكرسي", "المعوذات ثلاث مرات", "سيد الاستغفار", "أذكار الصباح والمساء"]);
  renderChecks("prayers-list", "prayer", ["الفجر + سنته", "الظهر + سنته", "العصر", "المغرب + سنته", "العشاء + سنته والوتر"]);
  renderChecks("ramadan-list", "ramadan", ["صيام اليوم", "صلاة التراويح والقيام", "إفطار صائم أو صدقة", "دعاء قبل الإفطار"]);
  renderChecks("workouts-list", "workout", ["مشي 30 دقيقة", "تمارين إطالة 10 دقائق", "تمارين مقاومة خفيفة", "شرب 2 لتر ماء"]);

  $("recovery-start").onchange = () => { state.recoveryStart = $("recovery-start").value || todayIso(); save(); updateRecovery(); };
  $("recovery-reset").onclick = () => { state.recoveryStart = todayIso(); save(); updateRecovery(); };
  updateRecovery();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
