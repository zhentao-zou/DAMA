const METHODS = [
  { name: "GeoChat-FT (7B)", venue: "CVPR 2024", ours: false },
  { name: "LLaVA-1.5-FT (7B)", venue: "CVPR 2024", ours: false },
  { name: "CSDNet", venue: "Inf. Fusion 2024", ours: false },
  { name: "Qwen2.5-VL-FT (3B)", venue: "Tech. report", ours: false },
  { name: "RemoteShield (8B)", venue: "arXiv 2025", ours: false },
  { name: "DAMA, DA-SFT (3B)", venue: "TGRS", ours: true },
  { name: "DAMA, LE-GRPO (3B)", venue: "TGRS", ours: true, primary: true },
];

const RESULTS = {
  vrs: {
    "0.4": [
      [54.38, [14.31, 15.27, 15.55, 16.47, 15.40], [12.31, 13.55, 12.33, 9.67, 11.97]],
      [53.66, [11.84, 21.25, 14.99, 15.59, 15.92], [11.93, 12.64, 11.47, 12.14, 12.05]],
      [75.99, [32.25, 36.85, 33.56, 30.24, 33.23], [35.14, 39.58, 27.67, 32.63, 33.76]],
      [29.83, [20.62, 19.82, 22.38, 17.80, 20.15], [23.10, 22.28, 24.36, 19.33, 22.27]],
      [40.32, [30.18, 28.82, 26.82, 31.53, 29.34], [32.73, 30.75, 29.23, 31.74, 31.11]],
      [58.20, [40.36, 36.81, 37.61, 27.61, 35.60], [44.51, 39.79, 40.04, 31.55, 38.97]],
      [60.67, [41.06, 37.24, 39.09, 30.55, 36.99], [45.17, 40.21, 41.30, 33.05, 39.93]],
    ],
    "0.5": [
      [42.29, [10.68, 11.31, 11.46, 12.12, 11.39], [8.55, 8.92, 8.49, 6.31, 8.07]],
      [39.62, [8.06, 14.85, 9.93, 10.68, 10.88], [7.33, 7.92, 7.13, 7.46, 7.46]],
      [70.17, [26.65, 30.79, 27.80, 24.10, 27.34], [20.08, 20.41, 18.62, 17.29, 19.10]],
      [21.70, [14.20, 13.43, 15.60, 11.62, 13.71], [16.75, 15.72, 17.84, 13.10, 15.85]],
      [32.48, [22.64, 23.48, 22.17, 29.53, 24.45], [21.75, 21.85, 23.69, 31.23, 24.63]],
      [51.81, [34.27, 30.89, 31.82, 22.62, 29.90], [38.34, 33.12, 34.17, 26.12, 32.94]],
      [54.53, [34.44, 31.16, 33.45, 25.29, 31.09], [38.94, 33.88, 34.01, 27.04, 33.47]],
    ],
    "0.7": [
      [15.85, [3.82, 4.29, 4.35, 4.77, 4.31], [2.49, 2.62, 2.36, 1.50, 2.24]],
      [12.96, [2.36, 4.28, 2.76, 3.30, 3.17], [1.65, 1.87, 1.49, 1.78, 1.70]],
      [46.79, [14.78, 17.66, 15.48, 12.70, 15.16], [5.95, 6.06, 5.63, 4.93, 5.64]],
      [9.96, [5.58, 4.98, 6.64, 4.19, 5.35], [7.07, 6.28, 8.35, 5.19, 6.72]],
      [21.32, [17.48, 16.72, 18.93, 17.36, 17.62], [10.32, 9.48, 11.42, 9.46, 10.17]],
      [35.07, [20.50, 17.57, 18.95, 12.16, 17.29], [22.92, 18.50, 20.43, 14.26, 19.03]],
      [37.56, [19.40, 17.77, 20.19, 13.73, 17.77], [23.45, 19.12, 17.90, 13.79, 18.56]],
    ],
  },
  dior: {
    "0.4": [
      [46.12, [32.16, 33.25, 30.19, 32.16, 31.94], [18.14, 18.54, 16.63, 17.50, 17.70]],
      [43.24, [25.86, 26.61, 24.89, 26.57, 25.98], [6.71, 6.94, 6.27, 6.93, 6.71]],
      [81.35, [30.87, 33.86, 29.88, 29.20, 30.95], [28.81, 31.31, 27.67, 27.22, 28.75]],
      [40.51, [30.23, 29.35, 27.78, 32.61, 29.99], [28.63, 27.14, 25.42, 30.13, 27.83]],
      [45.38, [31.81, 29.92, 28.05, 32.61, 30.60], [27.19, 26.53, 24.87, 28.98, 26.89]],
      [52.45, [31.66, 33.67, 32.35, 32.89, 32.64], [30.63, 31.65, 29.78, 31.08, 30.78]],
      [54.88, [32.85, 34.77, 32.83, 34.86, 33.83], [31.85, 32.77, 30.09, 33.35, 32.01]],
    ],
    "0.5": [
      [36.46, [27.69, 28.71, 25.48, 27.71, 27.40], [14.52, 14.65, 12.93, 14.15, 14.06]],
      [31.84, [18.31, 19.05, 16.73, 18.55, 18.16], [4.07, 4.11, 3.80, 4.04, 4.00]],
      [78.66, [26.79, 29.71, 27.74, 26.60, 27.71], [26.70, 29.49, 25.72, 25.06, 26.74]],
      [29.06, [25.71, 24.01, 22.26, 27.77, 24.94], [23.51, 22.38, 20.32, 25.71, 22.98]],
      [34.84, [25.34, 23.17, 20.92, 23.24, 23.17], [24.35, 22.35, 19.68, 23.23, 22.40]],
      [47.33, [26.61, 28.70, 26.85, 27.78, 27.49], [25.91, 26.79, 25.03, 25.60, 25.83]],
      [50.13, [27.78, 29.61, 27.58, 29.87, 28.71], [27.22, 28.15, 25.10, 28.74, 27.30]],
    ],
    "0.7": [
      [14.42, [15.66, 16.49, 13.19, 15.55, 15.22], [6.71, 6.94, 5.66, 6.35, 6.41]],
      [10.31, [5.09, 5.70, 4.66, 5.12, 5.14], [0.78, 0.84, 0.73, 0.86, 0.80]],
      [66.03, [17.19, 21.22, 15.97, 14.61, 17.25], [15.52, 18.43, 14.35, 13.03, 15.33]],
      [12.95, [15.48, 12.57, 11.99, 16.55, 14.15], [12.95, 11.59, 10.72, 15.48, 12.69]],
      [24.93, [14.38, 12.85, 15.39, 12.81, 13.86], [9.84, 8.96, 12.53, 10.32, 10.41]],
      [32.74, [15.39, 17.27, 15.14, 15.00, 15.70], [15.25, 16.14, 13.77, 13.03, 14.55]],
      [35.26, [16.24, 18.20, 15.31, 17.92, 16.92], [15.87, 17.07, 13.62, 17.30, 15.97]],
    ],
  },
};

const ABLATION = {
  vrs: [
    ["Baseline", false, false, [20.62, 19.82, 24.72, 19.23]],
    ["LVA only", true, false, [32.22, 26.99, 26.34, 21.12]],
    ["TSA only", false, true, [31.04, 32.84, 30.32, 24.98]],
    ["LVA + TSA", true, true, [40.36, 36.81, 37.61, 27.61]],
  ],
  dior: [
    ["Baseline", false, false, [19.63, 17.06, 18.05, 12.68]],
    ["LVA only", true, false, [24.14, 26.42, 26.38, 23.42]],
    ["TSA only", false, true, [29.12, 30.13, 27.04, 28.08]],
    ["LVA + TSA", true, true, [31.66, 33.67, 32.35, 32.89]],
  ],
};

const QUAL = {
  vrs: {
    src: "assets/qual-vrs.jpg",
    alt: "Qualitative visual grounding on VRSBench-Ref under naturalistic text and image corruptions.",
    cap: "VRSBench-Ref. Green boxes are ground truth; other colors are predictions. Instructions use naturalistic text perturbations. From top to bottom the corruptions are atmospheric blur, synthetic cloud cover, and salt-and-pepper noise.",
  },
  dior: {
    src: "assets/qual-dior.jpg",
    alt: "Qualitative visual grounding on DIOR-RSVG under naturalistic text and image corruptions.",
    cap: "DIOR-RSVG. Green boxes are ground truth; other colors are predictions. Instructions use naturalistic text perturbations, including colloquial rewrites and mild typos. Columns are labeled in the figure.",
  },
};

const state = { dataset: "vrs", iou: "0.4", ablation: "vrs", qual: "vrs" };

const keyOf = (n) => Math.round(n * 100);
const fmt = (n) => n.toFixed(2);

function classesFor(columns) {
  const ranks = columns[0].map((_, col) => {
    const uniq = [...new Set(columns.map((row) => keyOf(row[col])))].sort((a, b) => b - a);
    return { best: uniq[0], second: uniq[1] };
  });
  return columns.map((row) => row.map((value, col) => {
    const k = keyOf(value);
    if (k === ranks[col].best) return "best";
    if (k === ranks[col].second) return "second";
    return "";
  }));
}

function render() {
  const rows = RESULTS[state.dataset][state.iou];
  const flat = rows.map(([clean, nat, per]) => [clean, ...nat, ...per]);
  const marks = classesFor(flat);
  const head = document.querySelector("#result-table thead");
  const body = document.querySelector("#result-table tbody");
  const sub = ["S&amp;P", "Blur", "Cloud", "Compress", "Avg."];
  head.innerHTML = `
    <tr>
      <th rowspan="2">Method</th>
      <th rowspan="2">Venue</th>
      <th rowspan="2">Clean</th>
      <th class="group-nat" colspan="5">Naturalistic text</th>
      <th class="group-per" colspan="5">Persona text</th>
    </tr>
    <tr>
      ${sub.map((name, i) => `<th class="${i === 4 ? "avg group-nat" : "group-nat"}">${name}</th>`).join("")}
      ${sub.map((name, i) => `<th class="${i === 4 ? "avg group-per" : "group-per"}">${name}</th>`).join("")}
    </tr>`;
  body.innerHTML = METHODS.map((method, i) => {
    const cells = flat[i].map((value, col) => {
      const family = col === 0 ? "" : col <= 5 ? "nat" : "per";
      const avg = col === 5 || col === 10 ? "avg" : "";
      return `<td class="${[family, avg, marks[i][col]].filter(Boolean).join(" ")}">${fmt(value)}</td>`;
    }).join("");
    const rowClass = method.primary ? "is-ours" : "";
    return `<tr class="${rowClass}"><td>${method.name}</td><td>${method.venue}</td>${cells}</tr>`;
  }).join("");

  const ab = ABLATION[state.ablation];
  const abBody = document.querySelector("#ablation-table tbody");
  const best = ab[0][3].map((_, col) => Math.max(...ab.map((row) => keyOf(row[3][col]))));
  abBody.innerHTML = ab.map((row) => {
    const mark = (on) => `<span class="${on ? "on" : "off"}">${on ? "✓" : "–"}</span>`;
    const vals = row[3].map((value, col) => `<td class="${keyOf(value) === best[col] ? "best" : ""}">${fmt(value)}</td>`).join("");
    return `<tr class="${row[1] && row[2] ? "is-ours" : ""}"><td>${row[0]}</td><td>${mark(row[1])}</td><td>${mark(row[2])}</td>${vals}</tr>`;
  }).join("");

  const qual = QUAL[state.qual];
  const img = document.getElementById("qual-img");
  img.src = qual.src;
  img.alt = qual.alt;
  document.getElementById("qual-cap").textContent = qual.cap;

  document.querySelectorAll("[data-set]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.set === state.dataset));
  });
  document.querySelectorAll("[data-iou]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.iou === state.iou));
  });
  document.querySelectorAll("[data-ab]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.ab === state.ablation));
  });
  document.querySelectorAll("[data-qual]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.qual === state.qual));
  });
}

function bindPress(selector, key, apply) {
  document.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener("click", () => {
      apply(btn.dataset[key]);
      render();
    });
  });
}

document.getElementById("code-btn").addEventListener("click", () => {
  const toast = document.getElementById("toast");
  toast.textContent = "Code link is a placeholder. Point this button at the public repository before publishing.";
});

document.getElementById("copy-bib").addEventListener("click", async () => {
  const text = document.getElementById("bib").innerText;
  const btn = document.getElementById("copy-bib");
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  btn.textContent = "Copied";
  setTimeout(() => { btn.textContent = "Copy"; }, 1400);
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
document.querySelectorAll("[data-zoom]").forEach((node) => {
  node.addEventListener("click", () => {
    const img = node.querySelector("img") || node;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});
document.getElementById("lightbox-close").addEventListener("click", () => lightbox.classList.remove("open"));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.classList.remove("open");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") lightbox.classList.remove("open");
});

const nav = document.querySelector(".nav");
document.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

bindPress("[data-set]", "set", (value) => { state.dataset = value; });
bindPress("[data-iou]", "iou", (value) => { state.iou = value; });
bindPress("[data-ab]", "ab", (value) => { state.ablation = value; });
bindPress("[data-qual]", "qual", (value) => { state.qual = value; });
render();
