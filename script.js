// ===== Deine Werke =====
// So fügst du ein Bild hinzu: Lege das Foto in den Ordner "images"
// und ergänze unten eine Zeile, z. B.:
//   { src: "images/hase.jpg", title: "Hase Lotte", category: "Plüschtiere" },
// Die Kategorien werden automatisch zu Filter-Knöpfen.
const ARTWORK = [
  { src: "", title: "Kuschelhase", category: "Plüschtiere" },
  { src: "", title: "Kleiner Bär", category: "Plüschtiere" },
  { src: "", title: "Hühnchen", category: "Plüschtiere" },
  { src: "", title: "Kätzchen", category: "Plüschtiere" },
  { src: "", title: "Schlüsselanhänger", category: "Handarbeit" },
  { src: "", title: "Gehäkelte Blumen", category: "Handarbeit" },
  { src: "", title: "Geschenkset", category: "Handarbeit" },
  { src: "", title: "Skizze", category: "Kunst" },
];

{
  const tones = [["#ffe3ec", "#f06a92"], ["#f3e1fb", "#b07ad6"], ["#fff1d6", "#e0a33a"], ["#ffd9e4", "#d94a76"], ["#e6f4f3", "#56b3b0"]];
  const placeholder = i => {
    const [bg, fg] = tones[i % tones.length];
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='${bg}'/>` +
      `<path transform='translate(160 190) scale(2.5)' fill='${fg}' opacity='.5' d='M16 29S0 19.5 0 9A8.5 8.5 0 0 1 16 4.5 8.5 8.5 0 0 1 32 9c0 10.5-16 20-16 20z'/>` +
      `<text x='200' y='340' font-family='sans-serif' font-size='22' fill='${fg}' text-anchor='middle'>Foto folgt</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  const items = ARTWORK.map((a, i) => ({ ...a, url: a.src || placeholder(i) }));

  // Floating photo cards show your artwork
  document.querySelectorAll(".phone").forEach(el => {
    const a = items[+el.dataset.pick % items.length];
    if (a) el.style.backgroundImage = `url("${a.url}")`;
  });

  // Star-burst sticker shapes
  const burst = (pts, inner) => {
    const p = [];
    for (let i = 0; i < pts * 2; i++) {
      const r = i % 2 ? inner : 50, ang = (Math.PI * i) / pts;
      p.push(`${(50 + r * Math.cos(ang)).toFixed(1)}% ${(50 + r * Math.sin(ang)).toFixed(1)}%`);
    }
    return `polygon(${p.join(",")})`;
  };
  document.querySelectorAll(".burst").forEach(el => (el.style.clipPath = burst(14, 42)));
  document.querySelectorAll(".sun").forEach(el => (el.style.clipPath = burst(12, 38)));

  // Gallery with filters
  const gallery = document.getElementById("gallery");
  const filters = document.querySelector(".filters");
  let visible = items;
  const render = cat => {
    visible = cat === "Alle" ? items : items.filter(a => a.category === cat);
    gallery.innerHTML = "";
    visible.forEach((a, i) => {
      const fig = document.createElement("figure");
      fig.className = "tile";
      fig.tabIndex = 0;
      const img = document.createElement("img");
      img.loading = "lazy"; img.src = a.url; img.alt = a.title;
      const cap = document.createElement("figcaption");
      cap.textContent = a.title;
      fig.append(img, cap);
      fig.addEventListener("click", () => openLb(i));
      fig.addEventListener("keydown", e => { if (e.key === "Enter") openLb(i); });
      gallery.appendChild(fig);
    });
    filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.textContent === cat));
  };
  ["Alle", ...new Set(items.map(a => a.category))].forEach(cat => {
    const b = document.createElement("button");
    b.textContent = cat;
    b.setAttribute("role", "tab");
    b.addEventListener("click", () => render(cat));
    filters.appendChild(b);
  });
  render("Alle");

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let idx = 0;
  const show = () => { const a = visible[idx]; lbImg.src = a.url; lbImg.alt = a.title; lbCap.textContent = a.title; };
  function openLb(i) { idx = i; show(); lb.hidden = false; }
  const step = d => { idx = (idx + d + visible.length) % visible.length; show(); };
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
}
