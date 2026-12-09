// ===== Deine Werke =====
// So fügst du ein Bild hinzu: Lege das Foto in den Ordner "images"
// und ergänze unten eine Zeile, z. B.:
//   { src: "images/hase.jpg", title: "Hase Lotte", category: "Plüschtiere" },
// category muss "Plüschtiere", "Handarbeit" oder "Kunst" sein.
const ARTWORK = [
  { src: "", title: "Kuschelhase", category: "Plüschtiere" },
  { src: "", title: "Kleiner Bär", category: "Plüschtiere" },
  { src: "", title: "Hühnchen", category: "Plüschtiere" },
  { src: "", title: "Kätzchen", category: "Plüschtiere" },
  { src: "", title: "Schlüsselanhänger", category: "Handarbeit" },
  { src: "", title: "Gehäkelte Blumen", category: "Handarbeit" },
  { src: "", title: "Geschenkset", category: "Handarbeit" },
  { src: "", title: "Skizze", category: "Kunst" },
  { src: "", title: "Zeichnung", category: "Kunst" },
];

{
  // Pastel placeholder until real photos are added
  const tones = [["#ffe1ec", "#f47aae"], ["#efe3fb", "#a77fd0"], ["#dff4f3", "#4fb3b2"], ["#f1f6dc", "#98ad4a"], ["#fff3c9", "#d8a91c"]];
  const placeholder = (i, label) => {
    const [bg, fg] = tones[i % tones.length];
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='${bg}'/>` +
      `<path transform='translate(160 150) scale(2.5)' fill='${fg}' opacity='.55' d='M16 29S0 19.5 0 9A8.5 8.5 0 0 1 16 4.5 8.5 8.5 0 0 1 32 9c0 10.5-16 20-16 20z'/>` +
      `<text x='200' y='300' font-family='sans-serif' font-size='22' fill='${fg}' text-anchor='middle'>Foto folgt</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  const items = ARTWORK.map((a, i) => ({ ...a, url: a.src || placeholder(i, a.title) }));

  // Galleries
  const lists = {};
  document.querySelectorAll(".gallery").forEach(g => {
    const list = items.filter(a => a.category === g.dataset.cat);
    lists[g.dataset.cat] = list;
    if (!list.length) { g.innerHTML = '<p class="empty">Bald gibt es hier mehr zu sehen!</p>'; return; }
    list.forEach((a, i) => {
      const fig = document.createElement("figure");
      fig.className = "tile";
      fig.tabIndex = 0;
      const img = document.createElement("img");
      img.loading = "lazy"; img.src = a.url; img.alt = a.title;
      const cap = document.createElement("figcaption");
      cap.textContent = a.title;
      fig.append(img, cap);
      fig.addEventListener("click", () => openLb(list, i));
      fig.addEventListener("keydown", e => { if (e.key === "Enter") openLb(list, i); });
      g.appendChild(fig);
    });
  });

  // Star-burst sticker shapes
  const burst = (pts, inner) => {
    const p = [];
    for (let i = 0; i < pts * 2; i++) {
      const r = i % 2 ? inner : 50, a = (Math.PI * i) / pts;
      p.push(`${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`);
    }
    return `polygon(${p.join(",")})`;
  };
  document.querySelectorAll(".burst").forEach(el => (el.style.clipPath = burst(14, 42)));
  document.querySelectorAll(".sun").forEach(el => (el.style.clipPath = burst(12, 38)));

  // Tabs (routing on #hash)
  const panels = [...document.querySelectorAll(".panel")];
  const tabs = [...document.querySelectorAll(".tab")];
  const show = () => {
    const id = panels.some(p => "#" + p.id === location.hash) ? location.hash.slice(1) : "ueber-mich";
    panels.forEach(p => p.classList.toggle("on", p.id === id));
    tabs.forEach(t => t.setAttribute("aria-selected", t.getAttribute("href") === "#" + id));
  };
  window.addEventListener("hashchange", () => { show(); window.scrollTo({ top: 0 }); });
  show();

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  let cur = [], idx = 0;
  const render = () => { const a = cur[idx]; lbImg.src = a.url; lbImg.alt = a.title; lbCap.textContent = a.title; };
  function openLb(list, i) { cur = list; idx = i; render(); lb.hidden = false; }
  const step = d => { idx = (idx + d + cur.length) % cur.length; render(); };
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
