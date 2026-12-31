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
     paper      : link jurnal
     github     : link repo        video : link video demo
   Teks dua bahasa: { en: "...", id: "..." }
   ========================================================= */
const PROJECT_DETAILS = {
  linetracer:  { problem: "", role: "",
                 components: { en: "GM65 scanner, 8 line sensors, 4 DC motors, mecanum wheels, stepper motor, 2 servos, 16x2 LCD, LiPo battery",
                               id: "Scanner GM65, 8 sensor garis, 4 motor DC, roda mecanum, motor stepper, 2 servo, LCD 16x2, baterai LiPo" },
                 result: { en: "QR Code read at 15 to 25 cm. Servo accuracy above 98%. Stepper runs from 9 V.",
                           id: "QR Code terbaca pada jarak 15 sampai 25 cm. Akurasi servo di atas 98%. Stepper bekerja mulai 9 V." },
                 paper: "https://doi.org/10.54757/fs.v15i1.752", github: "", video: "" },
  wizzy:       { problem: "", role: "",
                 features: { en: "Live GPS map, adjustable speed limit, speaker alarm, simulation mode for testing without moving the vehicle, and panels ready for temperature, humidity, air quality and voltage sensors",
                             id: "Peta GPS langsung, batas kecepatan yang bisa diatur, alarm lewat speaker, mode simulasi untuk menguji tanpa menjalankan kendaraan, serta panel yang siap dipakai untuk sensor suhu, kelembapan, kualitas udara, dan tegangan" },
                 components: { en: "Raspberry Pi 4, Beitian BN-808 GPS over USB, USB speaker for the alarm",
                               id: "Raspberry Pi 4, GPS Beitian BN-808 lewat USB, speaker USB untuk alarm" },
                 shots: [], result: "", github: "", video: "" },
  altech:      { problem: "", role: "",
                 features: { en: "Order form, price approval, progress updates, chat, invoices, password-protected admin dashboard, export to Excel",
                             id: "Form pesanan, persetujuan harga, kabar pengerjaan, chat, tagihan, dashboard admin dengan kata sandi, unduh ke Excel" },
                 components: "",
                 shots: [["project/altech-pesanan.jpg", { en: "Customer order page", id: "Halaman pesanan pelanggan" }],
                         ["project/altech-admin.jpg", { en: "Admin dashboard", id: "Dashboard admin" }]],
                 note: { en: "Screenshots show sample data.", id: "Data pada gambar hanya contoh." }, result: "", github: "", video: "" },
  threephase:  { problem: "", role: "", components: "", result: "", github: "", video: "" },
  hydroponic:  { problem: "", role: "", components: "", result: "", github: "", video: "" },
  oxygen:      { problem: "", role: "", components: "", result: "", github: "", video: "" },
  gas:         { problem: "", role: "", components: "", result: "", github: "", video: "" },
  physics:     { problem: "", role: "", components: "", result: "", github: "", video: "" },
  stress:      { problem: "", role: "", components: "", result: "", github: "", video: "" },
  windtrainer: { problem: "", role: "", components: "", result: "", github: "", video: "" },
  aquarium:    { problem: "", role: "", components: "", result: "", github: "", video: "" }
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
function setLang(lang) {
  root.lang = lang;
  try { localStorage.setItem("portfolio-lang", lang); } catch (e) {}
  document.querySelectorAll("[data-set]").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.set === lang)));
}
document.querySelectorAll("[data-set]").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.set)));
document.querySelectorAll("[data-set]").forEach(b =>
  b.setAttribute("aria-pressed", String(b.dataset.set === root.lang)));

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
    a.href = href; a.target = "_blank"; a.rel = "noopener"; a.className = n ? "btn line" : "btn dark"; a.textContent = label;
    return a;
  }));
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
const cards = [...document.querySelectorAll(".project")];
function stepProject(n) { openProject(cards[(cards.indexOf(shown) + n + cards.length) % cards.length]); }
document.querySelectorAll("[data-project]").forEach(b =>
  b.addEventListener("click", () => stepProject(Number(b.dataset.project))));
$("projectDialog").addEventListener("keydown", e => {
  if (e.key === "ArrowRight") stepProject(1);
  if (e.key === "ArrowLeft") stepProject(-1);
});
document.querySelectorAll(".project").forEach(card => {
  card.querySelectorAll(".open").forEach(b => b.addEventListener("click", () => openProject(card)));
  const photo = card.querySelector("button.open:not(.link)");
  photo.setAttribute("aria-label", card.querySelector("img").alt);
});

document.querySelectorAll("[data-open]").forEach(b =>
  b.addEventListener("click", () => openProject(document.querySelector('[data-key="' + b.dataset.open + '"]'))));

/* ---------- Simulasi robot, mengikuti denah dan diagram alir di jurnal ---------- */
(function () {
  const START = { x: 348, y: 211, a: 0 };
  const ROW = { A: 65, B: 138, C: 211, D: 284, E: 357 };
  const robot = $("robot"), cargo = $("cargo"), beam = $("beam"), eye = $("eye"), delivered = $("delivered");
  const lcd = $("lcd").children, steps = [...document.querySelectorAll(".steps li")];
  const packages = [...document.querySelectorAll("#packages .pkg")];
  const slots = packages.map(p => Number(p.getAttribute("transform").match(/\d+/)[0]));
  const buttons = [...document.querySelectorAll("[data-target]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const pos = { ...START }, count = {};
  let next = 0, busy = false;

  /* LCD 16x2 seperti di robotnya */
  function show(en, id) {
    const t = isId() ? id : en;
    lcd[0].textContent = t[0]; lcd[1].textContent = t[1] || "\u00a0";
  }
  const step = n => steps.forEach((li, i) => {
    li.classList.toggle("now", i === n);
    li.classList.toggle("done", i < n);
  });
  const idle = () => show(["READY", "CHOOSE TARGET"], ["SIAP", "PILIH TUJUAN"]);
  const draw = () => robot.setAttribute("transform", "translate(" + pos.x + " " + pos.y + ") rotate(" + pos.a + ")");
  function arms(closed) {
    $("arm-l").setAttribute("transform", "translate(0 " + (closed ? 0 : -5) + ")");
    $("arm-r").setAttribute("transform", "translate(0 " + (closed ? 0 : 5) + ")");
  }
  function move(to, speed) {
    const from = { ...pos }, goal = { ...pos, ...to };
    const time = Math.max(Math.hypot(goal.x - from.x, goal.y - from.y) / (speed || 170), Math.abs(goal.a - from.a) / 230) * 1000;
    if (calm.matches || !time) { Object.assign(pos, goal); draw(); return wait(120); }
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
    if (busy) return;
    busy = true;
    buttons.forEach(b => { b.disabled = true; });
    if (next === packages.length) {
      next = 0;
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
    eye.setAttribute("fill", "#35e07c"); beam.setAttribute("fill", "#35e07c");
    $("bin-" + target).classList.add("goal");
    show(["QR READ", "TARGET: " + target], ["QR TERBACA", "TUJUAN: " + target]);
    await wait(1000);
    beam.setAttribute("visibility", "hidden"); beam.setAttribute("fill", "#e5231b"); eye.setAttribute("fill", "#e5231b");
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
    show(["PACKAGE " + no, "SORTED TO " + target], ["PAKET " + no, "SAMPAI DI " + target]);
    await wait(900);
    step(5); show(["RETURNING", "TO START"], ["KEMBALI", "KE START"]);
    await move({ x: START.x }, 230);
    await move({ y: START.y }, 230);
    await move({ a: 0 });
    next++;
    step(-1); idle();
    buttons.forEach(b => { b.disabled = false; });
    busy = false;
  }
  buttons.forEach(b => b.addEventListener("click", () => run(b.dataset.target)));
  document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => { if (!busy) idle(); }));
  arms(false); idle();
})();

/* ---------- Panel MCB: satu saklar menyala, isinya tampil ---------- */
const tabs = [...document.querySelectorAll(".mcb")];
function flip(tab, focus) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    $(t.getAttribute("aria-controls")).hidden = !on;
  });
  if (focus) tab.focus();
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => flip(t));
  t.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); flip(tabs[(i + step + tabs.length) % tabs.length], true); }
  });
});
flip(tabs[0]);

/* ---------- Strip foto lapangan ---------- */
document.querySelectorAll("[data-scroll]").forEach(b => b.addEventListener("click", () => {
  const strip = document.querySelector(".gallery");
  strip.scrollBy({ left: Number(b.dataset.scroll) * strip.clientWidth * .7, behavior: "smooth" });
}));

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
    if (!b.querySelector(".cap")) b.setAttribute("aria-label", b.querySelector("img").alt);
    b.addEventListener("click", () => { set = items; showPhoto(i); $("photoDialog").showModal(); });
  });
});
document.querySelectorAll("[data-step]").forEach(b =>
  b.addEventListener("click", () => showPhoto(now + Number(b.dataset.step))));
$("photoDialog").addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") showPhoto(now - 1);
  if (e.key === "ArrowRight") showPhoto(now + 1);
});

/* ---------- Form ke WhatsApp ---------- */
$("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("name").value.trim(), company = $("company").value.trim(), message = $("message").value.trim();
  const from = company ? name + ", " + company : name;
  const text = (isId() ? "Halo Wisnu, saya " : "Hello Wisnu, this is ") + from + ".\n\n" + message;
  window.open(WA + encodeURIComponent(text), "_blank", "noopener");
});

/* ---------- Tandai menu sesuai bagian yang sedang dibaca ---------- */
const navLinks = [...nav.querySelectorAll("a")];
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a =>
    a.toggleAttribute("aria-current", a.hash === "#" + e.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main > section").forEach(sec => watcher.observe(sec));

/* ---------- Strip foto bisa ditarik dengan mouse ---------- */
(function () {
  const strip = document.querySelector(".gallery");
  let from = null;
  strip.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button === 0) from = { x: e.clientX, left: strip.scrollLeft };
  });
  addEventListener("pointermove", e => {
    if (!from) return;
    const dx = e.clientX - from.x;
    if (Math.abs(dx) > 6) strip.classList.add("drag");
    if (strip.classList.contains("drag")) strip.scrollLeft = from.left - dx;
  });
  addEventListener("pointerup", () => {
    from = null;
    setTimeout(() => strip.classList.remove("drag"), 0);
  });
})();

/* Project: empat terakhir disembunyikan sampai tombolnya ditekan */
{
  const list = document.querySelector(".projects"), more = $("moreProjects");
  list.classList.add("short");
  more.hidden = false;
  more.addEventListener("click", () => {
    list.classList.remove("short");
    more.hidden = true;
    cards[cards.length - 4].querySelector(".open").focus({ preventScroll: true });
  });
}
