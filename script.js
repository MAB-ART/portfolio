// ===== Your artwork =====
// To add a piece: put the image in the "images" folder and add a line below.
// "category" controls the filter buttons above the gallery.
const ARTWORK = [
  { src: "", title: "Plush piece one",  category: "Plush" },
  { src: "", title: "Plush piece two",  category: "Plush" },
  { src: "", title: "Craft piece one",  category: "Crafts" },
  { src: "", title: "Plush piece three", category: "Plush" },
  { src: "", title: "Drawing one",      category: "Art" },
  { src: "", title: "Craft piece two",  category: "Crafts" },
  { src: "", title: "Plush piece four", category: "Plush" },
  { src: "", title: "Drawing two",      category: "Art" },
  { src: "", title: "Craft piece three", category: "Crafts" },
];

// Soft placeholder image used until real photos are added
function placeholder(i, label) {
  const tones = ["#f3d9d6", "#e8e1f2", "#dcebe3", "#f6e6cf", "#e2ecf4"];
  const h = [360, 460, 300, 420, 380][i % 5];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='${h}'>
    <rect width='100%' height='100%' fill='${tones[i % tones.length]}'/>
    <text x='50%' y='50%' font-family='Georgia' font-size='20' fill='#7a6f6b' text-anchor='middle'>${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const items = ARTWORK.map((a, i) => ({ ...a, url: a.src || placeholder(i, a.title) }));
const gallery = document.getElementById("gallery");
const filters = document.querySelector(".filters");
let visible = items;

function render(cat) {
  visible = cat === "All" ? items : items.filter(a => a.category === cat);
  gallery.innerHTML = "";
  visible.forEach((a, i) => {
    const fig = document.createElement("figure");
    fig.className = "tile";
    fig.tabIndex = 0;
    fig.innerHTML = `<img loading="lazy" alt=""><figcaption></figcaption>`;
    fig.querySelector("img").src = a.url;
    fig.querySelector("img").alt = a.title;
    fig.querySelector("figcaption").textContent = a.title;
    fig.addEventListener("click", () => openLb(i));
    fig.addEventListener("keydown", e => { if (e.key === "Enter") openLb(i); });
    gallery.appendChild(fig);
  });
  filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.textContent === cat));
}

["All", ...new Set(items.map(a => a.category))].forEach(cat => {
  const b = document.createElement("button");
  b.textContent = cat;
  b.setAttribute("role", "tab");
  b.addEventListener("click", () => render(cat));
  filters.appendChild(b);
});
render("All");

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCap = document.getElementById("lb-cap");
let cur = 0;
function openLb(i) { cur = i; showLb(); lb.hidden = false; }
function showLb() {
  const a = visible[cur];
  lbImg.src = a.url; lbImg.alt = a.title; lbCap.textContent = a.title;
}
function step(d) { cur = (cur + d + visible.length) % visible.length; showLb(); }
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
