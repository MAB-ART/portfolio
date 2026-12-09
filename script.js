// ===== Deine Werke =====
// So fügst du ein Bild hinzu: Lege das Foto in den Ordner "images"
// und ergänze unten eine Zeile, z. B.:
//   { src: "images/hase.jpg", title: "Hase Lotte", category: "Plüschtiere" },
// Die Kategorien werden automatisch zu Filtern.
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
  const placeholder = () => {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='400' height='500' fill='#1d1b1c'/>` +
      `<path d='M200 225l10 25-10 25-10-25z' fill='#4a4547'/>` +
      `<text x='200' y='320' font-family='serif' font-size='18' letter-spacing='3' fill='#6b6466' text-anchor='middle'>FOTO FOLGT</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  const items = ARTWORK.map(a => ({ ...a, url: a.src || placeholder() }));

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
