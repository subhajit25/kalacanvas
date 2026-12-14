// Atmospheric Mesh Backgrounds
const BACKGROUNDS = [
  {
    id: "twilight-dusk",
    name: "Twilight Dusk",
    base: "#1f1926",
    blobs: [
      { x: 0.25, y: 0.35, r: 0.85, color: "rgba(154, 102, 114, 0.65)" },
      { x: 0.8, y: 0.8, r: 0.8, color: "rgba(44, 34, 54, 0.85)" }
    ]
  },
  {
    id: "midnight-rose",
    name: "Midnight Rose",
    base: "#181316",
    blobs: [
      { x: 0.2, y: 0.2, r: 0.8, color: "rgba(116, 58, 72, 0.65)" },
      { x: 0.82, y: 0.78, r: 0.85, color: "rgba(38, 25, 32, 0.9)" }
    ]
  },
  {
    id: "amber-lantern",
    name: "Amber Lantern",
    base: "#191512",
    blobs: [
      { x: 0.5, y: 0.25, r: 0.75, color: "rgba(186, 122, 62, 0.58)" },
      { x: 0.85, y: 0.85, r: 0.8, color: "rgba(28, 22, 18, 0.92)" }
    ]
  },
  {
    id: "moonlit-slate",
    name: "Moonlit Slate",
    base: "#131722",
    blobs: [
      { x: 0.72, y: 0.24, r: 0.72, color: "rgba(96, 120, 158, 0.55)" },
      { x: 0.2, y: 0.82, r: 0.85, color: "rgba(20, 25, 38, 0.9)" }
    ]
  },
  {
    id: "saffron-ghazal",
    name: "Saffron Ghazal",
    base: "#241610",
    blobs: [
      { x: 0.22, y: 0.2, r: 0.8, color: "rgba(194, 106, 54, 0.68)" },
      { x: 0.8, y: 0.82, r: 0.8, color: "rgba(92, 36, 28, 0.85)" }
    ]
  },
  {
    id: "warm-parchment",
    name: "Warm Parchment",
    base: "#EDE3D5",
    blobs: [
      { x: 0.2, y: 0.2, r: 0.85, color: "rgba(222, 202, 176, 0.85)" },
      { x: 0.82, y: 0.8, r: 0.8, color: "rgba(204, 180, 150, 0.8)" }
    ]
  }
];

// Curated Templates for the Left Sidebar
const TEMPLATES = [
  {
    id: "tpl-1",
    category: "Sad Poetry",
    quote: "Some people\nstay in your heart...",
    script: "forever.",
    author: "",
    font: "'Playfair Display', serif",
    fontSize: 44,
    textColor: "#F5ECE9",
    align: "center",
    bgId: "twilight-dusk",
    ornament: "✦",
    divider: "none",
    frame: "hairline"
  },
  {
    id: "tpl-2",
    category: "Sad Poetry",
    quote: "Broken\nbut still\nhere.",
    script: "",
    author: "",
    font: "'Playfair Display', serif",
    fontSize: 46,
    textColor: "#F5ECE9",
    align: "left",
    bgId: "midnight-rose",
    ornament: "",
    divider: "line",
    frame: "hairline"
  },
  {
    id: "tpl-3",
    category: "Motivation",
    quote: "It's okay\nto feel lost.",
    script: "",
    author: "",
    font: "'Cormorant Garamond', serif",
    fontSize: 44,
    textColor: "#F5ECE9",
    align: "center",
    bgId: "amber-lantern",
    ornament: "☾",
    divider: "none",
    frame: "none"
  },
  {
    id: "tpl-4",
    category: "Motivation",
    quote: "Just another\ndreamer...",
    script: "",
    author: "",
    font: "'Playfair Display', serif",
    fontSize: 42,
    textColor: "#F5ECE9",
    align: "center",
    bgId: "moonlit-slate",
    ornament: "✧",
    divider: "line",
    frame: "hairline"
  },
  {
    id: "tpl-5",
    category: "Love",
    quote: "Maybe",
    script: "in another life.",
    author: "",
    font: "'Cormorant Garamond', serif",
    fontSize: 42,
    textColor: "#F5ECE9",
    align: "center",
    bgId: "twilight-dusk",
    ornament: "❦",
    divider: "none",
    frame: "double"
  },
  {
    id: "tpl-6",
    category: "Shayari",
    quote: "हमको मालूम है जन्नत की हक़ीक़त लेकिन,\nदिल के ख़ुश रखने को 'ग़ालिब' ये ख़याल अच्छा है।",
    script: "",
    author: "Mirza Ghalib",
    font: "'Tiro Devanagari Hindi', serif",
    fontSize: 34,
    textColor: "#FFF6EA",
    align: "center",
    bgId: "saffron-ghazal",
    ornament: "— ✦ —",
    divider: "line",
    frame: "hairline"
  }
];

const RATIOS = {
  "1:1": { width: 1080, height: 1080, className: "ratio-1-1", label: "1080 × 1080" },
  "4:5": { width: 1080, height: 1350, className: "ratio-4-5", label: "1080 × 1350" },
  "9:16": { width: 1080, height: 1920, className: "ratio-9-16", label: "1080 × 1920" }
};

// Application State
let state = {
  quote: "Some people\nstay in your heart...",
  script: "forever.",
  author: "",
  ratio: "1:1",
  bgId: "twilight-dusk",
  uploadedImage: null,
  font: "'Playfair Display', serif",
  fontSize: 44,
  textColor: "#F5ECE9",
  align: "center",
  lineHeight: 1.35,
  letterSpacing: 0,
  opacity: 100,
  ornament: "✦",
  divider: "none",
  frame: "hairline",
  grain: 22,
  vignette: 45,
  textShadow: true,
  zoom: 85,
  layers: { ornament: true, quote: true, script: true, frame: true }
};

let undoStack = [];
let redoStack = [];
let activeCategory = "All";

const $ = (id) => document.getElementById(id);

function snapshotHistory() {
  undoStack.push(JSON.stringify(state));
  if (undoStack.length > 30) undoStack.shift();
  redoStack = [];
  updateHistoryButtons();
  markSaved();
}

function updateHistoryButtons() {
  $("undoBtn").disabled = undoStack.length === 0;
  $("redoBtn").disabled = redoStack.length === 0;
}

function markSaved() {
  const status = $("saveStatus");
  status.textContent = "Saving...";
  clearTimeout(window._saveTimer);
  window._saveTimer = setTimeout(() => {
    status.textContent = "☁ Saved";
  }, 400);
}

// Switch Left Sidebar Tab Programmatically
function openLeftTab(tabName) {
  document.querySelectorAll(".rail-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.tab === tabName);
  });
  document.querySelectorAll(".drawer-pane").forEach((