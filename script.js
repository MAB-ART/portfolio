// ===== Deine Werke =====
// So fügst du ein Bild hinzu: Lege das Foto in den Ordner "images"
// und ergänze unten eine Zeile, z. B.:
//   { src: "images/bunny.jpg", title: "Bunny Lotte", category: "3D" },
// Die Kategorien werden automatisch zu Filtern.
const ARTWORK = [
  { src: "", title: "3D model", category: "3D" },
  { src: "", title: "3D scene", category: "3D" },
  { src: "images/still-life-lucky-cat.jpg", title: "Still life with lucky cat", category: "Digital Art" },
  { src: "images/flower-crown-portrait.jpg", title: "Flower crown portrait", category: "Digital Art" },
  { src: "images/winter-officer.jpg", title: "Winter officer", category: "Digital Art", tag: "Commission" },
  { src: "images/renaissance-portrait-red-beret.jpg", title: "Renaissance portrait with red beret", category: "Digital Art", tag: "Commission" },
  { src: "images/scenery-cliffs.jpg", title: "Scenery: cliffs and meadow", category: "Digital Art" },
  { src: "images/red-eyed-tree-frog-study.jpg", title: "Red-eyed tree frog study", category: "Digital Art" },
  { src: "images/lady-with-a-book.jpg", title: "Lady with a book", category: "Pixel Art" },
  { src: "", title: "Pixel sprite", category: "Pixel Art" },
  { src: "", title: "2D animation", category: "Animation" },
  { src: "", title: "Campaign", category: "Marketing" },
  { src: "", title: "Website", category: "Web" },
];

// ===== Playground: projects made just for fun =====
const PLAYGROUND = [
  { src: "images/resin-flaming-heart.jpg", title: "Flaming heart resin tile" },
  { src: "images/resin-snake-roses.jpg", title: "Snake & roses resin tile" },
];

{
  const placeholder = () => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='#1d1b1c'/>` +
      `<path d='M200 225l10 25-10 25-10-25z' fill='#4a4547'/>` +
      `<text x='200' y='320' font-family='serif' font-size='18' letter-spacing='3' fill='#6b6466' text-anchor='middle'>PHOTO COMING SOON</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  const items = ARTWORK.map(a => ({ ...a, url: a.src || placeholder() }));
  const play = PLAYGROUND.map(a => ({ ...a, url: a.src || placeholder() }));
  let lbList = items;
  const tile = (a, list, i) => {
    const fig = document.createElement("figure");
    fig.className = "tile";
    fig.tabIndex = 0;
    const img = document.createElement("img");
    img.loading = "lazy"; img.src = a.url; img.alt = a.title;
    const cap = document.createElement("figcaption");
    cap.textContent = a.title;
    if (a.tag) { const t = document.createElement("span"); t.className = "tag-pill"; t.textContent = a.tag; cap.append(" ", t); }
    fig.append(img, cap);
    fig.addEventListener("click", () => openLb(list, i));
    fig.addEventListener("keydown", e => { if (e.key === "Enter") openLb(list, i); });
    return fig;
  };

  const gallery = document.getElementById("gallery");
  const filters = document.querySelector(".filters");
  let visible = items;
  const render = cat => {
    visible = cat === "All" ? items : items.filter(a => a.category === cat);
    gallery.innerHTML = "";
    visible.forEach((a, i) => gallery.appendChild(tile(a, visible, i)));
    filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.textContent === cat));
  };
  ["All", ...new Set(items.map(a => a.category))].forEach(cat => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.setAttribute("role", "tab");
    b.addEventListener("click", () => render(cat));
    filters.appendChild(b);
  });
  render("All");

  const playGrid = document.getElementById("play-gallery");
  if (playGrid) play.forEach((a, i) => playGrid.appendChild(tile(a, play, i)));

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let idx = 0;
  const show = () => { const a = lbList[idx]; lbImg.src = a.url; lbImg.alt = a.title; lbCap.textContent = a.title + (a.tag ? " · " + a.tag : ""); };
  function openLb(list, i) { lbList = list; idx = i; show(); lb.hidden = false; }
  const step = d => { idx = (idx + d + lbList.length) % lbList.length; show(); };
  lb.querySelector(".lb-close").onclick = () => (lb.hidden = true);
  lb.querySelector(".lb-prev").onclick = () => step(-1);
  lb.querySelector(".lb-next").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") lb.hidden = true;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Image protection: block right-click and dragging on artwork
  ["contextmenu", "dragstart"].forEach(ev => document.addEventListener(ev, e => {
    if (e.target.closest && e.target.closest(".tile, .lightbox figure, .photo")) e.preventDefault();
  }));


  // Menu: star beside the section you are in
  const navLinks = [...document.querySelectorAll(".nav nav a[href^='#']")];
  const navTargets = navLinks.map(l => document.querySelector(l.getAttribute("href")));
  const markNav = () => {
    const line = window.innerHeight * 0.4;
    let cur = -1;
    navTargets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) cur = i; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = navTargets.length - 1;
    navLinks.forEach((l, i) => l.classList.toggle("active", i === cur));
  };
  let navTick = false;
  window.addEventListener("scroll", () => { if (!navTick) { navTick = true; requestAnimationFrame(() => { navTick = false; markNav(); }); } }, { passive: true });
  window.addEventListener("resize", markNav);
  markNav();


  // Starfield + glowing wireframe landscape
  const cv = document.getElementById("sky");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random() * 0.75, r: Math.random() * 1.3 + 0.3, p: Math.random() * 6.28 }));
    let W = 0, H = 0, btnLine = 0;
    const btns = document.querySelector(".btns");
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const height = (x, z, t) =>
      Math.sin(x * 0.28 + t * 0.6) * Math.cos(z * 0.32 - t * 0.3) * 1.6 +
      Math.sin(z * 0.22 + x * 0.12) * 1.1 + Math.abs(x) * 0.12;
    const frame = ms => {
      const t = still ? 0 : ms / 4000;
      btnLine = btns ? btns.getBoundingClientRect().bottom - cv.getBoundingClientRect().top : 0;
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(s.p + t * 2));
        ctx.fillStyle = "#f6dde9";
        ctx.fillRect(s.x * W, s.y * H, s.r, s.r);
      }
      ctx.globalAlpha = 1;
      const horizon = Math.max(H * 0.56, btnLine + 24), fov = Math.max(W, H) * 0.55, cam = 3.4;
      const xs = [], zs = [];
      for (let x = -24; x <= 24; x += 1) xs.push(x);
      for (let z = 2; z <= 30; z += 0.9) zs.push(z);
      const P = (x, z) => [W / 2 + (x * fov) / z, horizon + ((cam - height(x, z, t)) * fov) / z * 0.55];
      ctx.lineWidth = 1;
      ctx.shadowColor = "rgba(240,124,198,.8)";
      ctx.shadowBlur = 6;
      for (const z of zs) {
        ctx.strokeStyle = `rgba(240,124,198,${Math.min(1, 1.6 - z / 22).toFixed(2)})`;
        ctx.beginPath();
        xs.forEach((x, i) => { const [a, b] = P(x, z); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); });
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(240,124,198,.55)";
      for (const x of xs) {
        ctx.beginPath();
        zs.forEach((z, i) => { const [a, b] = P(x, z); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); });
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
      if (!still) requestAnimationFrame(frame);
    };
    const skyObserver = new ResizeObserver(() => { size(); if (still) frame(0); });
    skyObserver.observe(cv);
    size();
    requestAnimationFrame(frame);
  }
}
