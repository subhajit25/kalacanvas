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
  document.querySelectorAll(".drawer-pane").forEach((p) => {
    p.classList.toggle("active", p.id === `pane-${tabName}`);
  });
}

// Initialize Studio
function init() {
  renderTemplates();
  renderBackgroundTiles();
  bindEvents();
  syncControlsFromState();
  renderCanvas();
  renderSavedProjects();
  initAccount();
}

function renderTemplates() {
  const query = $("templateSearch").value.toLowerCase().trim();
  const filtered = TEMPLATES.filter((t) => {
    const matchCat = activeCategory === "All" || t.category === activeCategory;
    const matchQuery =
      !query ||
      t.quote.toLowerCase().includes(query) ||
      t.script.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  $("templateGrid").innerHTML = filtered
    .map((t) => {
      const bg = BACKGROUNDS.find((b) => b.id === t.bgId) || BACKGROUNDS[0];
      const grad = `radial-gradient(circle at 25% 30%, ${bg.blobs[0].color}, ${bg.base})`;
      return `
        <div class="tpl-card" data-tpl="${t.id}" style="background:${grad}; color:${t.textColor}">
          <div class="tpl-card-quote" style="font-family:${t.font}">${t.quote}</div>
          ${t.script ? `<div class="tpl-card-script">${t.script}</div>` : ""}
        </div>
      `;
    })
    .join("");
}

function renderBackgroundTiles() {
  $("bgPresetGrid").innerHTML = BACKGROUNDS.map((bg) => {
    const grad = `radial-gradient(circle at 30% 30%, ${bg.blobs[0].color}, ${bg.base})`;
    const active = bg.id === state.bgId && !state.uploadedImage ? "active" : "";
    return `
      <div class="bg-tile ${active}" data-bg="${bg.id}" style="background:${grad}; color:${bg.id === "warm-parchment" ? "#1E1A1A" : "#F5ECE9"}">
        <span>${bg.name}</span>
      </div>
    `;
  }).join("");

  $("quickBgSwatches").innerHTML = BACKGROUNDS.map((bg) => {
    const active = bg.id === state.bgId ? "active" : "";
    return `<button type="button" class="color-dot ${active}" data-bg="${bg.id}" style="background:${bg.base}" title="${bg.name}"></button>`;
  }).join("");
}

function syncControlsFromState() {
  $("quoteInput").value = state.quote;
  $("scriptInput").value = state.script;
  $("authorInput").value = state.author;
  $("fontFamilySelect").value = state.font;
  $("fontSizeReadout").textContent = `${state.fontSize}px`;
  $("lineHeightReadout").textContent = state.lineHeight.toFixed(2);
  $("letterSpacingReadout").textContent = `${state.letterSpacing}px`;
  $("opacitySlider").value = state.opacity;
  $("opacityReadout").textContent = `${state.opacity}%`;
  $("grainSlider").value = state.grain;
  $("grainReadout").textContent = `${state.grain}%`;
  $("vignetteSlider").value = state.vignette;
  $("vignetteReadout").textContent = `${state.vignette}%`;
  $("textShadowToggle").checked = state.textShadow;
  $("zoomSlider").value = state.zoom;
  $("zoomPercent").textContent = `${state.zoom}%`;

  document.querySelectorAll("#ratioGroup .ratio-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ratio === state.ratio);
  });

  document.querySelectorAll("#alignButtons .align-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.align === state.align);
  });

  document.querySelectorAll("#textColorSwatches .color-dot").forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.color.toLowerCase() === state.textColor.toLowerCase());
  });
}

function renderCanvas() {
  const ratioInfo = RATIOS[state.ratio];
  const poster = $("posterCanvas");
  poster.className = `poster ${ratioInfo.className}`;
  poster.style.transform = `scale(${state.zoom / 85})`;
  $("dimensionLabel").textContent = ratioInfo.label;

  // Background Mesh or Uploaded Photo
  const bg = BACKGROUNDS.find((b) => b.id === state.bgId) || BACKGROUNDS[0];
  const radialLayers = bg.blobs
    .map((b) => `radial-gradient(circle at ${b.x * 100}% ${b.y * 100}%, ${b.color} 0%, transparent ${b.r * 100}%)`)
    .join(", ");
  $("posterBg").style.background = `${radialLayers}, ${bg.base}`;

  const photoEl = $("posterPhoto");
  if (state.uploadedImage) {
    photoEl.src = state.uploadedImage;
    photoEl.classList.remove("hidden");
    $("removeUploadedImgBtn").classList.remove("hidden");
  } else {
    photoEl.classList.add("hidden");
    $("removeUploadedImgBtn").classList.add("hidden");
  }

  // Vignette & Grain
  $("posterVignette").style.background = `radial-gradient(circle, transparent 35%, rgba(0, 0, 0, ${state.vignette / 100}) 100%)`;
  $("posterGrain").style.opacity = state.grain / 100;

  // Frame
  const frameEl = $("posterFrame");
  frameEl.className = `poster-frame ${state.frame === "double" ? "double" : ""}`;
  frameEl.classList.toggle("hidden", state.frame === "none" || !state.layers.frame);

  // Text Box Styling
  const box = $("textBoundingBox");
  box.style.color = state.textColor;
  box.style.textAlign = state.align;
  box.style.alignItems =
    state.align === "left" ? "flex-start" : state.align === "right" ? "flex-end" : "center";
  box.style.opacity = state.opacity / 100;
  box.style.textShadow = state.textShadow ? "0 4px 22px rgba(0, 0, 0, 0.45)" : "none";

  // Ornament
  const ornEl = $("previewOrnament");
  ornEl.textContent = state.ornament;
  ornEl.classList.toggle("hidden", !state.ornament || !state.layers.ornament);

  // Main Quote
  const quoteEl = $("previewQuote");
  quoteEl.textContent = state.quote || "Write something timeless...";
  quoteEl.style.fontFamily = state.font;
  quoteEl.style.fontSize = `${Math.round(state.fontSize * 0.65)}px`;
  quoteEl.style.lineHeight = state.lineHeight;
  quoteEl.style.letterSpacing = `${state.letterSpacing}px`;
  quoteEl.classList.toggle("hidden", !state.layers.quote);

  // Script Accent
  const scriptEl = $("previewScript");
  scriptEl.textContent = state.script;
  scriptEl.style.fontSize = `${Math.round(state.fontSize * 0.92)}px`;
  scriptEl.classList.toggle("hidden", !state.script.trim() || !state.layers.script);

  // Divider & Author
  const divEl = $("previewDivider");
  divEl.classList.toggle("hidden", state.divider === "none");
  divEl.style.width = state.divider === "dots" ? "auto" : "34px";
  divEl.style.height = state.divider === "dots" ? "auto" : "1px";
  divEl.style.background = state.divider === "dots" ? "none" : "currentColor";
  divEl.textContent = state.divider === "dots" ? "• • •" : "";

  const authorEl = $("previewAuthor");
  authorEl.textContent = state.author ? `— ${state.author}` : "";
  authorEl.classList.toggle("hidden", !state.author.trim());
}

function bindEvents() {
  // Left Rail Tabs
  $("leftRail").addEventListener("click", (e) => {
    const tab = e.target.closest(".rail-tab");
    if (!tab) return;
    openLeftTab(tab.dataset.tab);
  });

  // Right Inspector Tabs
  $("inspectorTabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".insp-tab");
    if (!tab) return;
    document.querySelectorAll(".insp-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    document.querySelectorAll(".insp-pane").forEach((p) => p.classList.remove("active"));
    $(`insp-${tab.dataset.insp}`).classList.add("active");
  });

  // Separate Ratio Buttons (1:1, 4:5, 9:16)
  $("ratioGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".ratio-btn");
    if (!btn) return;
    snapshotHistory();
    state.ratio = btn.dataset.ratio;
    document.querySelectorAll("#ratioGroup .ratio-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCanvas();
  });

  // Undo / Redo
  $("undoBtn").addEventListener("click", () => {
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(state));
    state = JSON.parse(undoStack.pop());
    updateHistoryButtons();
    syncControlsFromState();
    renderBackgroundTiles();
    renderCanvas();
  });

  $("redoBtn").addEventListener("click", () => {
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(state));
    state = JSON.parse(redoStack.pop());
    updateHistoryButtons();
    syncControlsFromState();
    renderBackgroundTiles();
    renderCanvas();
  });

  // Template Search & Category Pills
  $("templateSearch").addEventListener("input", renderTemplates);

  $("categoryPills").addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    activeCategory = pill.dataset.cat;
    document.querySelectorAll(".cat-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderTemplates();
  });

  $("templateGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".tpl-card");
    if (!card) return;
    const tpl = TEMPLATES.find((t) => t.id === card.dataset.tpl);
    if (!tpl) return;
    snapshotHistory();
    Object.assign(state, {
      quote: tpl.quote,
      script: tpl.script,
      author: tpl.author,
      font: tpl.font,
      fontSize: tpl.fontSize,
      textColor: tpl.textColor,
      align: tpl.align,
      bgId: tpl.bgId,
      ornament: tpl.ornament,
      divider: tpl.divider,
      frame: tpl.frame,
      uploadedImage: null
    });
    syncControlsFromState();
    renderBackgroundTiles();
    renderCanvas();
  });

  // Text Inputs
  $("quoteInput").addEventListener("input", (e) => {
    state.quote = e.target.value;
    renderCanvas();
    markSaved();
  });

  $("scriptInput").addEventListener("input", (e) => {
    state.script = e.target.value;
    renderCanvas();
    markSaved();
  });

  $("authorInput").addEventListener("input", (e) => {
    state.author = e.target.value;
    renderCanvas();
    markSaved();
  });

  // Elements Grid
  $("ornamentGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".elem-chip");
    if (!chip) return;
    snapshotHistory();
    state.ornament = chip.dataset.ornament;
    document.querySelectorAll("#ornamentGrid .elem-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderCanvas();
  });

  $("dividerGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".elem-chip");
    if (!chip) return;
    snapshotHistory();
    state.divider = chip.dataset.divider;
    document.querySelectorAll("#dividerGrid .elem-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderCanvas();
  });

  $("frameGrid").addEventListener("click", (e) => {
    const chip = e.target.closest(".elem-chip");
    if (!chip) return;
    snapshotHistory();
    state.frame = chip.dataset.frame;
    document.querySelectorAll("#frameGrid .elem-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderCanvas();
  });

  // Backgrounds & Swatches
  const selectBg = (e) => {
    const item = e.target.closest("[data-bg]");
    if (!item) return;
    snapshotHistory();
    state.bgId = item.dataset.bg;
    state.uploadedImage = null;
    renderBackgroundTiles();
    renderCanvas();
  };
  $("bgPresetGrid").addEventListener("click", selectBg);
  $("quickBgSwatches").addEventListener("click", selectBg);

  // Image Upload
  $("imageUploadInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      snapshotHistory();
      state.uploadedImage = ev.target.result;
      renderBackgroundTiles();
      renderCanvas();
    };
    reader.readAsDataURL(file);
  });

  $("removeUploadedImgBtn").addEventListener("click", () => {
    snapshotHistory();
    state.uploadedImage = null;
    renderBackgroundTiles();
    renderCanvas();
  });

  // Right Inspector Controls
  $("fontFamilySelect").addEventListener("change", (e) => {
    snapshotHistory();
    state.font = e.target.value;
    renderCanvas();
  });

  $("fontDownBtn").addEventListener("click", () => {
    snapshotHistory();
    state.fontSize = Math.max(22, state.fontSize - 2);
    syncControlsFromState();
    renderCanvas();
  });

  $("fontUpBtn").addEventListener("click", () => {
    snapshotHistory();
    state.fontSize = Math.min(72, state.fontSize + 2);
    syncControlsFromState();
    renderCanvas();
  });

  $("textColorSwatches").addEventListener("click", (e) => {
    const dot = e.target.closest(".color-dot");
    if (!dot) return;
    snapshotHistory();
    state.textColor = dot.dataset.color;
    syncControlsFromState();
    renderCanvas();
  });

  $("customTextColor").addEventListener("input", (e) => {
    state.textColor = e.target.value;
    syncControlsFromState();
    renderCanvas();
  });

  $("alignButtons").addEventListener("click", (e) => {
    const btn = e.target.closest(".align-btn");
    if (!btn) return;
    snapshotHistory();
    state.align = btn.dataset.align;
    syncControlsFromState();
    renderCanvas();
  });

  $("lhDownBtn").addEventListener("click", () => {
    snapshotHistory();
    state.lineHeight = Math.max(1.0, +(state.lineHeight - 0.05).toFixed(2));
    syncControlsFromState();
    renderCanvas();
  });

  $("lhUpBtn").addEventListener("click", () => {
    snapshotHistory();
    state.lineHeight = Math.min(2.0, +(state.lineHeight + 0.05).toFixed(2));
    syncControlsFromState();
    renderCanvas();
  });

  $("lsDownBtn").addEventListener("click", () => {
    snapshotHistory();
    state.letterSpacing = Math.max(-2, state.letterSpacing - 1);
    syncControlsFromState();
    renderCanvas();
  });

  $("lsUpBtn").addEventListener("click", () => {
    snapshotHistory();
    state.letterSpacing = Math.min(10, state.letterSpacing + 1);
    syncControlsFromState();
    renderCanvas();
  });

  $("opacitySlider").addEventListener("input", (e) => {
    state.opacity = Number(e.target.value);
    $("opacityReadout").textContent = `${state.opacity}%`;
    renderCanvas();
  });

  // Layers & Effects
  $("layerList").addEventListener("change", (e) => {
    const layer = e.target.dataset.layer;
    if (!layer) return;
    state.layers[layer] = e.target.checked;
    renderCanvas();
  });

  $("grainSlider").addEventListener("input", (e) => {
    state.grain = Number(e.target.value);
    $("grainReadout").textContent = `${state.grain}%`;
    renderCanvas();
  });

  $("vignetteSlider").addEventListener("input", (e) => {
    state.vignette = Number(e.target.value);
    $("vignetteReadout").textContent = `${state.vignette}%`;
    renderCanvas();
  });

  $("textShadowToggle").addEventListener("change", (e) => {
    state.textShadow = e.target.checked;
    renderCanvas();
  });

  // Zoom Controls
  $("zoomSlider").addEventListener("input", (e) => {
    state.zoom = Number(e.target.value);
    $("zoomPercent").textContent = `${state.zoom}%`;
    renderCanvas();
  });

  $("zoomOutBtn").addEventListener("click", () => {
    state.zoom = Math.max(40, state.zoom - 5);
    syncControlsFromState();
    renderCanvas();
  });

  $("zoomInBtn").addEventListener("click", () => {
    state.zoom = Math.min(115, state.zoom + 5);
    syncControlsFromState();
    renderCanvas();
  });

  $("resetViewBtn").addEventListener("click", () => {
    state.zoom = 85;
    syncControlsFromState();
    renderCanvas();
  });

  $("fitScreenBtn").addEventListener("click", () => {
    state.zoom = 95;
    syncControlsFromState();
    renderCanvas();
  });

  // Separate + New Button
  $("newDesignBtn").addEventListener("click", () => {
    snapshotHistory();
    state.quote = "Write your story...";
    state.script = "";
    state.author = "";
    state.uploadedImage = null;
    syncControlsFromState();
    renderBackgroundTiles();
    renderCanvas();
  });

  // Separate Save Button & Projects Drawer Save
  const saveCurrentProject = () => {
    const saved = JSON.parse(localStorage.getItem("kalacanvas_projects") || "[]");
    saved.unshift({
      id: Date.now(),
      title: state.quote.split("\n")[0] || "Untitled Poster",
      data: { ...state }
    });
    localStorage.setItem("kalacanvas_projects", JSON.stringify(saved.slice(0, 12)));
    renderSavedProjects();
    markSaved();
  };

  $("saveProjectBtn").addEventListener("click", saveCurrentProject);
  $("quickSaveBtn").addEventListener("click", saveCurrentProject);

  // Preview Modal & Export PNG
  $("previewModalBtn").addEventListener("click", async () => {
    const dataUrl = await renderHighResDataURL();
    $("modalPreviewImage").src = dataUrl;
    $("previewModal").classList.remove("hidden");
  });

  $("closeModalBtn").addEventListener("click", () => {
    $("previewModal").classList.add("hidden");
  });

  $("previewModal").addEventListener("click", (e) => {
    if (e.target === $("previewModal")) {
      $("previewModal").classList.add("hidden");
    }
  });

  $("exportBtn").addEventListener("click", async () => {
    const dataUrl = await renderHighResDataURL();
    const link = document.createElement("a");
    link.download = `kalacanvas-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  });
}

// Account & Saved Status Button Handlers
function initAccount() {
  const savedUser = JSON.parse(localStorage.getItem("kalacanvas_user") || "null");
  updateAccountUI(savedUser);

  // Clicking "☁ Saved" saves current poster & opens Projects drawer
  $("saveStatus").addEventListener("click", () => {
    $("saveProjectBtn").click();
    openLeftTab("projects");
  });

  // Open Account Modal when clicking Avatar ("S")
  $("accountBtn").addEventListener("click", () => {
    const savedProjects = JSON.parse(localStorage.getItem("kalacanvas_projects") || "[]");
    $("savedCountDisplay").textContent = savedProjects.length;
    $("accountModal").classList.remove("hidden");
  });

  $("closeAccountBtn").addEventListener("click", () => {
    $("accountModal").classList.add("hidden");
  });

  $("accountModal").addEventListener("click", (e) => {
    if (e.target === $("accountModal")) {
      $("accountModal").classList.add("hidden");
    }
  });

  // Handle Login Form Submit
  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("userNameInput").value.trim();
    const email = $("userEmailInput").value.trim();
    if (!name || !email) return;

    const user = { name, email };
    localStorage.setItem("kalacanvas_user", JSON.stringify(user));
    updateAccountUI(user);
    $("accountModal").classList.add("hidden");
  });

  // Handle Sign Out
  $("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("kalacanvas_user");
    updateAccountUI(null);
  });
}

function updateAccountUI(user) {
  const avatarBtn = $("accountBtn");
  if (user && user.name) {
    const initial = user.name.charAt(0).toUpperCase();
    avatarBtn.textContent = initial;
    avatarBtn.title = `${user.name} (${user.email})`;

    $("profileAvatarLg").textContent = initial;
    $("profileNameDisplay").textContent = user.name;
    $("profileEmailDisplay").textContent = user.email;

    $("loginForm").classList.add("hidden");
    $("profileView").classList.remove("hidden");
  } else {
    avatarBtn.textContent = "S";
    avatarBtn.title = "Sign In";

    $("loginForm").classList.remove("hidden");
    $("profileView").classList.add("hidden");
  }
}

function renderSavedProjects() {
  const saved = JSON.parse(localStorage.getItem("kalacanvas_projects") || "[]");
  const list = $("savedProjectsList");
  if (!saved.length) {
    list.innerHTML = `<p style="font-size:0.78rem; color:var(--text-secondary)">No saved projects yet. Click "+ Save Current" to keep a design.</p>`;
    return;
  }

  list.innerHTML = saved
    .map(
      (item, idx) => `
      <div class="saved-item" data-idx="${idx}">
        <span class="saved-item-title">${item.title}</span>
        <span style="font-size:0.7rem; color:var(--accent-rose)">Load</span>
      </div>
    `
    )
    .join("");

  list.onclick = (e) => {
    const row = e.target.closest(".saved-item");
    if (!row) return;
    snapshotHistory();
    state = { ...state, ...saved[Number(row.dataset.idx)].data };
    syncControlsFromState();
    renderBackgroundTiles();
    renderCanvas();
  };
}

// Generate Procedural Film Grain Pattern for High-Res Export
function createGrainPattern(ctx, opacity) {
  const tile = document.createElement("canvas");
  tile.width = 180;
  tile.height = 180;
  const tCtx = tile.getContext("2d");
  const imgData = tCtx.createImageData(tile.width, tile.height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const v = Math.random() * 255;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = Math.round(opacity * 0.45);
  }

  tCtx.putImageData(imgData, 0, 0);
  return ctx.createPattern(tile, "repeat");
}

// High-Res 1080px Canvas Renderer (used for Preview Modal & Export PNG)
async function renderHighResDataURL() {
  await document.fonts.ready;
  const { width, height } = RATIOS[state.ratio];
  const canvas = $("exportCanvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // 1. Background Mesh or Uploaded Photo
  const bg = BACKGROUNDS.find((b) => b.id === state.bgId) || BACKGROUNDS[0];
  ctx.fillStyle = bg.base;
  ctx.fillRect(0, 0, width, height);

  if (state.uploadedImage) {
    const img = new Image();
    img.src = state.uploadedImage;
    await new Promise((res) => (img.onload = res));
    const scale = Math.max(width / img.width, height / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(img, (width - drawW) / 2, (height - drawH) / 2, drawW, drawH);
  } else {
    const maxDim = Math.max(width, height);
    bg.blobs.forEach((b) => {
      const grad = ctx.createRadialGradient(
        b.x * width,
        b.y * height,
        0,
        b.x * width,
        b.y * height,
        b.r * maxDim
      );
      grad.addColorStop(0, b.color);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    });
  }

  // 2. Moody Vignette
  if (state.vignette > 0) {
    const vig = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.2,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.72
    );
    vig.addColorStop(0, "rgba(0,0,0,0)");
    vig.addColorStop(1, `rgba(0,0,0,${state.vignette / 100})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
  }

  // 3. Film Grain Texture
  if (state.grain > 0) {
    const pattern = createGrainPattern(ctx, state.grain);
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
  }

  // 4. Border Frame
  if (state.frame !== "none" && state.layers.frame) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, width - 92, height - 92);
    if (state.frame === "double") {
      ctx.strokeRect(58, 58, width - 116, height - 116);
    }
    ctx.restore();
  }

  // 5. Typography
  ctx.save();
  ctx.globalAlpha = state.opacity / 100;
  ctx.fillStyle = state.textColor;
  ctx.textAlign = state.align;
  ctx.textBaseline = "top";
  if (state.textShadow) {
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 6;
  }

  const scaledSize = Math.round(state.fontSize * 1.5);
  const lineHeight = Math.round(scaledSize * state.lineHeight);
  const paddingX = 120;
  const anchorX =
    state.align === "left" ? paddingX : state.align === "right" ? width - paddingX : width / 2;

  ctx.font = `400 ${scaledSize}px ${state.font}`;
  const lines = state.layers.quote ? state.quote.split("\n") : [];
  const totalHeight =
    (state.ornament && state.layers.ornament ? 46 : 0) +
    lines.length * lineHeight +
    (state.script && state.layers.script ? scaledSize * 1.3 : 0) +
    (state.divider !== "none" ? 32 : 0) +
    (state.author ? 45 : 0);

  let y = (height - totalHeight) / 2;

  if (state.ornament && state.layers.ornament) {
    ctx.font = "28px serif";
    ctx.fillText(state.ornament, anchorX, y);
    y += 48;
  }

  ctx.font = `400 ${scaledSize}px ${state.font}`;
  lines.forEach((line) => {
    ctx.fillText(line, anchorX, y);
    y += lineHeight;
  });

  if (state.script.trim() && state.layers.script) {
    ctx.fillStyle = "#E8B4A6";
    ctx.font = `400 ${Math.round(scaledSize * 1.45)}px 'Great Vibes', cursive`;
    ctx.fillText(state.script, anchorX, y + 4);
    y += Math.round(scaledSize * 1.35);
  }

  if (state.divider !== "none") {
    y += 18;
    ctx.save();
    ctx.globalAlpha = (state.opacity / 100) * 0.45;
    if (state.divider === "dots") {
      ctx.fillStyle = state.textColor;
      ctx.font = "22px serif";
      ctx.fillText("• • •", anchorX, y - 8);
    } else {
      ctx.strokeStyle = state.textColor;
      ctx.lineWidth = 2;
      const lineStartX =
        state.align === "left"
          ? paddingX
          : state.align === "right"
          ? width - paddingX - 80
          : width / 2 - 40;
      ctx.beginPath();
      ctx.moveTo(lineStartX, y);
      ctx.lineTo(lineStartX + 80, y);
      ctx.stroke();
    }
    ctx.restore();
    y += 16;
  }

  if (state.author.trim()) {
    ctx.fillStyle = state.textColor;
    ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`— ${state.author.toUpperCase()}`, anchorX, y + 16);
  }
  ctx.restore();

  return canvas.toDataURL("image/png", 1.0);
}

init();