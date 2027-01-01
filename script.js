/* =========================================================
   DETAIL PROJECT
   Isi data tambahan di sini. Kolom kosong ("") tidak tampil di
   halaman, jadi boleh diisi bertahap.
     problem    : masalah yang diselesaikan
     role       : bagian yang Anda kerjakan
     components : mikrokontroler, sensor, modul
     result     : hasil uji terukur
     features   : fitur utama
     shots      : gambar tambahan [[file, teks], ...]
     story      : studi kasus, daftar { h: judul, t: isi }
     code       : cuplikan program { text, note }. Jangan sertakan kata sandi atau kunci
     figures    : angka besar [[angka, teks], ...]. Kalau diisi, rinciannya tampil bergaya majalah
     quote      : satu kalimat besar di bawah angka (hanya gaya majalah)
     paper      : link jurnal
     github     : link repo        video : link video demo
   Teks dua bahasa: { en: "...", id: "..." }
   ========================================================= */
const PROJECT_DETAILS = {
  linetracer:  { problem: "", role: "",
                 story: [
                   { h: { en: "Problem", id: "Masalah" },
                     t: { en: "Goods are still mostly sorted by hand. It is slow and easy to get wrong, which affects cost and service.",
                          id: "Penyortiran barang umumnya masih manual. Prosesnya lama dan mudah salah, sehingga berdampak pada biaya dan layanan." } },
                   { h: { en: "Approach", id: "Pendekatan" },
                     t: { en: "Each package carries a QR Code that stores its destination. The robot follows a line on the floor, which is simpler and cheaper than complex navigation.",
                          id: "Setiap paket diberi QR Code yang menyimpan tujuannya. Robot berjalan mengikuti garis di lantai, cara yang lebih sederhana dan murah daripada navigasi yang kompleks." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "An Arduino Mega 2560 controls the whole robot. The GM65 reads the code, the stepper motor and two servos handle the package, and mecanum wheels let the robot move in any direction without turning first.",
                          id: "Arduino Mega 2560 mengatur seluruh robot. GM65 membaca kode, motor stepper dan dua servo menangani paket, dan roda mecanum membuat robot bisa bergerak ke segala arah tanpa berbelok dulu." } },
                   { h: { en: "Test results", id: "Hasil uji" },
                     t: { en: "The scanner was tested at 13 distances and read the code at 15, 20 and 25 cm. Servo accuracy stayed above 98% and the stepper ran from 9 V.",
                          id: "Scanner diuji pada 13 jarak dan membaca kode pada 15, 20, dan 25 cm. Akurasi servo di atas 98%, dan stepper bekerja mulai 9 V." },
                     test: { from: 5, to: 65, step: 5, ok: [15, 20, 25], unit: "cm" } },
                   { h: { en: "What could be better", id: "Yang bisa ditingkatkan" },
                     t: { en: "A larger battery for longer running time, and navigation that adapts better to different conditions.",
                          id: "Baterai yang lebih besar agar robot bekerja lebih lama, dan navigasi yang lebih mudah menyesuaikan kondisi." } }],
                 components: { en: "GM65 scanner, 8 line sensors, 4 DC motors, mecanum wheels, stepper motor, 2 servos, 16x2 LCD, LiPo battery",
                               id: "Scanner GM65, 8 sensor garis, 4 motor DC, roda mecanum, motor stepper, 2 servo, LCD 16x2, baterai LiPo" },
                 figures: [["15–25 cm", { en: "QR Code reading distance", id: "Jarak baca QR Code" }],
                           [">98%", { en: "Servo accuracy", id: "Akurasi servo" }],
                           ["9 V", { en: "Lowest voltage for the stepper", id: "Tegangan terendah stepper" }],
                           ["5", { en: "Delivery targets, A to E", id: "Tujuan pengantaran, A sampai E" }]],
                 quote: { en: "Every package carries its own address.", id: "Setiap paket membawa alamatnya sendiri." },
                 paper: "https://doi.org/10.54757/fs.v15i1.752", github: "", video: "" },
  wizzy:       { problem: "", role: "",
                 story: [
                   { h: { en: "Goal", id: "Tujuan" },
                     t: { en: "Follow a vehicle's position and speed live, and warn the driver when the speed passes the limit.",
                          id: "Memantau posisi dan kecepatan kendaraan secara langsung, lalu memberi peringatan saat kecepatan melewati batas." } },
                   { h: { en: "Approach", id: "Pendekatan" },
                     t: { en: "The dashboard runs locally on a Raspberry Pi 4 and opens in a web browser.",
                          id: "Dashboard berjalan lokal di Raspberry Pi 4 dan dibuka lewat browser." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "A BN-808 GPS sends its data over USB. The page shows the position on a map along with the speed. When the speed passes the limit you set, the speaker sounds an alarm.",
                          id: "GPS BN-808 mengirim data lewat USB. Halaman menampilkan posisi di peta beserta kecepatannya. Saat kecepatan melewati batas yang Anda atur, speaker membunyikan alarm." } },
                   { h: { en: "Testing", id: "Pengujian" },
                     t: { en: "A simulation mode lets the dashboard and alarm be tested without moving the vehicle.",
                          id: "Mode simulasi dipakai untuk menguji dashboard dan alarm tanpa menjalankan kendaraan." } },
                   { h: { en: "Next step", id: "Langkah berikutnya" },
                     t: { en: "Panels for temperature, humidity, air quality and voltage are ready for their sensors.",
                          id: "Panel suhu, kelembapan, kualitas udara, dan tegangan sudah siap untuk sensornya." } }],
                 components: { en: "Raspberry Pi 4, Beitian BN-808 GPS over USB, USB speaker for the alarm",
                               id: "Raspberry Pi 4, GPS Beitian BN-808 lewat USB, speaker USB untuk alarm" },
                 shots: [], result: "", github: "", video: "" },
  altech:      { problem: "", role: "",
                 story: [
                   { h: { en: "Goal", id: "Tujuan" },
                     t: { en: "A custom order goes through many steps: price, approval, down payment, work, testing and handover. The website keeps them all in one place.",
                          id: "Pesanan jasa melewati banyak tahap: harga, persetujuan, uang muka, pengerjaan, uji, dan serah terima. Website ini menyatukan semuanya di satu tempat." } },
                   { h: { en: "Approach", id: "Pendekatan" },
                     t: { en: "Every order gets its own link. Customers open it to see the stage, progress updates, chat and invoices.",
                          id: "Setiap pesanan mendapat tautan sendiri. Pelanggan membukanya untuk melihat tahap, kabar pengerjaan, percakapan, dan tagihan." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "The customer fills in an order form and the admin sends an itemised price. Work starts after the customer approves it and pays the down payment. The rest is paid when the result is ready.",
                          id: "Pelanggan mengisi form, lalu admin mengirim rincian harga. Pengerjaan mulai setelah pelanggan setuju dan membayar uang muka. Sisanya dilunasi saat hasilnya siap." } },
                   { h: { en: "Behind the scenes", id: "Di balik layar" },
                     t: { en: "Orders are stored in a database and the admin dashboard is locked with a password. Payments are checked by hand before they are marked as paid, and the data can be exported to Excel.",
                          id: "Pesanan tersimpan di database dan dashboard admin dikunci kata sandi. Pembayaran dicek manual sebelum ditandai lunas, dan datanya bisa diunduh untuk Excel." } }],
                 components: "",
                 shots: [["project/altech-pesanan.jpg", { en: "Customer order page", id: "Halaman pesanan pelanggan" }],
                         ["project/altech-admin.jpg", { en: "Admin dashboard", id: "Dashboard admin" }]],
                 note: { en: "Screenshots show sample data.", id: "Data pada gambar hanya contoh." }, result: "", github: "", video: "" },
  threephase:  { problem: "", role: "", components: "", result: "", github: "", video: "" },
  hydroponic: { problem: "", role: "",
                 story: [
                   { h: { en: "Goal", id: "Tujuan" },
                     t: { en: "Keep the nutrient level in the water right without checking it by hand all the time.",
                          id: "Menjaga kadar nutrisi di air tetap sesuai tanpa harus dicek manual terus-menerus." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "The TDS sensor is read many times and the median value is used, so a single wrong reading has little effect. Fuzzy Logic sorts the result into low, normal or enough.",
                          id: "Sensor TDS dibaca berulang kali, lalu diambil nilai tengahnya supaya satu bacaan yang meleset tidak berpengaruh besar. Fuzzy Logic mengelompokkan hasilnya menjadi kurang, normal, atau cukup." } },
                   { h: { en: "What it controls", id: "Yang dikendalikan" },
                     t: { en: "Fuzzy Logic sets how many minutes the pumps run, up to 10. Pump A and pump B each take half of that time.",
                          id: "Fuzzy Logic menentukan berapa menit pompa menyala, paling lama 10 menit. Pompa A dan pompa B masing-masing mendapat separuh waktunya." } },
                   { h: { en: "Monitoring", id: "Pemantauan" },
                     t: { en: "The nutrient status appears on the LCD and in the Blynk app.",
                          id: "Status nutrisi tampil di LCD dan di aplikasi Blynk." } }],
                 code: { text: ["// ppm",
                                "FuzzySet *nutrisi_kurang = new FuzzySet(0, 0, 560, 700);",
                                "FuzzySet *nutrisi_normal = new FuzzySet(560, 700, 700, 840);",
                                "FuzzySet *nutrisi_cukup  = new FuzzySet(700, 840, 1000, 1000);",
                                "",
                                "nutrisi_kurang1->joinSingle(nutrisi_kurang);",
                                "lama1->addOutput(lama);",
                                "",
                                "nutrisi_cukup3->joinSingle(nutrisi_cukup);",
                                "mati3->addOutput(mati);"].join("\n"),
                         note: { en: "The three nutrient levels in ppm and two of the rules: low nutrients run the pumps for a long time, enough nutrients keep them off.",
                                 id: "Tiga tingkat nutrisi dalam ppm dan dua aturannya: nutrisi kurang membuat pompa menyala lama, nutrisi cukup membuat pompa mati." } },
                 components: { en: "ESP32, TDS sensor, 3 relay channels, 16x2 LCD, Blynk app",
                               id: "ESP32, sensor TDS, 3 kanal relay, LCD 16x2, aplikasi Blynk" }, result: "", github: "", video: "" },
  oxygen:      { problem: "", role: "", components: "", result: "", github: "", video: "" },
  gas:         { problem: "", role: "", components: "", result: "", github: "", video: "" },
  physics: { problem: "", role: "",
                 story: [
                   { h: { en: "Goal", id: "Tujuan" },
                     t: { en: "Let students measure gravity and acceleration directly from an experiment.",
                          id: "Membantu siswa mengukur gravitasi dan percepatan langsung dari percobaan." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "The user picks an experiment with a button. A servo releases the ball, the device measures the travel time, then the LCD shows the time and the result. The latest version runs on an ESP32.",
                          id: "Pengguna memilih percobaan lewat tombol. Servo melepas bola, alat mengukur waktu tempuhnya, lalu LCD menampilkan waktu dan hasilnya. Versi terbarunya memakai ESP32." } },
                   { h: { en: "Handling false readings", id: "Mencegah salah baca" },
                     t: { en: "The vibration sensor only counts when it sends at least three pulses within 25 milliseconds, so small shakes are ignored.",
                          id: "Getaran baru dihitung kalau sensor mengirim sedikitnya tiga pulsa dalam 25 milidetik, jadi goyangan kecil diabaikan." } }],
                 code: { text: ["// g = 2h / t²",
                                "gravitasi = (2.0 * tinggiM) / (waktu * waktu);",
                                "",
                                "// a = 2s / t²",
                                "percepatan = (2.0 * s) / (waktu * waktu);"].join("\n"),
                         note: { en: "The two formulas used: gravity from the drop height, and acceleration from the length of the inclined plane.",
                                 id: "Dua rumus yang dipakai: gravitasi dari tinggi jatuh, dan percepatan dari panjang bidang miring." } },
                 components: { en: "ESP32, SW-402 vibration sensor, servo, 3 buttons, 16x2 LCD",
                               id: "ESP32, sensor getar SW-402, servo, 3 tombol, LCD 16x2" }, result: "", github: "", video: "" },
  stress:      { problem: "", role: "", components: "", result: "", github: "", video: "" },
  windtrainer: { problem: "", role: "", components: "", result: "", github: "", video: "" },
  aquarium: { problem: "", role: "",
                 story: [
                   { h: { en: "Goal", id: "Tujuan" },
                     t: { en: "Watch the water condition and correct it automatically.",
                          id: "Memantau kondisi air dan memperbaikinya secara otomatis." } },
                   { h: { en: "How it works", id: "Cara kerja" },
                     t: { en: "An ESP32 reads temperature, pH and turbidity. For pH it takes ten readings and averages the six in the middle, so the value is steadier.",
                          id: "ESP32 membaca suhu, pH, dan kekeruhan. Untuk pH, sepuluh bacaan diambil lalu enam nilai tengahnya dirata-rata supaya hasilnya lebih stabil." } },
                   { h: { en: "Decision", id: "Pengambilan keputusan" },
                     t: { en: "Temperature and pH are each split into five levels, which gives 25 Fuzzy Logic rules. The result sets how hard the acid, base, heating and cooling motors work.",
                          id: "Suhu dan pH masing-masing dibagi lima tingkat, sehingga ada 25 aturan Fuzzy Logic. Hasilnya menentukan seberapa kuat motor asam, basa, pemanas, dan pendingin bekerja." } },
                   { h: { en: "Monitoring", id: "Pemantauan" },
                     t: { en: "The readings are sent to Firebase and shown live on a web page.",
                          id: "Hasil bacaan dikirim ke Firebase dan tampil langsung di halaman web." } }],
                 code: { text: ["fuzzyTest->setInput(1, suhuC);",
                                "fuzzyTest->setInput(2, pH);",
                                "fuzzyTest->fuzzify();",
                                "",
                                "float outAsam   = fuzzyTest->defuzzify(1);",
                                "float outBasa   = fuzzyTest->defuzzify(2);",
                                "float outPanas  = fuzzyTest->defuzzify(3);",
                                "float outDingin = fuzzyTest->defuzzify(4);",
                                "",
                                "hidupkanPompa(in1, in2, enA, outAsam);"].join("\n"),
                         note: { en: "Two sensor values go in and four motor strengths come out. The last line drives the acid motor.",
                                 id: "Dua nilai sensor masuk, empat kekuatan motor keluar. Baris terakhir menjalankan motor asam." } },
                 components: { en: "ESP32, temperature, pH and turbidity sensors, 6 motor outputs, Firebase",
                               id: "ESP32, sensor suhu, pH, dan kekeruhan, 6 keluaran motor, Firebase" }, result: "", github: "", video: "" }
};
const CONTEXT = {
  ta: { en: "Final-year project, Universitas Tadulako", id: "Tugas akhir, Universitas Tadulako" },
  fr: { en: "Freelance work, Wizzy Project", id: "Pekerjaan freelance, Wizzy Project" },
  own: { en: "Personal project, Wizzy", id: "Project pribadi, Wizzy" },
  biz: { en: "My own service business, Altech_Store", id: "Usaha jasa saya, Altech_Store" }
};
const WA = "https://wa.me/6282192549690?text=";
const root = document.documentElement;
const $ = id => document.getElementById(id);
const isId = () => root.lang === "id";

/* Ambil teks sesuai bahasa yang sedang tampil */
function textOf(el) {
  const spans = [...el.children].filter(c => c.lang);
  const src = spans.length ? spans.find(c => c.lang === root.lang) || spans[0] : el;
  return src.textContent.replace(/\s+/g, " ").trim();
}

/* ---------- Bahasa ---------- */
/* Teks untuk pembaca layar ikut berganti bahasa. Foto memakai keterangannya, project memakai judulnya. */
function translateLabels() {
  [["alt", "altId"], ["aria-label", "labelId"]].forEach(([attr, key]) =>
    document.querySelectorAll(key === "altId" ? "[data-alt-id]" : "[data-label-id]").forEach(el => {
      el.dataset.en = el.dataset.en || el.getAttribute(attr);
      el.setAttribute(attr, isId() ? el.dataset[key] : el.dataset.en);
    }));
  document.querySelectorAll("[data-ph-id]").forEach(el => { el.placeholder = isId() ? el.dataset.phId : el.dataset.phEn; });
  document.querySelectorAll(".project").forEach(card => {
    const title = textOf(card.querySelector("h3"));
    card.querySelector("img").alt = title;
    card.querySelector(".open").setAttribute("aria-label", title);
  });
  document.querySelectorAll(".gallery figure").forEach(f => {
    const caption = textOf(f.querySelector("figcaption"));
    f.querySelector("img").alt = caption;
    f.querySelector(".zoom").setAttribute("aria-label", caption);
  });
}
function setLang(lang) {
  root.lang = lang;
  try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
  document.querySelectorAll("[data-set]").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.set === lang)));
  translateLabels();
}
document.querySelectorAll("[data-set]").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.set)));
document.querySelectorAll("[data-set]").forEach(b =>
  b.setAttribute("aria-pressed", String(b.dataset.set === root.lang)));
translateLabels();

/* ---------- Atur tampilan: warna, mode terang/gelap, animasi. Pilihannya diingat di perangkat pengunjung ---------- */
const LOOK = { color: ["color", "biru"], mode: ["theme", "light"], motion: ["motion", "on"] };
function setLook(name, value, save) {
  const key = LOOK[name][0];
  root.dataset[key] = value;
  if (save) try { localStorage.setItem("portfolio-" + key, value); } catch (e) {}
  const radio = document.querySelector('#look input[name="' + name + '"][value="' + value + '"]');
  if (radio) radio.checked = true;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--deep").trim();
}
Object.keys(LOOK).forEach(name => {
  const now = root.dataset[LOOK[name][0]], known = document.querySelector('#look input[name="' + name + '"][value="' + now + '"]');
  setLook(name, known ? now : LOOK[name][1]);
});
const toggleTheme = () => setLook("mode", root.dataset.theme === "dark" ? "light" : "dark", true);
const calm = () => root.dataset.motion === "off" || matchMedia("(prefers-reduced-motion: reduce)").matches;
$("look").addEventListener("change", e => setLook(e.target.name, e.target.value, true));
function toggleLook(open) {
  $("look").hidden = !open;
  $("lookOpen").setAttribute("aria-expanded", String(open));
  if (open) toggleMenu(false);
}
$("lookOpen").addEventListener("click", () => toggleLook($("look").hidden));
document.addEventListener("click", e => { if (!e.target.closest("#look, #lookOpen")) toggleLook(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("look").hidden) { toggleLook(false); $("lookOpen").focus(); } });

/* ---------- Menu HP ---------- */
const menu = document.querySelector(".menu"), nav = $("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });

/* ---------- Dialog ---------- */
document.querySelectorAll("dialog").forEach(d => {
  d.querySelector(".close").addEventListener("click", () => d.close());
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

let shown = null;
function openProject(card) {
  shown = card;
  const data = PROJECT_DETAILS[card.dataset.key] || {}, id = isId();
  const pick = v => (v && typeof v === "object") ? (id ? v.id : v.en) : v;
  const title = textOf(card.querySelector("h3")), photo = card.querySelector("img");
  $("pdImage").src = photo.src;
  $("pdImage").alt = title;
  $("pdTitle").textContent = title;
  $("pdText").textContent = textOf(card.querySelector(".desc"));
  /* Gaya majalah: judul besar, angka besar, satu kalimat kutipan */
  const mag = !!data.figures;
  document.querySelector(".pd").classList.toggle("mag", mag);
  $("pdKicker").textContent = mag ? pick(CONTEXT[card.dataset.context]) : "";
  $("pdQuote").textContent = mag ? pick(data.quote) : "";
  $("pdFigures").replaceChildren(...(data.figures || []).map(([n, t]) => {
    const row = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = pick(t); dd.textContent = n; row.append(dt, dd);
    return row;
  }));

  const facts = [
    [id ? "Konteks" : "Context", pick(CONTEXT[card.dataset.context])],
    [id ? "Masalah" : "Problem", pick(data.problem)],
    [id ? "Peran saya" : "My role", pick(data.role)],
    [id ? "Teknologi" : "Technology", textOf(card.querySelector(".tech"))],
    [id ? "Fitur" : "Features", pick(data.features)],
    [id ? "Komponen" : "Components", pick(data.components)],
    [id ? "Hasil uji" : "Test results", pick(data.result)]
  ].filter(f => f[1]);
  $("pdFacts").replaceChildren(...facts.map(([k, v]) => {
    const row = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = k; dd.textContent = v; row.append(dt, dd);
    return row;
  }));

  /* Studi kasus: langkah bernomor, hasil uji jarak digambar sebagai deret kotak */
  const make = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
  $("pdStory").replaceChildren(...(data.story || []).map(s => {
    const li = make("li");
    li.append(make("h4", pick(s.h)), make("p", pick(s.t)));
    if (s.test) {
      const row = make("div", "", "test"), { from, to, step, ok, unit } = s.test;
      for (let v = from; v <= to; v += step) row.append(make("span", v, ok.includes(v) ? "ok" : ""));
      row.setAttribute("role", "img");
      row.setAttribute("aria-label", (id ? "Terbaca pada " : "Read at ") + ok.join(", ") + " " + unit);
      li.append(row, make("p", id ? "Jarak dalam " + unit + ". Kotak emas: terbaca." : "Distance in " + unit + ". Gold: code was read.", "test-note"));
    }
    return li;
  }));
  document.querySelector(".pd").classList.toggle("long", !!data.story);
  $("pdCode").hidden = !data.code;
  if (data.code) {
    const pre = make("pre", data.code.text);
    pre.tabIndex = 0;   /* bisa digeser dengan keyboard */
    $("pdCode").replaceChildren(make("h4", id ? "Cuplikan kodenya" : "From the code"), pre, make("p", pick(data.code.note)));
  }

  const ask = id ? "Halo Wisnu, saya ingin bertanya tentang project " + title + "."
                 : "Hello Wisnu, I'd like to ask about your project: " + title + ".";
  const links = [
    [data.paper, id ? "Baca jurnal" : "Read the paper"],
    [data.github, id ? "Lihat kode" : "View code"],
    [data.video, id ? "Tonton demo" : "Watch demo"],
    [WA + encodeURIComponent(ask), id ? "Tanya project ini" : "Ask about this project"]
  ].filter(l => l[0]);
  $("pdActions").replaceChildren(...links.map(([href, label], n) => {
    const a = document.createElement("a");
    a.href = href; a.target = "_blank"; a.rel = "noopener"; a.className = n ? "btn" : "btn solid"; a.textContent = label;
    return a;
  }));
  const copy = document.createElement("button");
  copy.type = "button"; copy.className = "btn"; copy.textContent = id ? "Salin link" : "Copy link";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      copy.textContent = id ? "Link tersalin" : "Link copied";
    } catch (e) { prompt(id ? "Salin link ini:" : "Copy this link:", location.href); }
  });
  $("pdActions").append(copy);
  history.replaceState(null, "", "#project-" + card.dataset.key);
  /* Project web: gambar layar tampil utuh, gambar tambahan di bawahnya */
  document.querySelector(".pd").classList.toggle("screen", !!data.shots);
  $("pdShots").replaceChildren(...(data.shots || []).map(([src, cap]) => {
    const f = document.createElement("figure"), i = document.createElement("img"), t = document.createElement("figcaption");
    i.src = src; i.alt = t.textContent = pick(cap); f.append(i, t);
    return f;
  }));
  if (data.note) {
    const n = document.createElement("p");
    n.textContent = pick(data.note);
    $("pdShots").append(n);
  }
  const box = $("projectDialog");
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
/* Foto kartu tumbuh menjadi foto di rincian. Satu gambar tiruan digerakkan di lapisan teratas, sekitar sepertiga detik */
let growing = null;
async function growProject(card) {
  const from = card.querySelector(".open").getBoundingClientRect(), small = card.querySelector(".open img"), big = $("pdImage"), box = $("projectDialog");
  const move = !calm() && "showPopover" in HTMLElement.prototype;
  box.classList.toggle("grow", move);
  openProject(card);
  if (!move) return;
  if (growing) growing.cancel();
  big.style.visibility = "hidden";
  await Promise.race([big.decode().catch(() => {}), new Promise(r => setTimeout(r, 250))]);
  const to = big.getBoundingClientRect(), fly = document.createElement("img");
  const at = (r, img, radius) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", objectPosition: getComputedStyle(img).objectPosition, borderRadius: radius });
  fly.src = big.src; fly.alt = ""; fly.className = "fly"; fly.popover = "manual";
  document.body.append(fly);
  fly.showPopover();
  const run = growing = fly.animate([at(from, small, "16px"), at(to, big, "0px")], { duration: 360, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "both" });
  const done = () => { fly.remove(); big.style.visibility = ""; box.removeEventListener("close", stop); if (growing === run) growing = null; };
  const stop = () => run.cancel();
  box.addEventListener("close", stop);
  run.finished.then(done, done);
}
const cards = [...document.querySelectorAll(".project")];
/* Tombol sebelumnya/berikutnya mengikuti project yang sedang tampil */
function stepProject(n) {
  const visible = cards.filter(c => !c.hidden), list = visible.includes(shown) ? visible : cards;
  openProject(list[(list.indexOf(shown) + n + list.length) % list.length]);
}

/* ---------- Saring dan cari project, bidangnya ditulis di data-field pada tiap kartu ---------- */
const filters = [...document.querySelectorAll("[data-filter]")];
let field = "";
function filterProjects() {
  const words = $("projectSearch").value.toLowerCase().split(/\s+/).filter(Boolean);
  let total = 0;
  document.querySelectorAll(".projects").forEach(g => {
    let n = 0;
    g.querySelectorAll(".project").forEach(c => {
      const text = c.textContent.toLowerCase();
      c.hidden = (field && !c.dataset.field.split(" ").includes(field)) || !words.every(w => text.includes(w));
      if (!c.hidden) n++;
    });
    g.hidden = !n;
    total += n;
  });
  $("noProjects").hidden = total > 0;
}
filters.forEach(b => b.addEventListener("click", () => {
  field = b.dataset.filter;
  filters.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  reflow(filterProjects);
}));
$("projectSearch").addEventListener("input", () => reflow(filterProjects));
/* Jumlah project di tiap tombol saring */
filters.forEach(b => {
  const n = document.createElement("span");
  n.className = "count";
  n.textContent = [...document.querySelectorAll("[data-field]")].filter(c => !b.dataset.filter || c.dataset.field.split(" ").includes(b.dataset.filter)).length;
  b.append(n);
});
/* Kartu yang tersisa bergeser ke tempat barunya */
function reflow(change) {
  const all = [...document.querySelectorAll(".projects .project")];
  const before = new Map(all.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()]));
  change();
  if (calm()) return;
  all.filter(c => !c.hidden).forEach(c => {
    const a = before.get(c), b = c.getBoundingClientRect();
    if (!a) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    else if (a.left !== b.left || a.top !== b.top)
      c.animate([{ transform: "translate(" + (a.left - b.left) + "px," + (a.top - b.top) + "px)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
  });
}
document.querySelectorAll("[data-project]").forEach(b =>
  b.addEventListener("click", () => stepProject(Number(b.dataset.project))));
$("projectDialog").addEventListener("keydown", e => {
  if (e.key === "ArrowRight") stepProject(1);
  if (e.key === "ArrowLeft") stepProject(-1);
});
document.querySelectorAll(".project").forEach(card => {
  card.querySelectorAll(".open").forEach(b => b.addEventListener("click", () => growProject(card)));
});

document.querySelectorAll("[data-open]").forEach(b =>
  b.addEventListener("click", () => openProject(document.querySelector('[data-key="' + b.dataset.open + '"]'))));

/* ---------- Link langsung ke project, contoh: #project-gas ---------- */
function openFromLink() {
  const card = cards.find(c => location.hash === "#project-" + c.dataset.key);
  if (card) openProject(card);
}
$("projectDialog").addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
addEventListener("hashchange", openFromLink);
openFromLink();

let sendPackage = () => {};   /* diisi oleh simulasi, dipakai juga oleh konsol */

/* ---------- Simulasi robot, mengikuti denah dan diagram alir di jurnal ---------- */
(function () {
  const START = { x: 348, y: 211, a: 0 };
  const ROW = { A: 65, B: 138, C: 211, D: 284, E: 357 };
  const robot = $("robot"), cargo = $("cargo"), beam = $("beam"), eye = $("eye"), delivered = $("delivered");
  const lcd = $("lcd").children, steps = [...document.querySelectorAll(".code [data-step]")], how = [...document.querySelectorAll(".how li")];
  const packages = [...document.querySelectorAll("#packages .pkg")];
  const slots = packages.map(p => Number(p.getAttribute("transform").match(/\d+/)[0]));
  const buttons = [...document.querySelectorAll("[data-target]")];
  let speed = 1;
  const wait = ms => new Promise(done => setTimeout(done, ms / speed));
  const pos = { ...START }, count = {};
  let next = 0, busy = false, queue = [], auto = false, sent = 0, began = 0;

  /* LCD 16x2 seperti di robotnya */
  function show(en, id) {
    const t = isId() ? id : en;
    lcd[0].textContent = t[0]; lcd[1].textContent = t[1] || "\u00a0";
  }
  const step = n => [steps, how].forEach(list => list.forEach((li, i) => {
    li.classList.toggle("now", i === n);
    li.classList.toggle("done", i < n);
  }));
  const idle = () => show(["READY", "CHOOSE TARGET"], ["SIAP", "PILIH TUJUAN"]);
  const draw = () => robot.setAttribute("transform", "translate(" + pos.x + " " + pos.y + ") rotate(" + pos.a + ")");
  function arms(closed) {
    $("arm-l").setAttribute("transform", "translate(0 " + (closed ? 0 : -5) + ")");
    $("arm-r").setAttribute("transform", "translate(0 " + (closed ? 0 : 5) + ")");
  }
  function move(to, speed) {
    const from = { ...pos }, goal = { ...pos, ...to };
    const time = Math.max(Math.hypot(goal.x - from.x, goal.y - from.y) / (speed || 170), Math.abs(goal.a - from.a) / 230) * 1000 / speed;
    if (calm() || !time) { Object.assign(pos, goal); draw(); return wait(120); }
    return new Promise(done => {
      const t0 = performance.now();
      (function frame(now) {
        const k = Math.min(1, Math.max(0, (now - t0) / time)), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k);
        ["x", "y", "a"].forEach(v => { pos[v] = from[v] + (goal[v] - from[v]) * e; });
        draw();
        k < 1 ? requestAnimationFrame(frame) : done();
      })(t0);
    });
  }

  async function run(target) {
    /* Tombol yang ditekan saat robot bekerja dijalankan setelahnya */
    if (busy) { queue = [target]; auto = false; mark(); return; }
    busy = true; current = target; mark();
    $("callTarget").textContent = '"' + target + '"';
    if (next === packages.length) {
      next = sent = 0;
      delivered.replaceChildren();
      Object.keys(count).forEach(k => delete count[k]);
      packages.forEach(p => p.setAttribute("visibility", "visible"));
    }
    const pkg = packages[next], x = slots[next], no = next + 1;
    document.querySelectorAll(".bins > g").forEach(g => g.classList.remove("goal"));

    step(0); show(["CALIBRATING", "LINE SENSORS"], ["KALIBRASI", "SENSOR GARIS"]);
    await wait(900);
    step(1); arms(false); show(["FOLLOWING LINE", "TO PACKAGE " + no], ["IKUTI GARIS", "KE PAKET " + no]);
    await move({ x: x - 80 });
    step(2); show(["SCANNING QR", "AT 20 CM"], ["SCAN QR CODE", "JARAK 20 CM"]);
    beam.setAttribute("visibility", "visible");
    await wait(1000);
    eye.setAttribute("fill", "#fff"); beam.setAttribute("fill", "#fff");
    $("bin-" + target).classList.add("goal");
    show(["QR READ", "TARGET: " + target], ["QR TERBACA", "TUJUAN: " + target]);
    await wait(1000);
    beam.setAttribute("visibility", "hidden"); beam.setAttribute("fill", "#ff5a26"); eye.setAttribute("fill", "#ff5a26");
    step(3); show(["PICKING UP", "PACKAGE " + no], ["AMBIL", "PAKET " + no]);
    await move({ x: x - 43 }, 90);
    arms(true);
    const held = pkg.cloneNode(true);
    held.setAttribute("transform", "translate(43 0)");
    cargo.replaceChildren(held); cargo.setAttribute("visibility", "visible");
    pkg.setAttribute("visibility", "hidden");
    await wait(450);
    step(4); show(["DELIVERING", "TO TARGET " + target], ["MENGANTAR", "KE TUJUAN " + target]);
    await move({ x: START.x });
    await move({ a: 180 });
    await move({ y: ROW[target] });          /* roda mecanum: bergeser menyamping tanpa berbelok */
    await move({ x: 88 });
    arms(false);
    const n = count[target] = (count[target] || 0) + 1, left = pkg.cloneNode(true);
    left.setAttribute("visibility", "visible");
    left.setAttribute("transform", "translate(" + (45 - (n - 1) * 5) + " " + (ROW[target] - (n - 1) * 4) + ")");
    delivered.append(left);
    cargo.setAttribute("visibility", "hidden");
    sent = no; mark();
    show(["PACKAGE " + no, "SORTED TO " + target], ["PAKET " + no, "SAMPAI DI " + target]);
    await wait(900);
    step(5); show(["RETURNING", "TO START"], ["KEMBALI", "KE START"]);
    await move({ x: START.x }, 230);
    await move({ y: START.y }, 230);
    await move({ a: 0 });
    next++;
    step(-1); idle();
    busy = false; current = null;
    const more = queue.shift();
    if (!more && auto) { auto = false; began = Math.round((performance.now() - began) / 1000); mark(began); }
    else mark();
    if (more) run(more);
  }
  let current = null;
  /* Isi QR tiap paket saat disortir semua */
  const QR = ["C", "A", "E", "B", "D"];
  function mark(seconds) {
    buttons.forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.target === current));
      b.classList.toggle("queued", !auto && b.dataset.target === queue[0]);
    });
    const id = isId();
    $("sortStat").textContent = (id ? "Terkirim " : "Delivered ") + sent + (id ? " dari " : " of ") + packages.length + (seconds ? (id ? " dalam " + seconds + " detik" : " in " + seconds + " seconds") : "");
    document.querySelectorAll("#sortAll span").forEach(s => {
      s.textContent = auto ? (s.lang === "id" ? "Hentikan" : "Stop") : (s.lang === "id" ? "Sortir semua paket" : "Sort every package");
    });
  }
  buttons.forEach(b => b.addEventListener("click", () => {
    $("lcd").setAttribute("aria-live", "polite");
    run(b.dataset.target);
  }));
  $("sortAll").addEventListener("click", () => {
    if (auto) { auto = false; queue = []; mark(); return; }   /* paket yang sedang dibawa tetap diantar */
    const from = busy ? next + 1 : next % packages.length;
    queue = QR.slice(from); auto = queue.length > 0; began = performance.now();
    if (!auto) { queue = [...QR]; auto = true; }
    if (!busy) run(queue.shift()); else mark();
  });
  document.querySelectorAll("[data-speed]").forEach(b => b.addEventListener("click", () => {
    speed = Number(b.dataset.speed);
    document.querySelectorAll("[data-speed]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  }));
  sendPackage = run;
  /* Satu kali jalan sendiri saat simulasinya pertama terlihat */
  const first = new IntersectionObserver(e => {
    if (!e[0].isIntersecting) return;
    first.disconnect();
    if (!busy && !calm()) run("B");
  }, { threshold: .5 });
  first.observe(document.querySelector(".demo svg"));
  document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => { if (!busy) idle(); mark(); }));
  arms(false); idle(); mark();
})();

/* ---------- Pencarian cepat: Ctrl+K atau / ---------- */
(function () {
  const box = $("findDialog"), input = $("findInput"), list = $("findList");
  let shownItems = [], at = 0;
  const go = href => () => { location.hash = href; };
  function items() {
    const id = isId(), L = (en, ind) => id ? ind : en;
    const section = [...document.querySelectorAll("main > section[id]")].map(s => [textOf(s.querySelector("h2")), L("Section", "Bagian"), go("#" + s.id)]);
    const project = cards.map(c => [textOf(c.querySelector("h3")), "Project", () => openProject(c), c.textContent]);
    return [...project, ...section,
      [L("Share this portfolio", "Bagikan portofolio"), "QR", () => document.querySelector("[data-share]").click()],
      [L("Open CV", "Buka CV"), "PDF", () => document.querySelector('.hero a[lang="' + root.lang + '"]').click()],
      [L("Switch to Indonesian", "Ganti ke bahasa Inggris"), L("Action", "Aksi"), () => document.querySelector('[data-set="' + (id ? "en" : "id") + '"]').click()],
      [L("Presentation mode", "Mode presentasi"), L("Action", "Aksi"), () => $("present").click()],
      [L("Switch light or dark mode", "Ganti mode terang atau gelap"), L("Action", "Aksi"), toggleTheme]];
  }
  function mark(n) {
    at = n;
    [...list.children].forEach((li, i) => li.setAttribute("aria-selected", String(i === n)));
    const li = list.children[n];
    if (li) { input.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); }
    else input.removeAttribute("aria-activedescendant");
  }
  function choose(n) {
    const item = shownItems[n];
    if (!item) return;
    box.close();
    item[2]();
  }
  function render() {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    shownItems = items().filter(i => words.every(w => (i[0] + " " + i[1] + " " + (i[3] || "")).toLowerCase().includes(w)));
    list.replaceChildren(...shownItems.map((item, n) => {
      const li = document.createElement("li"), kind = document.createElement("span");
      li.id = "find-" + n; li.setAttribute("role", "option");
      kind.textContent = item[1]; li.append(item[0], kind);
      li.addEventListener("click", () => choose(n));
      li.addEventListener("pointermove", () => { if (at !== n) mark(n); });
      return li;
    }));
    $("findNone").hidden = shownItems.length > 0;
    mark(0);
  }
  function open() {
    if (document.querySelector("dialog[open]")) return;
    input.value = ""; box.showModal(); render(); input.focus();
  }
  $("findOpen").addEventListener("click", open);
  input.addEventListener("input", render);
  input.addEventListener("keydown", e => {
    const n = shownItems.length;
    if (e.key === "ArrowDown" && n) { e.preventDefault(); mark((at + 1) % n); }
    if (e.key === "ArrowUp" && n) { e.preventDefault(); mark((at - 1 + n) % n); }
    if (e.key === "Enter") { e.preventDefault(); choose(at); }
  });
  addEventListener("keydown", e => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
  });
})();

/* ---------- Keahlian: tampilkan project yang memakainya ---------- */
document.querySelectorAll("[data-skill]").forEach(b => b.addEventListener("click", () => {
  filters.find(f => !f.dataset.filter).click();
  $("projectSearch").value = b.dataset.skill;
  filterProjects();
  $("project").scrollIntoView();
}));

/* ---------- Bagikan portofolio ---------- */
const shareUrl = document.querySelector('link[rel="canonical"]').href;
document.querySelectorAll("[data-share]").forEach(b => b.addEventListener("click", () => {
  $("shareWa").href = "https://wa.me/?text=" + encodeURIComponent((isId() ? "Portofolio Wisnu Rahmat Dwi Putra, Electrical Engineer: " : "Portfolio of Wisnu Rahmat Dwi Putra, Electrical Engineer: ") + shareUrl);
  $("shareDialog").showModal();
}));
$("shareCopy").addEventListener("click", async () => {
  const label = [...$("shareCopy").children].find(c => c.lang === root.lang), old = isId() ? "Salin link" : "Copy link";
  try {
    await navigator.clipboard.writeText(shareUrl);
    label.textContent = isId() ? "Link tersalin" : "Link copied";
    setTimeout(() => { label.textContent = old; }, 2000);
  } catch (e) { prompt(isId() ? "Salin link ini:" : "Copy this link:", shareUrl); }
});

/* Klik cepat berturut-turut dihitung dari tujuan terakhir, bukan dari posisi yang masih bergerak */
function stepper(target) {
  let goal = null, timer;
  target.addEventListener("scrollend", () => { goal = null; });
  return (first, step, last) => {
    goal = Math.min(last, Math.max(0, goal === null ? first : goal + step));
    clearTimeout(timer);
    timer = setTimeout(() => { goal = null; }, 1500);
    return goal;
  };
}

/* ---------- Navigasi atas-bawah: tombol ke bagian sebelumnya dan berikutnya, titik untuk tiap bagian ---------- */
(function () {
  const box = $("updown"), [up, down] = box.querySelectorAll("button");
  const parts = [document.querySelector(".hero"), ...document.querySelectorAll("main > section[id]")];
  const dots = parts.map((part, i) => {
    const li = document.createElement("li"), a = document.createElement("a"), tip = document.createElement("span");
    a.href = i ? "#" + part.id : "#top";
    tip.innerHTML = i ? part.querySelector("h2").innerHTML : '<span lang="en">Start</span><span lang="id">Awal</span>';
    a.append(tip); li.append(a); $("sectionDots").append(li);
    return a;
  });
  const top = i => parts[i].getBoundingClientRect().top;
  let at = 0;
  function update() {
    const max = root.scrollHeight - innerHeight, end = scrollY > max - 4;
    at = 0;
    parts.forEach((p, i) => { if (top(i) <= 90) at = i; });
    if (end) at = parts.length - 1;
    dots.forEach((a, i) => i === at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    box.style.setProperty("--read", (max > 0 ? scrollY / max * 100 : 0).toFixed(1) + "%");
    up.disabled = scrollY < 8;
    down.disabled = end;
  }
  const go = i => i <= 0 ? scrollTo({ top: 0 }) : i < parts.length ? parts[i].scrollIntoView() : scrollTo({ top: root.scrollHeight });
  const next = stepper(document);
  up.addEventListener("click", () => go(next(top(at) < 0 ? at : at - 1, -1, parts.length)));
  down.addEventListener("click", () => go(next(at + 1, 1, parts.length)));
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* ---------- Slide foto lapangan ----------
   Titik fokus bergerak dari foto pertama (kiri) ke foto terakhir (kanan) seiring geseran,
   jadi setiap foto mendapat giliran tanpa ruang kosong di ujung. */
(function () {
  const reel = $("reel"), slides = [...reel.children], [prev, next] = document.querySelectorAll("[data-slide]");
  const bars = slides.map(() => $("slideBar").appendChild(document.createElement("i")));
  const center = s => s.offsetLeft + s.offsetWidth / 2;
  let at = -1;
  function measure() {
    const max = Math.max(1, reel.scrollWidth - reel.clientWidth), a = center(slides[0]), b = center(slides[slides.length - 1]) - max;
    return { max, a, b };
  }
  function update() {
    const { max, a, b } = measure(), x = reel.scrollLeft, focus = x + a + (b - a) * x / max;
    let best = 0;
    slides.forEach((s, i) => { if (Math.abs(center(s) - focus) < Math.abs(center(slides[best]) - focus)) best = i; });
    if (best === at) return;
    at = best;
    slides.forEach((s, i) => s.classList.toggle("on", i === at));
    bars.forEach((s, i) => s.classList.toggle("on", i <= at));
    $("slideCount").textContent = at + 1 + " / " + slides.length;
    prev.disabled = at === 0;
    next.disabled = at === slides.length - 1;
  }
  function go(i) {
    const { max, a, b } = measure(), s = slides[Math.min(slides.length - 1, Math.max(0, i))];
    reel.scrollTo({ left: (center(s) - a) / (1 + (b - a) / max), behavior: calm() ? "auto" : "smooth" });
  }
  const aim = stepper(reel), step = n => { const i = aim(at + n, n, slides.length - 1); go(i); return i; };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  reel.addEventListener("keydown", e => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) { e.preventDefault(); slides[step(n)].querySelector("button").focus({ preventScroll: true }); }
  });
  /* Tarik dengan tetikus; layar sentuh memakai geseran bawaan */
  let from = null, moved = false;
  reel.addEventListener("pointerdown", e => { moved = false; if (e.pointerType === "mouse" && !e.button) from = { x: e.clientX, left: reel.scrollLeft }; });
  addEventListener("pointermove", e => {
    if (!from) return;
    const d = e.clientX - from.x;
    if (Math.abs(d) > 6) { moved = true; reel.classList.add("drag"); }
    if (moved) reel.scrollLeft = from.left - d;
  });
  const drop = () => { if (from && moved) { reel.classList.remove("drag"); go(at); } from = null; };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);
  reel.addEventListener("dragstart", e => e.preventDefault());
  reel.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  reel.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* ---------- Ringkasan untuk perekrut ---------- */
$("briefOpen").addEventListener("click", () => $("briefDialog").showModal());
$("briefCopy").addEventListener("click", async () => {
  const text = [...$("briefText").children].map(d => textOf(d.firstElementChild) + ": " + textOf(d.lastElementChild)).join("\n") + "\n" + location.origin + location.pathname;
  const say = isId() ? "Ringkasan tersalin" : "Summary copied";
  try {
    await navigator.clipboard.writeText(text);
    const label = [...$("briefCopy").children].find(c => c.lang === root.lang), old = label.textContent;
    label.textContent = $("briefStatus").textContent = say;
    setTimeout(() => { label.textContent = old; $("briefStatus").textContent = ""; }, 2000);
  } catch (e) { prompt(isId() ? "Salin ringkasan ini:" : "Copy this summary:", text); }
});
$("robotGo").addEventListener("click", () => { $("tugas-akhir").scrollIntoView(); sendPackage("B"); });

/* ---------- Foto lapangan dan sertifikat ---------- */
let set = [], now = 0;
function showPhoto(i) {
  now = (i + set.length) % set.length;
  const img = set[now].querySelector("img");
  const cap = set[now].querySelector(".cap b") || set[now].parentElement.querySelector("figcaption");
  $("photoImage").src = img.src;
  $("photoCaption").textContent = $("photoImage").alt = textOf(cap);
}
document.querySelectorAll(".gallery, .certs").forEach(group => {
  const items = [...group.querySelectorAll(".zoom")];
  items.forEach((b, i) => {
    b.addEventListener("click", () => { set = items; showPhoto(i); $("photoDialog").showModal(); });
  });
});
document.querySelectorAll("[data-step]").forEach(b =>
  b.addEventListener("click", () => showPhoto(now + Number(b.dataset.step))));
$("photoDialog").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") showPhoto(now - 1);
  if (e.key === "ArrowRight") showPhoto(now + 1);
});
/* Geser foto besar dengan jari */
let swipe = null;
$("photoImage").addEventListener("touchstart", e => { swipe = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
$("photoImage").addEventListener("touchend", e => {
  const d = swipe === null ? 0 : e.changedTouches[0].clientX - swipe;
  if (Math.abs(d) > 50) showPhoto(now + (d < 0 ? 1 : -1));
  swipe = null;
});

/* ---------- Garis waktu: satu tahun tampil pada satu waktu ---------- */
(function () {
  const line = $("yearLine"), tabs = [...line.children];
  function show(i, focus) {
    i = (i + tabs.length) % tabs.length;
    tabs.forEach((b, n) => {
      b.setAttribute("aria-selected", String(n === i));
      b.tabIndex = n === i ? 0 : -1;
      b.classList.toggle("past", n < i);
      $(b.getAttribute("aria-controls")).hidden = n !== i;
    });
    line.style.setProperty("--done", i / (tabs.length - 1));
    if (focus) tabs[i].focus({ preventScroll: true });
  }
  tabs.forEach((b, i) => b.addEventListener("click", () => show(i)));
  line.addEventListener("keydown", e => {
    const at = tabs.indexOf(document.activeElement), to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); show(to, true); }
  });
  show(tabs.length - 1);
})();

/* ---------- Mode presentasi ----------
   Slide disusun dari isi halaman saat dibuka, jadi selalu sama dengan isi dan bahasa yang tampil. */
(function () {
  const box = $("presentDialog"), stage = $("presStage"), bar = $("presBar"), [prev, next] = box.querySelectorAll("[data-pres]");
  const one = (s, from = document) => from.querySelector(s), all = (s, from = document) => [...from.querySelectorAll(s)];
  const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
  let slides = [], at = 0, full = false;
  function slide(color, title, { text, tech, rows, pics, fit }) {
    const el = make("div", "pres-slide " + color), side = make("div", "pres-text"), pic = make("div", "pres-pic" + (fit ? " fit" : pics.length > 1 ? " many" : ""));
    side.append(make("h2", "", title));
    if (text) side.append(make("p", "", text));
    if (tech) side.append(make("p", "tech", tech));
    if (rows) {
      const dl = make("dl");
      rows.forEach(([k, v, more]) => {
        const row = make("div"), dd = make("dd", "", v);
        if (more) dd.append(make("small", "", more));
        row.append(make("dt", "", k), dd);
        dl.append(row);
      });
      side.append(dl);
    }
    pics.forEach(p => { const i = make("img"); i.src = p.src; i.alt = p.alt; i.style.objectPosition = p.style.objectPosition; pic.append(i); });
    el.append(side, pic);
    return el;
  }
  function build() {
    const project = (key, color) => {
      const c = one('[data-key="' + key + '"]');
      return slide(color, textOf(one("h3", c)), { text: textOf(one(".desc", c)), tech: textOf(one(".tech", c)), pics: [one("img", c)], fit: key !== "linetracer" });
    };
    const reel = all("#reel img"), awards = all("#prestasi .gallery img");
    return [
      slide("", textOf(one("h1")), { text: textOf(one(".lede")), tech: all(".roles li").map(textOf).join(", "), pics: [one(".hero-card img")] }),
      slide("blue", textOf(one("#profil h2")), { text: textOf(one("#profil .big")), pics: [one("#profil img")] }),
      slide("", textOf(one("#pengalaman h2")), { rows: all("#pengalaman .two .entry").map(e => [textOf(one(".when", e)), textOf(one("h4", e)), textOf(one(".role", e))]), pics: [reel[3]] }),
      project("linetracer", "gold"), project("wizzy", "blue"), project("altech", "orange"),
      slide("", textOf(one("#lapangan h2")), { rows: reel.slice(0, 6).map((p, i) => [String(i + 1), p.alt]), pics: reel.slice(0, 6) }),
      slide("gold", textOf(one("#prestasi h2")), { rows: all("#prestasi .years > div").map(d => [textOf(one("dt", d)), textOf(one("dd", d))]), pics: [awards[1]] }),
      slide("", textOf(one("#kontak h2")), { rows: all("#kontak .reach > div").map(d => [textOf(one("dt", d)), one("dd", d).textContent.trim()]), pics: [one("#shareDialog img")], fit: true })
    ];
  }
  function show(i) {
    at = Math.min(slides.length - 1, Math.max(0, i));
    stage.replaceChildren(slides[at]);
    [...bar.children].forEach((b, n) => b.classList.toggle("on", n <= at));
    $("presCount").textContent = at + 1 + " / " + slides.length;
    prev.disabled = at === 0;
    next.disabled = at === slides.length - 1;
  }
  $("present").addEventListener("click", async () => {
    slides = build();
    bar.replaceChildren(...slides.map(() => make("i")));
    /* Layar penuh kalau browser mengizinkan; kalau tidak, slide tetap memenuhi jendela */
    if (root.requestFullscreen && matchMedia("(min-width: 900px)").matches)
      await Promise.race([root.requestFullscreen().catch(() => {}), new Promise(r => setTimeout(r, 700))]);
    full = !!document.fullscreenElement;
    show(0);
    box.showModal();
    next.focus({ focusVisible: false });
  });
  document.addEventListener("fullscreenchange", () => {
    if (full && !document.fullscreenElement) { full = false; if (box.open) box.close(); }
    else if (!full && box.open && document.fullscreenElement) document.exitFullscreen();   /* izin datang terlambat: tetap di jendela */
  });
  box.addEventListener("close", () => { full = false; if (document.fullscreenElement) document.exitFullscreen(); });
  prev.addEventListener("click", () => show(at - 1));
  next.addEventListener("click", () => show(at + 1));
  document.addEventListener("keydown", e => {   /* di document: tombol yang baru nonaktif kehilangan fokus */
    if (!box.open) return;
    const to = { ArrowRight: at + 1, PageDown: at + 1, ArrowLeft: at - 1, PageUp: at - 1, Home: 0, End: slides.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); show(to); }
  });
  let from = null;
  stage.addEventListener("touchstart", e => { from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (!from) return;
    const dx = e.changedTouches[0].clientX - from[0], dy = e.changedTouches[0].clientY - from[1];
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at + (dx < 0 ? 1 : -1));
    from = null;
  });
})();

/* ---------- Form ke WhatsApp ---------- */
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("name").value.trim(), company = $("company").value.trim(), message = $("message").value.trim();
  const from = company ? name + ", " + company : name;
  const about = { job: ["a job vacancy", "lowongan kerja"], project: ["a project", "project"], question: ["a question", "pertanyaan"] }[e.target.purpose.value][isId() ? 1 : 0];
  const text = (isId() ? "Halo Wisnu, saya " + from + ". Saya menghubungi Anda tentang " : "Hello Wisnu, this is " + from + ". I am writing about ") + about + ".\n\n" + message;
  window.open(WA + encodeURIComponent(text), "_blank", "noopener");
});

/* ---------- Tandai menu sesuai bagian yang sedang dibaca ---------- */
const navLinks = [...nav.querySelectorAll("a")];
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a =>
    a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main > section").forEach(sec => watcher.observe(sec));

/* ---------- Tombol WhatsApp di HP: disembunyikan saat bagian Kontak terlihat ---------- */
new IntersectionObserver(entries => $("waBar").classList.toggle("off", entries[0].isIntersecting || entries[0].boundingClientRect.top < 0))
  .observe($("kontak"));
