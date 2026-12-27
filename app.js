"use strict";
/* We Fix It — bina server home-services app. Data: seed (data.json) + localStorage. */

const CATEGORIES = [
  { id: "electrician", icon: "⚡", en: "Electrician", ur: "الیکٹریشن", visit: 500, jobs: [["Switch / socket repair", 500], ["Fan repair / fitting", 800], ["Ghar ki wiring check", 1500]] },
  { id: "plumber", icon: "🔩", en: "Plumber", ur: "پلمبر", visit: 500, jobs: [["Tap / leakage repair", 600], ["Sink / drain band kholna", 800], ["Geyser fitting check", 1200]] },
  { id: "carpenter", icon: "🪚", en: "Carpenter", ur: "بڑھئی", visit: 600, jobs: [["Darwaza / lock repair", 700], ["Furniture repair", 1000]] },
  { id: "ac", icon: "❄️", en: "AC Technician", ur: "اے سی ٹیکنیشن", visit: 1000, jobs: [["AC service", 2500], ["Gas check / refill estimate", 3000], ["AC fitting / shifting", 4000]] },
  { id: "painter", icon: "🎨", en: "Painter", ur: "پینٹر", visit: 500, jobs: [["Ek kamra paint estimate", 8000], ["Touch-up / putty", 1500]] },
  { id: "mason", icon: "🧱", en: "Mason / Mistri", ur: "مستری", visit: 600, jobs: [["Plaster / marammat", 2000], ["Tiles estimate", 3000]] },
  { id: "welder", icon: "🔥", en: "Welder", ur: "ویلڈر", visit: 700, jobs: [["Gate / grill repair", 1500]] },
  { id: "appliance", icon: "🧺", en: "Appliance Repair", ur: "مشین مرمت", visit: 600, jobs: [["Washing machine repair", 1200], ["Fridge check", 1000]] },
  { id: "cleaning", icon: "🧹", en: "Cleaning", ur: "صفائی", visit: 800, jobs: [["Ghar ki gehri safai estimate", 4000], ["Tank safai", 2500]] },
  { id: "fiber", icon: "🌐", en: "Fiber / Internet Technician", ur: "فائبر ٹیکنیشن", visit: 500, jobs: [["Router setup / password", 500], ["Fiber fault check", 800]] },
  { id: "carwash", icon: "🚗", en: "Car Wash", ur: "کار واش", visit: 800, jobs: [["Car wash ghar par", 1000], ["Andar ki safai / vacuum", 800]] },
  { id: "cctv", icon: "📷", en: "CCTV Camera", ur: "سی سی ٹی وی کیمرہ", visit: 1000, jobs: [["Camera fitting estimate", 3000], ["DVR / NVR setup", 2000]] },
  { id: "solarups", icon: "☀️", en: "Solar / UPS Technician", ur: "سولر / یو پی ایس ٹیکنیشن", visit: 1000, jobs: [["UPS check / battery test", 1000], ["Solar plate safai / check", 1500]] },
  { id: "motorpump", icon: "💧", en: "Water Motor / Pump", ur: "واٹر موٹر / پمپ", visit: 700, jobs: [["Motor repair check", 1200], ["Float switch fitting", 800]] },
  { id: "pest", icon: "🐜", en: "Pest Control", ur: "کیڑے مار اسپرے", visit: 1500, jobs: [["Ghar mein spray estimate", 3000]] },
  { id: "shifting", icon: "🚚", en: "House Shifting", ur: "گھر شفٹنگ", visit: 2000, jobs: [["Samaan shifting estimate", 8000]] },
];

const SEED_AREAS = [
  { city: "Islamabad", area: "Shahdara" },
  { city: "Islamabad", area: "Bhara Kahu" },
  { city: "Islamabad", area: "Mandi" },
  { city: "Islamabad", area: "Golra" },
  { city: "Islamabad", area: "Tarnol" },
  { city: "Rawalpindi", area: "Saddar" },
  { city: "Rawalpindi", area: "Chaklala" },
];

const DEMO_WORKERS = [
  { id: "demo-1", name: "Demo Banda 1", category: "electrician", city: "Islamabad", area: "Shahdara", rate: 500, verified: true, cnic: true, police: true, rating: 4.8, jobs: 120, demo: true },
  { id: "demo-2", name: "Demo Banda 2", category: "plumber", city: "Islamabad", area: "Bhara Kahu", rate: 500, verified: true, cnic: true, police: false, rating: 4.6, jobs: 85, demo: true },
  { id: "demo-3", name: "Demo Banda 3", category: "ac", city: "Islamabad", area: "Mandi", rate: 1000, verified: true, cnic: true, police: true, rating: 4.9, jobs: 200, demo: true },
  { id: "demo-4", name: "Demo Banda 4", category: "fiber", city: "Islamabad", area: "Shahdara", rate: 500, verified: true, cnic: true, police: true, rating: 5.0, jobs: 300, demo: true },
];

const I18N = {
  en: {}, // English text is in the HTML; Urdu overrides below.
  ur: {
    tagline: "بھروسے والا مستری، گھر پر", tabHome: "ہوم", tabBook: "بکنگ", tabRates: "ریٹ", tabTrust: "بھروسہ", tabAdmin: "ایڈمن",
    heroTitle: "مستری چاہیے؟ بھروسے والا بندہ، وقت پر۔",
    heroText: "الیکٹریشن، پلمبر، بڑھئی، اے سی ٹیکنیشن — تصدیق شدہ بندہ آپ کے علاقے سے۔ بکنگ واٹس ایپ پر، ریٹ پہلے طے، ادائیگی کمپنی کو۔ بندے کا ذاتی نمبر آپ کو کبھی نہیں دیا جاتا۔",
    badgeVerified: "تصدیق شدہ بندہ", badgeGuarantee: "کام کی ضمانت", badgeRate: "ریٹ پہلے طے",
    findTitle: "اپنا علاقہ چنیں", city: "شہر", area: "علاقہ / محلہ", searchArea: "علاقہ تلاش کریں",
    anywhereHint: "وی فکس اٹ صرف ایک علاقے کے لیے نہیں — شاہدرہ، بھارہ کہو، منڈی، اسلام آباد، کہیں بھی چلتا ہے۔ نیا علاقہ ایڈمن سے شامل کریں۔",
    categories: "زمرے", workersNear: "آپ کے علاقے کے بندے",
    noWorkers: "اس علاقے میں بندہ جلد آ رہا ہے۔ بکنگ پھر بھی واٹس ایپ سے ہو سکتی ہے — ہم قریبی علاقے سے بندہ بھیجیں گے۔",
    bookTitle: "بکنگ کریں", category: "زمرہ", yourName: "آپ کا نام", problem: "مسئلہ لکھیں", when: "کب چاہیے؟",
    whenNow: "جتنی جلدی ہو سکے", whenToday: "آج", whenTomorrow: "کل",
    bookWhatsApp: "واٹس ایپ پر بکنگ بھیجیں",
    payTitle: "ادائیگی کا طریقہ — پیسہ کمپنی کو، بندے کو نہیں",
    pay1: "بکنگ کمپنی کے واٹس ایپ نمبر +92 315 5701942 پر آتی ہے۔ بندے کا ذاتی نمبر گاہک کو کبھی نہیں دیا جاتا۔",
    pay2: "ریٹ کام شروع ہونے سے پہلے طے ہوتا ہے۔ کام دیکھ کر ریٹ بدلے تو پہلے آپ سے پوچھا جاتا ہے۔",
    pay3: "ادائیگی ایزی پیسہ، جاز کیش یا نقد — کمپنی کو دی جاتی ہے، سیدھا بندے کو نہیں۔",
    pay4: "کام مکمل اور آپ کی تسلی کے بعد کمپنی بندے کو اس کا حصہ دیتی ہے، کمیشن کمپنی کا رہتا ہے۔",
    pay5: "کام میں مسئلہ ہو تو شکایت کمپنی کو کریں — ضمانت کے اندر دوبارہ ٹھیک کروانا کمپنی کی ذمہ داری ہے۔",
    ratesTitle: "ریٹ لسٹ (مثال)", ratesHint: "یہ ریٹ مثال کے طور پر ہیں۔ اصل ریٹ کام دیکھ کر طے ہوگا اور کام شروع ہونے سے پہلے آپ کو بتایا جائے گا۔",
    trustTitle: "بھروسہ نظام",
    trust1: "ہر بندہ تصدیق شدہ: پہچان اور پتہ جانچ کے بعد ہی فہرست میں آتا ہے۔",
    trust2: "شناختی کارڈ اور پولیس جانچ کا صرف درجہ رکھا جاتا ہے — اصل نمبر کبھی محفوظ یا ظاہر نہیں ہوتا۔",
    trust3: "ہر کام کے بعد درجہ بندی — خراب درجہ والا بندہ فہرست سے نکل جاتا ہے۔",
    trust4: "کام کی ضمانت: ضمانت کے اندر وہی مسئلہ دوبارہ آئے تو کمپنی دوبارہ ٹھیک کروائے گی۔",
    trust5: "شکایت کا راستہ صاف ہے: کمپنی کے واٹس ایپ +92 315 5701942 پر پیغام کریں، بندہ بدلنا ہو تو بدل دیا جائے گا۔",
    trust6: "بندے کا ذاتی نمبر گاہک کو نہیں ملتا اور گاہک کا نمبر بندے کو نہیں ملتا — سارا رابطہ کمپنی سے ہوتا ہے۔",
    complaint: "شکایت واٹس ایپ پر بھیجیں",
    adminTitle: "ایڈمن / سیٹ اپ (صرف اس فون پر محفوظ ہوتا ہے)",
    companyWa: "کمپنی واٹس ایپ نمبر", commission: "کمیشن فیصد", save: "محفوظ کریں",
    adminHint: "کمپنی واٹس ایپ نمبر +92 315 5701942 مشترکہ سیٹنگ میں ہے، ہر گاہک کی بکنگ اسی نمبر پر جاتی ہے۔ کمیشن صرف اس براؤزر میں محفوظ ہوتا ہے۔",
    addWorker: "نیا بندہ شامل کریں", workerName: "بندے کا نام", visitRate: "وزٹ ریٹ (روپے)",
    verified: "تصدیق شدہ (پہچان جانچ ہو گئی)", cnicChecked: "شناختی کارڈ جانچ: ہو گئی (نمبر محفوظ نہیں ہوتا)",
    policeChecked: "پولیس جانچ: ہو گئی", addWorkerBtn: "بندہ شامل کریں",
    addArea: "نیا شہر / علاقہ شامل کریں", addAreaBtn: "علاقہ شامل کریں",
    backup: "بیک اپ", export: "برآمد JSON", import: "درآمد JSON",
    backupHint: "برآمد سے سارا ڈیٹا ایک فائل میں آ جاتا ہے۔ نئے فون پر درآمد کر لیں۔",
    installTitle: "فون پر ایپ لگائیں — ڈاؤن لوڈ نہیں ہے",
    installText: "یہ ایپ ڈاؤن لوڈ نہیں ہوتی۔ یہی لنک کھولیں، براؤزر کے مینو (⋮) سے ”Add to Home Screen“ دبائیں، ایپ فون پر لگ جائے گی۔ کوئی وارننگ نہیں آئے گی، کوئی اسکینر نہیں رکے گا۔",
    sharedTitle: "مشترکہ فہرست — بندہ سب گاہکوں کو نظر آئے گا",
    sharedText: "یہاں بندہ شامل کریں، پھر نیچے بنا ہوا پیغام ایک ٹیپ سے میوز کو واٹس ایپ کر دیں۔ میوز اس بندے کو مشترکہ فہرست میں ڈال کر لائیو کر دے گا، پھر وہ ہر گاہک کے فون پر نظر آئے گا۔ جب تک پیغام نہ بھیجیں، بندہ صرف اسی فون پر ”زیر التوا“ نظر آئے گا۔",
    sendWorker: "بندے کا پیغام واٹس ایپ پر بھیجیں", copyWorker: "پیغام کاپی کریں",
    footer: "بغیر سرور، مفت چلنے والی گھریلو خدمات ایپ۔ بکنگ واٹس ایپ پر، ادائیگی کمپنی کو، کام کی ضمانت۔",
  },
};

const COMPANY_WA_DISPLAY = "+92 315 5701942";
const COMPANY_WA = "923155701942";
const LS_KEY = "ustadlink-v1";
const DEFAULT_STATE = {
  settings: { wa: COMPANY_WA, commission: 20 },
  areas: SEED_AREAS.slice(),
  workers: DEMO_WORKERS.slice(),
  lang: "en", theme: "light",
};

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const s = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_STATE.settings, ...(s.settings || {}) },
      areas: Array.isArray(s.areas) && s.areas.length ? s.areas : structuredClone(SEED_AREAS),
      workers: Array.isArray(s.workers) ? s.workers : structuredClone(DEMO_WORKERS),
      lang: s.lang === "ur" ? "ur" : "en",
      theme: s.theme === "dark" ? "dark" : "light",
    };
  } catch { return structuredClone(DEFAULT_STATE); }
}
let state = loadState();
function saveState() { localStorage.setItem(LS_KEY, JSON.stringify(state)); }

/* Shared asal list: repo ki data/workers.json, Pages se live.
   Jo banda wahan add ho woh har customer ko nazar aata hai.
   Offline ke liye aakhri copy localStorage mein cache hoti hai.
   Purani local list ke banday merge mein ghayab nahi hotay — woh
   "Pending" reh kar nazar aatay hain jab tak shared list mein na jayen. */
const SHARED_KEY = "ustadlink-shared-v1";
let sharedWorkers = [];
try { sharedWorkers = JSON.parse(localStorage.getItem(SHARED_KEY) || "[]"); if (!Array.isArray(sharedWorkers)) sharedWorkers = []; } catch { sharedWorkers = []; }
function allWorkers() {
  const byId = new Map();
  for (const w of state.workers) byId.set(w.id, w);
  for (const w of sharedWorkers) byId.set(w.id, { ...w, shared: true, demo: false });
  return [...byId.values()];
}
async function loadSharedWorkers() {
  try {
    const res = await fetch("data/workers.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !Array.isArray(data.workers)) return;
    sharedWorkers = data.workers.filter((w) => w && w.id && w.name && w.category);
    localStorage.setItem(SHARED_KEY, JSON.stringify(sharedWorkers));
    for (const w of sharedWorkers) {
      if (w.city && w.area && !state.areas.some((a) => a.city === w.city && a.area === w.area))
        state.areas.push({ city: w.city, area: w.area });
    }
    saveState(); renderAll();
  } catch { /* offline: cached shared list hi chalegi */ }
}

/* Shared company settings: repo ki data/settings.json, Pages se live.
   Company WhatsApp number har customer ke liye ek hi hai, sirf ek phone
   ki local setting nahi. Offline par aakhri cached copy, warna upar wala
   default number istemal hota hai. */
const SHARED_SETTINGS_KEY = "we-fix-it-shared-settings-v1";
let sharedSettings = { companyWhatsApp: COMPANY_WA, companyWhatsAppDisplay: COMPANY_WA_DISPLAY };
try {
  const cached = JSON.parse(localStorage.getItem(SHARED_SETTINGS_KEY) || "null");
  if (cached && cached.companyWhatsApp) sharedSettings = cached;
} catch { /* default number chalega */ }
function companyWa() {
  return String(sharedSettings.companyWhatsApp || COMPANY_WA).replace(/\D/g, "") || COMPANY_WA;
}
function companyWaDisplay() {
  return sharedSettings.companyWhatsAppDisplay || COMPANY_WA_DISPLAY;
}
async function loadSharedSettings() {
  try {
    const res = await fetch("data/settings.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const num = String(data.companyWhatsApp || "").replace(/\D/g, "");
    if (!num) return;
    sharedSettings = {
      companyWhatsApp: num,
      companyWhatsAppDisplay: data.companyWhatsAppDisplay || COMPANY_WA_DISPLAY,
    };
    localStorage.setItem(SHARED_SETTINGS_KEY, JSON.stringify(sharedSettings));
    state.settings.wa = num;
    saveState(); renderAll();
  } catch { /* offline: cached/default company number chalega */ }
}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rs = (n) => "Rs " + Number(n || 0).toLocaleString("en-PK");
const catById = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
const catName = (c) => (state.lang === "ur" ? c.ur : c.en);

let selectedCategory = "all";

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function cities() { return [...new Set(state.areas.map((a) => a.city))]; }
function areasOf(city) { return state.areas.filter((a) => a.city === city).map((a) => a.area); }

function fillSelect(el, values, keep) {
  const prev = keep ?? el.value;
  el.innerHTML = values.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
  if (values.includes(prev)) el.value = prev;
}
function fillCategories(el, withAll) {
  const prev = el.value;
  el.innerHTML = (withAll ? `<option value="all">${state.lang === "ur" ? "تمام زمرے" : "All categories"}</option>` : "") +
    CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${esc(catName(c))}</option>`).join("");
  if ([...el.options].some((o) => o.value === prev)) el.value = prev;
}

function renderAreas() {
  for (const [cityId, areaId] of [["citySelect", "areaSelect"], ["bookCity", "bookArea"], ["wCity", "wArea"]]) {
    fillSelect($(cityId), cities());
    fillSelect($(areaId), areasOf($(cityId).value));
  }
}

function categoryCount(catId) {
  const city = $("citySelect").value, area = $("areaSelect").value;
  return allWorkers().filter((w) => !w.demo && w.city === city && w.area === area &&
    (catId === "all" || w.category === catId)).length;
}
function renderCategories() {
  $("categoryGrid").innerHTML =
    `<button type="button" class="cat ${selectedCategory === "all" ? "active" : ""}" data-cat="all"><span>🧰</span>${state.lang === "ur" ? "تمام" : "All"} <b class="cat-count">(${categoryCount("all")})</b></button>` +
    CATEGORIES.map((c) => `<button type="button" class="cat ${selectedCategory === c.id ? "active" : ""}" data-cat="${c.id}"><span>${c.icon}</span>${esc(catName(c))} <b class="cat-count">(${categoryCount(c.id)})</b></button>`).join("");
  document.querySelectorAll(".cat").forEach((b) => b.addEventListener("click", () => {
    selectedCategory = b.dataset.cat; renderCategories(); renderWorkers();
  }));
}

function workerCard(w) {
  const c = catById(w.category);
  return `<article class="worker">
    <div class="worker-head"><strong>${esc(w.name)}</strong>
      ${w.demo ? `<span class="demo">Demo</span>` : w.shared ? `<span class="verified">🌐 ${state.lang === "ur" ? "مشترکہ فہرست" : "Shared list"}</span>` : `<span class="demo">Pending</span>`}
      ${w.verified ? `<span class="verified">✅ ${state.lang === "ur" ? "تصدیق شدہ" : "Verified"}</span>` : ""}
    </div>
    <p>${c.icon} ${esc(catName(c))} · 📍 ${esc(w.area)}, ${esc(w.city)}</p>
    <p>⭐ ${Number(w.rating || 0).toFixed(1)} · ${Number(w.jobs || 0)} ${state.lang === "ur" ? "کام" : "jobs"} · ${state.lang === "ur" ? "وزٹ" : "Visit"} ${rs(w.rate)}</p>
    <p class="checks">${w.cnic ? "🪪 CNIC ✓" : "🪪 CNIC —"} · ${w.police ? "👮 Police ✓" : "👮 Police —"}</p>
    <button type="button" class="primary small" data-book="${esc(w.id)}">💬 ${state.lang === "ur" ? "بکنگ کریں" : "Book via company"}</button>
  </article>`;
}

function renderWorkers() {
  const city = $("citySelect").value, area = $("areaSelect").value;
  const list = allWorkers().filter((w) =>
    (selectedCategory === "all" || w.category === selectedCategory) &&
    w.city === city && w.area === area)
    .sort((a, b) => Number(a.demo || false) - Number(b.demo || false));
  const realCount = list.filter((w) => !w.demo).length;
  $("workerCount").textContent = `(${realCount})`;
  $("workerList").innerHTML = list.map(workerCard).join("");
  $("noWorkers").hidden = realCount > 0;
  document.querySelectorAll("[data-book]").forEach((b) => b.addEventListener("click", () => {
    const w = allWorkers().find((x) => x.id === b.dataset.book);
    if (!w) return;
    $("bookCategory").value = w.category; $("bookCity").value = w.city;
    fillSelect($("bookArea"), areasOf(w.city), w.area);
    switchTab("book"); renderEstimate();
  }));
}

function renderRates() {
  $("rateList").innerHTML = CATEGORIES.map((c) => `
    <div class="rate-cat"><h3>${c.icon} ${esc(catName(c))} <small>${state.lang === "ur" ? "وزٹ" : "Visit"} ${rs(c.visit)}</small></h3>
    ${c.jobs.map(([job, price]) => `<div class="rate-row"><span>${esc(job)}</span><strong>${rs(price)}+</strong></div>`).join("")}
    </div>`).join("");
}

function renderEstimate() {
  const c = catById($("bookCategory").value);
  const commission = Math.min(90, Math.max(0, Number(state.settings.commission) || 0));
  const company = Math.round((c.visit * commission) / 100);
  $("estimateBox").innerHTML =
    `<strong>${state.lang === "ur" ? "اندازاً وزٹ ریٹ" : "Estimated visit rate"}: ${rs(c.visit)}</strong><br>` +
    `<span class="hint">${state.lang === "ur" ? "اصل ریٹ کام دیکھ کر طے ہوگا۔ ادائیگی کمپنی کو ہوگی، بندے کو سیدھا نہیں۔" : "Final rate is fixed after seeing the work. Payment goes to the company, not directly to the worker."}</span>`;
  $("splitBox").innerHTML =
    `<strong>${state.lang === "ur" ? "مثال" : "Example"}:</strong> ${rs(c.visit)} ${state.lang === "ur" ? "میں سے کمپنی کمیشن" : "— company commission"} (${commission}%) ${rs(company)} · ${state.lang === "ur" ? "بندے کا حصہ" : "worker share"} ${rs(c.visit - company)}`;
  $("waHint").textContent = state.lang === "ur"
    ? `بکنگ کمپنی کے واٹس ایپ نمبر ${companyWaDisplay()} پر جائے گی۔`
    : `Booking company ke WhatsApp number ${companyWaDisplay()} par jayegi.`;
}

function bookingMessage() {
  const c = catById($("bookCategory").value);
  return [
    "Assalam-o-Alaikum, We Fix It booking",
    `Category: ${c.en}`,
    `Sheher/Ilaqa: ${$("bookCity").value} — ${$("bookArea").value}`,
    `Naam: ${$("bookName").value.trim() || "-"}`,
    `Masla: ${$("bookProblem").value.trim() || "-"}`,
    `Kab chahiye: ${$("bookWhen").value}`,
    `Andazan visit rate: ${rs(c.visit)} (asal rate kaam dekh kar tay hoga)`,
    "Payment company ko karoon ga, banday ko seedha nahi.",
  ].join("\n");
}

function openWhatsApp(text) {
  const num = companyWa();
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}

function renderAdminWorkers() {
  $("adminWorkerList").innerHTML = state.workers.map((w) => `
    <div class="rate-row"><span>${esc(w.name)}${w.demo ? " (Demo)" : ""} · ${esc(catName(catById(w.category)))} · ${esc(w.area)}</span>
    <button type="button" class="chip" data-del="${esc(w.id)}">✕</button></div>`).join("");
  document.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    state.workers = state.workers.filter((w) => w.id !== b.dataset.del);
    saveState(); renderAdminWorkers(); renderWorkers(); toast("Banda hata diya gaya");
  }));
}

function applyLang() {
  document.documentElement.lang = state.lang === "ur" ? "ur" : "en";
  document.documentElement.dir = state.lang === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!el.dataset.en) el.dataset.en = el.textContent;
    el.textContent = state.lang === "ur" ? (I18N.ur[el.dataset.i18n] || el.dataset.en) : el.dataset.en;
  });
  $("langBtn").textContent = state.lang === "ur" ? "English" : "اردو";
}
function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
}
function switchTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderAll() {
  applyLang(); applyTheme(); renderAreas();
  fillCategories($("bookCategory"), false); fillCategories($("wCategory"), false);
  renderCategories(); renderWorkers(); renderRates(); renderEstimate(); renderAdminWorkers();
  $("setWa").value = companyWaDisplay(); $("setCommission").value = state.settings.commission;
  const contact = $("companyContact");
  if (contact) contact.textContent = (state.lang === "ur" ? "کمپنی واٹس ایپ: " : "Company WhatsApp: ") + companyWaDisplay();
}

document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
$("langBtn").addEventListener("click", () => { state.lang = state.lang === "ur" ? "en" : "ur"; saveState(); renderAll(); });
$("themeBtn").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); applyTheme(); });
for (const [cityId, areaId] of [["citySelect", "areaSelect"], ["bookCity", "bookArea"], ["wCity", "wArea"]]) {
  $(cityId).addEventListener("change", () => { fillSelect($(areaId), areasOf($(cityId).value)); renderCategories(); renderWorkers(); });
  $(areaId).addEventListener("change", () => { renderCategories(); renderWorkers(); });
}
$("areaSearch").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase(); if (!q) return;
  const hit = state.areas.find((a) => a.area.toLowerCase().includes(q) || a.city.toLowerCase().includes(q));
  if (hit) { $("citySelect").value = hit.city; fillSelect($("areaSelect"), areasOf(hit.city), hit.area); renderCategories(); renderWorkers(); }
});
$("bookCategory").addEventListener("change", renderEstimate);
$("bookBtn").addEventListener("click", () => openWhatsApp(bookingMessage()));
$("complaintBtn").addEventListener("click", () => openWhatsApp("Assalam-o-Alaikum, We Fix It shikayat: mera kaam / booking ka masla ye hai — "));
$("saveSettings").addEventListener("click", () => {
  state.settings.wa = companyWa();
  state.settings.commission = Math.min(90, Math.max(0, Number($("setCommission").value) || 0));
  saveState(); renderEstimate(); toast("Settings save ho gayen");
});
$("addWorkerBtn").addEventListener("click", () => {
  const name = $("wName").value.trim();
  if (!name) { toast("Banda ka naam likhein"); return; }
  const worker = {
    id: "w-" + Date.now(), name, category: $("wCategory").value,
    city: $("wCity").value, area: $("wArea").value,
    rate: Number($("wRate").value) || catById($("wCategory").value).visit,
    verified: $("wVerified").checked, cnic: $("wCnic").checked, police: $("wPolice").checked,
    rating: 0, jobs: 0, demo: false,
  };
  state.workers.push(worker);
  saveState(); $("wName").value = "";
  $("workerMessage").value = workerShareMessage(worker);
  renderAdminWorkers(); renderCategories(); renderWorkers();
  toast("Banda add ho gaya — ab message Muse ko WhatsApp kar dein taake sab ko nazar aaye");
});
$("addAreaBtn").addEventListener("click", () => {
  const city = $("newCity").value.trim(), area = $("newArea").value.trim();
  if (!city || !area) { toast("Sheher aur ilaqa dono likhein"); return; }
  if (!state.areas.some((a) => a.city === city && a.area === area)) state.areas.push({ city, area });
  saveState(); renderAreas(); renderWorkers(); toast("Ilaqa add ho gaya");
});
$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "ustadlink-backup.json"; a.click();
  URL.revokeObjectURL(a.href);
});
$("importFile").addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || !Array.isArray(parsed.workers) || !Array.isArray(parsed.areas)) throw new Error("bad file");
    state = { ...structuredClone(DEFAULT_STATE), ...parsed };
    saveState(); renderAll(); toast("Backup import ho gaya");
  } catch { toast("File theek nahi hai"); }
});

function workerShareMessage(w) {
  return [
    "Assalam-o-Alaikum Muse, We Fix It shared list mein ye banda add kar dein:",
    `Naam: ${w.name}`,
    `Category: ${catById(w.category).en} (${w.category})`,
    `Sheher/Ilaqa: ${w.city} — ${w.area}`,
    `Visit rate: Rs ${w.rate}`,
    `Verified: ${w.verified ? "haan" : "nahi"} · CNIC check: ${w.cnic ? "ho gaya" : "nahi"} · Police check: ${w.police ? "ho gaya" : "nahi"}`,
    "JSON: " + JSON.stringify(w),
  ].join("\n");
}
$("sendWorkerBtn").addEventListener("click", () => {
  const text = $("workerMessage").value.trim();
  if (!text) { toast("Pehle banda add karein, message tayyar ho jayega"); return; }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
$("copyWorkerBtn").addEventListener("click", async () => {
  const text = $("workerMessage").value.trim();
  if (!text) { toast("Pehle banda add karein"); return; }
  try { await navigator.clipboard.writeText(text); toast("Message copy ho gaya"); }
  catch { $("workerMessage").select(); document.execCommand("copy"); toast("Message copy ho gaya"); }
});

renderAll();
loadSharedWorkers();
loadSharedSettings();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

/* Test hooks (node tests load pure data/logic only) */
if (typeof module !== "undefined") module.exports = { CATEGORIES, SEED_AREAS, DEMO_WORKERS };
