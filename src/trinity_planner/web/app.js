const data = JSON.parse(document.getElementById("content").textContent),
  $ = (q) => document.querySelector(q),
  all = (q) => Array.from(document.querySelectorAll(q)),
  pages = data.pages,
  providers = data.providers,
  page = (id) => pages.find((p) => p.id === id),
  app = $("#app");
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const glyph = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z",
  graph:
    "M10 6a3 3 0 1 0-6 0 3 3 0 1 0 6 0M21 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0M10 18a3 3 0 1 0-6 0 3 3 0 1 0 6 0M10 7.5l5.5 3M10 16.5l5.5-3M7 9v6",
  prompts: "M4 4h16a1 1 0 0 1 1 1v12H9l-6 4V5a1 1 0 0 1 1-1M8 9h8M8 13h5",
  start: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  domain: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  workflow: "M4 4h6v6H4zM14 14h6v6h-6zM10 7h4q3 0 3 3v4M4 14h6v6H4zM7 10v4",
  tools:
    "M14 6a5 5 0 0 0-6 6L3 17a3 3 0 0 0 4 4l5-5a6 6 0 0 0 7-8l-4 4-3-3 4-4Z",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  panel: "M4 4h16q1 0 1 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 1-2M9 4v16",
  right: "m9 6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  arrow: "M4 12h16M14 6l6 6-6 6",
  drop: "M12 4v16M6 14l6 6 6-6",
  calendar:
    "M4 5h16q1 0 1 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 1-2M7 3v4M17 3v4M3 10h18M8 15h2M14 15h2",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  sun: "M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1",
  copy: "M10 9h9q2 0 2 2v8q0 2-2 2h-8q-2 0-2-2v-8q0-2 1-2M15 5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2",
  check: "m4 12 5 5L20 6",
  close: "M6 6l12 12M6 18 18 6",
  menu: "M4 6h16M4 12h16M4 18h16",
  sliders:
    "M3 7h3M12 7h9M3 17h9M18 17h3M12 7a3 3 0 1 0-6 0 3 3 0 1 0 6 0M18 17a3 3 0 1 0-6 0 3 3 0 1 0 6 0",
  terminal: "m5 6 6 6-6 6M13 18h7",
  edit: "M5 15 16 4q2-2 4 0t0 4L9 19l-6 2zM14 6l4 4",
  lead: "m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  review: "m12 2 8 4v6q0 6-8 10-8-4-8-10V6zM8.5 12l2 2.5 5-5",
  reset: "M4 5v6h6M4 11a8 8 0 1 1 2 7",
  page: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5",
  quota: "M3 17a10 10 0 1 1 18 0M12 14l5-5M12 15h.01",
  swap: "M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5",
  pause: "M8 5v14M16 5v14",
};
const icon = (name, n = 18) =>
  '<svg width="' +
  n +
  '" height="' +
  n +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  (glyph[name] || glyph.page) +
  '"/></svg>';
const mark = (k, i = 0) =>
  '<span class="mark t' + (i % 4) + '">' + icon(k, 20) + "</span>";
function vendor(k) {
  const art = {
    agy: '<path d="M3 21C7 20 9 6 14 6s7 14 11 15" fill="none" stroke="#1A489E" stroke-width="4.5" stroke-linecap="round"/><path d="M3 21Q6 19 8 14" fill="none" stroke="#63A7F2" stroke-width="4.5" stroke-linecap="round"/><path d="M21 16Q23 20 25 21" fill="none" stroke="#F76031" stroke-width="4.5" stroke-linecap="round"/>',
    claude: Array.from(
      { length: 12 },
      (_, i) =>
        '<path d="M14 14V' +
        ((i % 3) + 1) +
        '" stroke="currentColor" stroke-width="3.15" transform="rotate(' +
        i * 30 +
        ' 14 14)"/>',
    ).join(""),
    codex:
      '<path d="M6 22C0 20 1 11 6 10A8 8 0 0 1 22 10C29 11 28 22 21 22Z" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m9 11 4 4-4 3m6 0h4" stroke="currentColor" stroke-width="2" fill="none"/>',
  };
  return (
    '<span class="vendor ' +
    esc(k) +
    '">' +
    (Object.hasOwn(art, k)
      ? '<svg width="25" height="25" viewBox="0 0 28 28" aria-hidden="true">' +
        art[k] +
        "</svg>"
      : icon("terminal")) +
    "</span>"
  );
}

let dom = "business",
  level = "complex",
  selected = Object.keys(providers),
  node = "routing",
  timer,
  observer;
const compact = matchMedia("(max-width:880px)"),
  wide = () => !compact.matches;
const text = (id) =>
  ({
    home: "Rencana kerja",
    prompts: "Pustaka prompt",
    graph: "Peta pengetahuan",
  })[id] || page(id)?.title;
const option = (k, v, x) =>
  '<option value="' +
  k +
  '" ' +
  (k === x ? "selected" : "") +
  ">" +
  esc(v) +
  "</option>";
const a = (id, s) => '<a href="#' + id + '">' + esc(s || text(id)) + "</a>";
const label = (id) =>
  ({
    home: "Rencana kerja",
    graph: "Peta pengetahuan",
    prompts: "Pustaka prompt",
    start: "Mulai di sini",
    providers: "Paket dan kuota",
    handoff: "Serah terima",
    routing: "Pembagian peran",
    maintenance: "Tinjauan manual",
  })[id] || text(id);
const current = () => location.hash.slice(1) || "home";
const shortcuts = ["home", "prompts", "graph"];
let expanded = new Set(["Mulai"]);
function nav() {
  const q = $("#q").value.trim().toLowerCase(),
    id = current();
  const item = (k, short = false) =>
    '<a href="#' +
    k +
    '" class="navitem" ' +
    (k === id ? 'aria-current="page"' : "") +
    ">" +
    (short ? icon(k, 19) : "") +
    esc(label(k)) +
    "</a>";
  let html = "";
  if (q) {
    const hits = pages
      .filter((p) =>
        q
          .split(/\s+/)
          .every((w) =>
            [p.id, p.title, p.tags, p.body, label(p.id)]
              .join(" ")
              .toLowerCase()
              .includes(w),
          ),
      )
      .sort(
        (a, b) =>
          Number(b.title.toLowerCase().includes(q)) -
          Number(a.title.toLowerCase().includes(q)),
      );
    html =
      '<h2 role="status">' +
      hits.length +
      " hasil pencarian</h2>" +
      hits.map((p) => item(p.id)).join("") +
      (!hits.length
        ? '<p class="empty">Coba kata seperti “kuota” atau “riset”.</p>'
        : "");
  } else {
    html =
      shortcuts.map((k) => item(k, true)).join("") + "<hr><h2>Referensi</h2>";
    [...new Set(pages.map((p) => p.group))].forEach((g, i) => {
      const list = pages.filter(
        (p) => p.group === g && !shortcuts.includes(p.id),
      );
      if (list.some((p) => p.id === id)) expanded.add(g);
      html +=
        "<details " +
        (expanded.has(g) ? "open" : "") +
        '><summary><span class="row">' +
        icon(["start", "domain", "workflow", "tools"][i]) +
        (i === 0 ? "Dasar TRINITY" : esc(g)) +
        "</span>" +
        icon("right", 14) +
        '</summary><div class="branch">' +
        list.map((p) => item(p.id)).join("") +
        "</div></details>";
    });
  }
  $("nav").innerHTML = html;
  all("details").forEach((el, i) => {
    const name = [...new Set(pages.map((p) => p.group))][i];
    el.ontoggle = () => {
      if (el.isConnected) el.open ? expanded.add(name) : expanded.delete(name);
    };
  });
}
function hero(h, s) {
  return (
    '<div class="hero"><div><h1>' +
    esc(h) +
    "</h1><p>" +
    esc(s) +
    "</p></div></div>"
  );
}
function toast(msg) {
  clearTimeout(timer);
  $("#toast").textContent = msg;
  timer = setTimeout(() => ($("#toast").textContent = ""), 2500);
}
async function copyText(button, target) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(target.innerText);
    ok = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(target);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    try {
      ok = document.execCommand("copy");
    } catch {}
    if (ok) getSelection().removeAllRanges();
  }
  if (!ok) {
    toast("Teks dipilih. Tekan Ctrl+C atau pilih Salin.");
    return;
  }
  if (!button.classList.contains("done")) {
    const start = button.innerHTML;
    button.classList.add("done");
    button.innerHTML = icon("check", 16) + "Tersalin";
    setTimeout(() => {
      button.innerHTML = start;
      button.classList.remove("done");
    }, 1700);
  }
  toast("Teks disalin ke papan klip.");
}
function simulate(d, l, ids) {
  const cap = (k) => data.sim[d + "|" + k],
    order = Object.keys(providers)
      .filter((k) => ids.includes(k) && cap(k)[0])
      .sort((x, y) => Number(cap(y)[1]) - Number(cap(x)[1]));
  if (!order.length) return ["pause", []];
  let lead = order[0],
    rev = order.slice(1).find((k) => cap(k)[2]),
    other = order.slice(1).find((k) => k !== rev);
  if (l === "simple") return ["solo", [lead]];
  if (!rev) return ["self-check", [lead, lead]];
  if (l === "parallel" && other) return ["parallel", [lead, other, rev]];
  return ["pair", [lead, rev]];
}
function calc() {
  dom = $("#domain").value;
  level = $('input[name="level"]:checked').value;
  selected = all(".options input:checked").map((el) => el.value);
  let [mode, ids] = simulate(dom, level, selected);
  const labels = {
    pause: "Ditunda",
    solo: "Mandiri",
    "self-check": "Cek mandiri",
    pair: "Berpasangan",
    parallel: "Paralel",
  };
  $("#count").textContent = selected.length + " dipilih";
  const stage = (k, r, i) =>
    '<div class="stage ' +
    i +
    '">' +
    (i === "lead" ? waves() : "") +
    vendor(k) +
    "<div><strong>" +
    esc(providers[k].name) +
    "</strong><small>" +
    r +
    "</small></div>" +
    icon(i, 20) +
    "</div>";
  let flow = ids.length
    ? stage(ids[0], "Pemilik hasil", "lead")
    : mark("pause");
  if (mode === "parallel")
    flow =
      '<div class="stages">' +
      flow +
      stage(ids[1], "Bukti terpisah", "search") +
      "</div>";
  if (ids.length > 1)
    flow +=
      '<div class="connector ' +
      (mode === "parallel" ? "fork" : "") +
      '">' +
      icon("drop", 15) +
      "</div>" +
      stage(
        ids[ids.length - 1],
        mode === "self-check" ? "Pemeriksaan ulang" : "Pemeriksa independen",
        "review",
      );
  const info = {
    pause:
      "Pilih minimal satu AI yang mendukung bidang ini. Jika semua kuota habis, simpan pekerjaan dan lanjutkan nanti.",
    solo: "Gunakan satu AI untuk menyelesaikan tugas dan menjalankan tes penerimaan.",
    pair: "Satu AI menyiapkan hasil. AI kedua mengujinya dari sumber awal.",
    parallel:
      "Dua AI bekerja terpisah. Pemeriksa menguji kedua hasil sebelum digabungkan.",
    "self-check":
      "Gunakan sesi terpisah untuk menguji hasil. Pemeriksaan ini belum independen.",
  };
  $("#mode").textContent = labels[mode];
  $(".flow").innerHTML = flow + '<p class="outcome">' + info[mode] + "</p>";
  $(".resultfoot").innerHTML =
    '<span>Simulasi tanpa cek kuota</span><a href="#' +
    dom +
    '">Buka SOP ' +
    icon("arrow", 16) +
    "</a>";
  $(".cmdwrap").innerHTML =
    icon("terminal", 20) +
    "<code><strong>trinity-ai</strong> " +
    (ids.length
      ? "brief " + dom + " " + level + " --only " + selected.join(" ")
      : "status") +
    '</code><button class="copy" id="copy">' +
    icon("copy", 16) +
    "Salin perintah</button>";
  $("#copy").onclick = (e) => copyText(e.currentTarget, $(".cmdwrap code"));
}
function home() {
  app.innerHTML =
    hero(
      "Rencana kerja",
      "Pilih jenis tugas dan AI yang tersedia untuk membagi peran pengerjaan dan pemeriksaan.",
    ) +
    '<section class="planner panel" aria-label="Susun rencana"><div class="controls"><h2>' +
    icon("sliders", 20) +
    'Pengaturan tugas</h2><label for="domain">Bidang pekerjaan</label><div class="picker"><select id="domain">' +
    Object.entries(data.domains)
      .map(([k, v]) => option(k, v, dom))
      .join("") +
    "</select>" +
    icon("down") +
    "</div>" +
    '<fieldset id="level"><legend>Jenis tugas</legend><div class="levels">' +
    [
      ["simple", "Sederhana"],
      ["complex", "Verifikasi"],
      ["parallel", "Paralel"],
    ]
      .map(
        ([k, v]) =>
          '<label><input type="radio" name="level" value="' +
          k +
          '" ' +
          (level === k ? "checked" : "") +
          ">" +
          v +
          "</label>",
      )
      .join("") +
    "</div></fieldset>" +
    '<fieldset class="options"><legend>AI yang tersedia <span id="count"></span></legend>' +
    Object.entries(providers)
      .map(
        ([k, v]) =>
          '<label class="choice">' +
          vendor(k) +
          "<span>" +
          esc(v.name) +
          "<small>" +
          esc(v.plan === "Unspecified" ? "Paket belum ditentukan" : v.plan) +
          '</small></span><input type="checkbox" value="' +
          k +
          '" ' +
          (selected.includes(k) ? "checked" : "") +
          "></label>",
      )
      .join("") +
    "</fieldset></div>" +
    '<div class="result">' +
    waves() +
    '<div class="split"><h2>' +
    icon("workflow", 20) +
    'Pembagian peran</h2><span id="mode" class="badge"></span></div><div class="flow" aria-live="polite"></div><div class="resultfoot"></div></div><div class="cmdwrap"></div></section>' +
    '<h2 class="subhead">Akses cepat</h2><div class="quick">' +
    [
      ["prompts", "prompts", "Pustaka prompt"],
      ["handoff", "swap", "Serah terima"],
      ["providers", "quota", "Paket dan kuota"],
    ]
      .map(
        ([k, g, t], i) =>
          '<a href="#' + k + '">' + mark(g, i) + t + icon("right", 16) + "</a>",
      )
      .join("") +
    "</div>";
  $(".controls").onchange = calc;
  calc();
}
function prompts(p) {
  const src = document.createElement("div");
  src.innerHTML = p.html;
  app.innerHTML =
    "<article>" +
    hero(
      "Pustaka prompt",
      "Isi bagian dalam kurung siku, lalu salin prompt ke AI pilihan Anda. Isian hilang saat Anda berpindah halaman.",
    ) +
    '<div class="prompt-layout"></div><h2 class="subhead">Panduan terkait</h2><div class="links">' +
    p.links.map((k) => a(k)).join("") +
    "</div></article>";
  const grid = $(".prompt-layout");
  src.querySelectorAll("blockquote").forEach((quote, i) => {
    const card = document.createElement("section"),
      txt = quote.textContent.trim(),
      fields = [
        ...new Set(Array.from(txt.matchAll(/\[([^\]]+)\]/g), (m) => m[1])),
      ];
    card.className = "panel prompt";
    card.innerHTML =
      '<div class="row">' +
      mark(
        ["workflow", "terminal", "review", "search", "reset", "lead"][i],
        i,
      ) +
      "<h2>" +
      esc(quote.previousElementSibling.textContent) +
      '</h2></div><blockquote></blockquote><div class="custom" hidden>' +
      fields
        .map(
          (s) =>
            "<label>" +
            esc(s.charAt(0).toUpperCase() + s.slice(1)) +
            '<input type="text" autocomplete="off" maxlength="500" placeholder="[' +
            esc(s) +
            ']"></label>',
        )
        .join("") +
      '</div><div class="split">' +
      (fields.length
        ? '<button class="edit row" aria-expanded="false">' +
          icon("edit", 16) +
          "Sesuaikan</button>"
        : '<span class="fine">Siap digunakan</span>') +
      '<button class="copy">' +
      icon("copy", 16) +
      "Salin prompt</button></div>";
    grid.append(card);
    const box = card.querySelector("blockquote"),
      form = card.querySelector(".custom"),
      inputs = form.querySelectorAll("input"),
      edit = card.querySelector(".edit");
    function preview() {
      box.innerHTML = txt
        .split(/(\[[^\]]+\])/)
        .map((part) => {
          if (!part.startsWith("[")) return esc(part);
          const v = inputs[fields.indexOf(part.slice(1, -1))].value.trim();
          return "<mark>" + esc(v || part) + "</mark>";
        })
        .join("");
    }
    if (edit)
      edit.onclick = () => {
        form.hidden = !form.hidden;
        edit.setAttribute("aria-expanded", String(!form.hidden));
        edit.innerHTML =
          icon("edit", 16) + (form.hidden ? "Sesuaikan" : "Selesai");
        if (!form.hidden) inputs[0].focus();
      };
    form.oninput = preview;
    preview();
    card.querySelector(".copy").onclick = (e) => copyText(e.currentTarget, box);
  });
}
function article(p) {
  app.innerHTML =
    '<div class="read"><article class="prose panel"><div class="byline">' +
    icon("calendar", 16) +
    "Rilis " +
    esc(data.version) +
    '<a href="#graph" class="inline" id="openmap">' +
    icon("graph", 15) +
    "Lihat peta</a></div>" +
    p.html +
    '</article><div class="toc"><h2>Di halaman ini</h2></div></div>';
  $("#openmap").onclick = () => (node = p.id);
  enrichArticle(p);
  const headings = all("article h2");
  const toc = $(".toc");
  if (!headings.length) toc.hidden = true;
  headings.forEach((h, i) => {
    h.id = "bagian-" + i;
    h.tabIndex = -1;
    const link = document.createElement("a");
    link.textContent = h.textContent;
    link.href = "#" + h.id;
    link.onclick = (e) => {
      e.preventDefault();
      h.focus({ preventScroll: true });
      h.scrollIntoView();
    };
    toc.append(link);
  });
  all("article pre,article .scroll").forEach((e) => {
    if (e.scrollWidth > e.clientWidth) e.tabIndex = 0;
  });
  observer = new IntersectionObserver(
    (items) => {
      const active = items.find((i) => i.isIntersecting);
      if (active)
        all(".toc a").forEach((a) =>
          a.classList.toggle("current", a.hash === "#" + active.target.id),
        );
    },
    { rootMargin: "0px 0px -50% 0px" },
  );
  headings.forEach((h) => observer.observe(h));
}

let resizer;
const chartColors = ["var(--sea)", "var(--flame)", "var(--sky)", "var(--tide)"];
const pageGroups = [...new Set(pages.map((p) => p.group))];
const sectionIcon = (g) =>
  ["start", "domain", "workflow", "tools"][pageGroups.indexOf(g)];
const sectionTitle = (g) => (g === "Mulai" ? "Dasar TRINITY" : g);
function waves() {
  return '<svg class="surf" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 90"><path fill="currentColor" opacity=".13" d="M0 6C230 120 321 12 560 42S864 70 1000 15V90H0Z"/><path fill="currentColor" opacity=".16" d="M0 40C180 0 368 110 610 55S880 73 1000 41V90H0Z"/><path fill="currentColor" opacity=".24" d="M0 51C240 89 312 23 555 69S890 44 1000 68V90H0Z"/></svg>';
}
const chartHeading = (sym, title) =>
  "<h2>" + icon(sym, 20) + esc(title) + "</h2>";
function bars(records, unit, clickable = false) {
  const max = Math.max(1, ...records.map((r) => r.count));
  return (
    '<div class="bars">' +
    records
      .map((r, i) => {
        const tag = clickable ? "button" : "div";
        return (
          "<" +
          tag +
          ' class="baritem" ' +
          (clickable
            ? 'data-select="' +
              r.id +
              '" aria-label="Pusatkan ' +
              esc(r.name) +
              ", " +
              r.count +
              " " +
              unit +
              '"'
            : "") +
          '><span class="barname">' +
          esc(r.name) +
          '</span><span class="track" aria-hidden="true"><span style="width:' +
          (r.count / max) * 100 +
          '%"></span></span><b>' +
          r.count +
          "</b></" +
          tag +
          ">"
        );
      })
      .join("") +
    "</div>"
  );
}
function overview() {
  const groups = pageGroups.map((g) => ({
    g,
    items: pages.filter((p) => p.group === g),
  }));
  const total = pages.length;
  let offset = 0;
  const arcs = groups
    .map(({ items }, i) => {
      const length = (100 * items.length) / total,
        from = offset;
      offset += length;
      return (
        '<circle cx="60" cy="60" r="50" fill="none" stroke="' +
        chartColors[i % 4] +
        '" stroke-width="15" pathLength="100" stroke-dasharray="' +
        Math.max(0.1, length - 0.65) +
        ' 100" stroke-dashoffset="' +
        -from +
        '" transform="rotate(-90 60 60)"/>'
      );
    })
    .join("");
  const rows = groups
    .map(
      ({ items, g }, i) =>
        '<li><i style="--swatch:' +
        chartColors[i % 4] +
        '"></i>' +
        esc(sectionTitle(g)) +
        "<b>" +
        items.length +
        "</b></li>",
    )
    .join("");
  const leaders = [...pages]
    .sort(
      (a, b) =>
        b.backlinks.length - a.backlinks.length ||
        a.title.localeCompare(b.title, "id"),
    )
    .slice(0, 4)
    .map((p) => ({ id: p.id, name: p.title, count: p.backlinks.length }));
  return (
    '<div class="insights"><section class="panel viz">' +
    chartHeading("domain", "Panduan per bagian") +
    '<div class="composition"><div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true">' +
    arcs +
    "</svg><div><b>" +
    total +
    "</b>panduan</div></div><ul>" +
    rows +
    '</ul></div></section><section class="panel viz">' +
    chartHeading("graph", "Panduan paling sering dirujuk") +
    '<p class="fine">Jumlah halaman yang merujuk. Pilih judul untuk melihat petanya.</p>' +
    bars(leaders, "rujukan", true) +
    "</section></div>"
  );
}
function graph(focus = false) {
  const p = page(node);
  function side(keys, dir) {
    const heading = dir === "in" ? "Dirujuk oleh" : "Merujuk ke";
    return (
      '<div class="shore ' +
      dir +
      '"><h3><span>' +
      heading +
      "</span><b>" +
      keys.length +
      "</b></h3>" +
      keys
        .map(
          (k, i) =>
            '<button class="neighbor" type="button" data-id="' +
            k +
            '"' +
            (i > 4 ? " hidden" : "") +
            ' aria-label="Jadikan halaman pusat, ' +
            esc(page(k).title) +
            '">' +
            icon(sectionIcon(page(k).group), 17) +
            "<span>" +
            esc(page(k).title) +
            "</span></button>",
        )
        .join("") +
      (!keys.length ? '<p class="empty">Belum ada rujukan.</p>' : "") +
      (keys.length > 5
        ? '<button class="more" aria-expanded="false">Lihat ' +
          (keys.length - 5) +
          " lainnya</button>"
        : "") +
      "</div>"
    );
  }
  const edges = pages.reduce((a, b) => a + b.links.length, 0);
  app.innerHTML =
    hero(
      "Peta pengetahuan",
      "Telusuri " +
        edges +
        " tautan antarhalaman. Pilih panduan di sisi peta untuk menjadikannya pusat penelusuran.",
    ) +
    '<section class="panel map"><div class="maphead"><label for="center">' +
    icon("graph", 21) +
    'Halaman pusat</label><div class="picker"><select id="center">' +
    pages.map((x) => option(x.id, x.title, node)).join("") +
    "</select>" +
    icon("down") +
    "</div></div>" +
    '<div class="net">' +
    waves() +
    '<svg class="edges" aria-hidden="true"></svg>' +
    side(p.backlinks, "in") +
    '<a class="hub" href="#' +
    p.id +
    '">' +
    waves() +
    '<span class="hubicon">' +
    icon(sectionIcon(p.group), 22) +
    "</span><strong>" +
    esc(p.title) +
    "</strong><span>Baca panduan " +
    icon("arrow", 16) +
    "</span></a>" +
    side(p.links, "out") +
    "</div></section>" +
    overview();
  const center = $("#center");
  center.onchange = (e) => {
    node = e.target.value;
    graph(true);
  };
  for (const l of all("[data-id],[data-select]"))
    l.onclick = () => {
      node = l.dataset.id || l.dataset.select;
      graph(true);
      if (
        l.dataset.select ||
        matchMedia("(max-width:720px)").matches ||
        $(".map").getBoundingClientRect().top < 0
      )
        $(".map").scrollIntoView({ block: "start" });
    };
  for (const b of all(".more"))
    b.onclick = () => {
      const expanded = b.getAttribute("aria-expanded") === "true",
        list = Array.from(b.parentElement.querySelectorAll(".neighbor")).slice(
          5,
        );
      list.forEach((el) => (el.hidden = expanded));
      b.setAttribute("aria-expanded", String(!expanded));
      b.textContent = expanded
        ? "Lihat " + list.length + " lainnya"
        : "Ringkas";
      draw();
    };
  function draw() {
    const svg = $(".edges");
    if (!svg) return;
    const net = svg.getBoundingClientRect();
    if (!net.width) {
      svg.innerHTML = "";
      return;
    }
    const hub = $(".hub").getBoundingClientRect();
    const markup = ["in", "out"]
      .map((dir) => {
        const inbound = dir === "in",
          color = inbound ? "var(--sea)" : "var(--flame)";
        const buttons = all(".shore." + dir + " .neighbor:not([hidden])");
        return buttons
          .map((el, i) => {
            const r = el.getBoundingClientRect(),
              hY =
                hub.top +
                hub.height / 2 +
                (i - (buttons.length - 1) / 2) *
                  Math.min(23, (hub.height - 24) / buttons.length);
            const x1 = (inbound ? r.right : hub.right) - net.left,
              y1 = (inbound ? r.top + r.height / 2 : hY) - net.top;
            const x2 = (inbound ? hub.left : r.left) - net.left - 2,
              y2 = (inbound ? hY : r.top + r.height / 2) - net.top;
            const m = (x1 + x2) / 2;
            return (
              '<g fill="' +
              color +
              '"><circle cx="' +
              x1 +
              '" cy="' +
              y1 +
              '" r="3.2"/><path d="M' +
              x1 +
              " " +
              y1 +
              " C" +
              m +
              " " +
              y1 +
              " " +
              (m - 6) +
              " " +
              y2 +
              " " +
              (x2 - 6) +
              " " +
              y2 +
              '" stroke="' +
              color +
              '" stroke-width="1.8" fill="none"/><path d="M' +
              x2 +
              " " +
              y2 +
              'l-8 -4.4v8.8Z"/></g>'
            );
          })
          .join("");
      })
      .join("");
    svg.innerHTML = markup;
  }
  resizer?.disconnect();
  resizer = new ResizeObserver(draw);
  all(".net,.shore,.hub,.neighbor").forEach((el) => resizer.observe(el));
  draw();
  if (focus) center.focus({ preventScroll: true });
}
function enrichArticle(p) {
  const heading = (label) => "<figcaption>" + esc(label) + "</figcaption>";
  const box = (name, s, role = "") =>
    '<div class="stepbox ' +
    role +
    '"><b>' +
    esc(name) +
    "</b><span>" +
    esc(s) +
    "</span></div>";
  const arrow =
    '<span class="chain" aria-hidden="true">' + icon("drop", 19) + "</span>";
  if (p.id === "architecture") {
    const figs = [
      [
        "Dari permintaan hingga evaluasi",
        box("Permintaan", "Dari terminal atau aplikasi berizin", "source") +
          arrow +
          '<div class="forkflow">' +
          box("Referensi", "Vault → indeks → panduan, handbook dan HTML") +
          box(
            "Rencana tugas",
            "Paket, kemampuan AI, aplikasi lokal dan status sementara",
          ) +
          "</div>" +
          arrow +
          box(
            "Pembagian peran",
            "Tetapkan pemilik hasil dan pemeriksa. Siapkan instruksi serta catatan progres.",
          ) +
          arrow +
          box("Eksekusi", "Aplikasi berizin menjalankan tugas.") +
          arrow +
          box(
            "Evaluasi manual",
            "Ajukan perubahan, tinjau bukti dan buat cadangan.",
            "finish",
          ),
      ],
      [
        "Pemilihan mode berdasarkan jumlah AI",
        box(
          "Bolehkah data dibagikan?",
          "Jika dibatasi, gunakan alat yang diizinkan atau samarkan data terlebih dahulu.",
          "source",
        ) +
          arrow +
          box(
            "Berapa AI yang memenuhi syarat?",
            "Periksa akses, alat dan kuota.",
          ) +
          '<ol class="choices">' +
          [
            ["0", "Tunda", "Simpan pekerjaan dan langkah berikutnya."],
            [
              "1",
              "Cek mandiri",
              "Satu penulis, lalu uji hasil secara terpisah.",
            ],
            [
              "2+",
              "Sederhana",
              "Pilih simple bila tugas tidak perlu pemeriksa kedua.",
            ],
            [
              "2+",
              "Verifikasi",
              "Pilih complex untuk pemeriksaan kedua jika alur belum bisa dibagi.",
            ],
            [
              "3+",
              "Paralel",
              "Pilih parallel hanya jika tersedia dua cabang independen dan satu pemeriksa.",
            ],
          ]
            .map(
              ([n, t, v]) =>
                "<li><b>" +
                n +
                "</b><div><strong>" +
                t +
                "</strong> " +
                v +
                "</div></li>",
            )
            .join("") +
          "</ol>",
      ],
    ];
    all("article pre").forEach((pre, i) => {
      // Show the source alone after vault edits until the schematic has been reviewed.
      const approvedText = [
        "Permintaan dari host atau terminal\n   │\n   ├── Cari referensi ──► indeks ──► satu halaman SOP\n   │                          ▲\n   │                    build dari vault\n   │                          │\n   ├── Rencana tugas          └──► handbook, graph, HTML\n   │      ├── paket dan kompetensi dari config.json\n   │      ├── deteksi aplikasi lokal\n   │      └── catatan sementara dari status.json\n   │               ↓\n   │         Pemilik dan penguji\n   │               ↓\n   │        Brief dan checkpoint\n   │               ↓\n   │       Eksekusi oleh host berizin\n   │               ↓\n   └── Evaluasi manual ──► usulan ──► review dan backup",
        "Apakah ada data yang tidak boleh keluar?\n├─ Ya → gunakan hanya alat yang diizinkan atau ekstrak anonim\n└─ Tidak → periksa kandidat yang punya alat untuk tugas ini\n           ├─ 0 → simpan checkpoint dan tunda\n           ├─ 1 → satu penulis dan tes deterministik terpisah\n           └─ 2 atau lebih → perlu verifikasi kedua?\n               ├─ Tidak → simple\n               └─ Ya → ada dua cabang independen dan tiga AI?\n                   ├─ Tidak → complex\n                   └─ Ya → parallel",
      ];
      if (!figs[i] || pre.textContent.trim() !== approvedText[i]) return;
      const fig = document.createElement("figure");
      fig.className = "schematic";
      fig.innerHTML =
        heading(figs[i][0]) +
        '<div class="schemplot">' +
        figs[i][1] +
        "</div><details><summary>Versi teks</summary></details>";
      pre.before(fig);
      fig.querySelector("details").append(pre);
    });
  }
}
function date(d) {
  return new Date(d + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function menu(show, restore = true) {
  if (wide()) {
    document.body.classList.toggle("slim", !show);
    $("#side").inert = false;
  } else {
    document.body.classList.toggle("open", show);
    $("#main").inert = show;
    $("#side").inert = !show;
    $(".skip").inert = show;
    if (show) $("#q").focus();
    else if (restore) $("#menu").focus();
  }
  $("#menu").setAttribute("aria-expanded", String(show));
}
function resetLayout() {
  document.body.classList.remove("open", "slim");
  $("#main").inert = false;
  $(".skip").inert = false;
  menu(wide(), false);
}
function render() {
  observer?.disconnect();
  resizer?.disconnect();
  if (!wide()) menu(false, false);
  const id = current(),
    p = page(id);
  $("#q").value = "";
  nav();
  document.title = (text(id) || "Rencana kerja") + " · TRINITY";
  $("#crumb").innerHTML =
    '<span class="row wide"><a href="#home">TRINITY</a>' +
    icon("right", 14) +
    "</span><strong>" +
    esc(label(id) || "Rencana kerja") +
    "</strong>";
  if (id === "prompts") prompts(p);
  else if (p) article(p);
  else if (id === "graph") graph();
  else home();
  window.scrollTo(0, 0);
}
function theme(t) {
  document.documentElement.dataset.theme = t;
  const b = $("#theme");
  b.innerHTML = icon(t === "dark" ? "sun" : "moon", 19);
  b.title = t === "dark" ? "Gunakan mode terang" : "Gunakan mode gelap";
  b.setAttribute("aria-label", b.title);
}
let initial = "light";
try {
  initial =
    localStorage.getItem("trinity-planner-theme") === "dark" ? "dark" : "light";
} catch {}
theme(initial);
$("#theme").onclick = () => {
  const t =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  theme(t);
  try {
    localStorage.setItem("trinity-planner-theme", t);
  } catch {}
};
$("#version").textContent = "v" + data.version;
$("#searchicon").innerHTML = icon("search", 17);
const rem = "Panduan pembaruan";
$("#rem").innerHTML = icon("calendar", 17) + esc(rem);
$("#rem").title = rem;
$("#rem").setAttribute("aria-label", rem);
$("#menu").innerHTML = icon("panel", 18);
$("#close").innerHTML = icon("close");
$("#menu").onclick = () =>
  menu(wide() ? document.body.classList.contains("slim") : true);
$("#shade").onclick = $("#close").onclick = () => menu(false);
$("#q").oninput = nav;
$("#q").onkeydown = (e) => {
  if (e.key === "Enter" && e.target.value.trim()) $("nav a")?.click();
};
$("#side").onclick = (e) => {
  if (!e.target.closest("a")) return;
  if (!wide()) menu(false, false);
  if (e.target.closest("a").hash === location.hash) {
    $("#q").value = "";
    nav();
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if ($("#q").value) {
      $("#q").value = "";
      nav();
    } else if (!wide() && document.body.classList.contains("open")) menu(false);
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    menu(true);
    $("#q").focus();
    $("#q").select();
  }
  if (e.key === "Tab" && document.body.classList.contains("open")) {
    const focus = all("aside a,aside summary,aside input,aside button").filter(
      (el) => el.getClientRects().length,
    );
    if (e.shiftKey && document.activeElement === focus[0]) {
      e.preventDefault();
      focus.at(-1).focus();
    } else if (!e.shiftKey && document.activeElement === focus.at(-1)) {
      e.preventDefault();
      focus[0].focus();
    }
  }
});
$(".skip").onclick = (e) => {
  e.preventDefault();
  app.focus();
};
compact.addEventListener("change", resetLayout);
resetLayout();
window.onhashchange = () => {
  render();
  app.focus({ preventScroll: true });
};
render();
