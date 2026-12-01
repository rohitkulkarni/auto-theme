(function () {
  const CONFIG = {
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Inter:wght@400;600;700&family=Lora:wght@400;600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@600;700&family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&display=swap",
    defaultBrand: "dusk",
    defaultMode: "light",
    brands: {
      dusk: {
        label: "Dusk",
        accent: "#42426F",
        accentText: "#FFFFFF",
        lightBg: "#FFF5F2",
        lightSurface: "#FFE5DD",
        lightBorder: "#F5C2B3",
        darkAccent: "#F08A8A",
        darkAccentText: "#1A1B2E",
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Inter', sans-serif",
        radius: "10px",
      },
      sage: {
        label: "Sage",
        accent: "#2E4D3D",
        accentText: "#FFFFFF",
        lightBg: "#F7F7F2",
        lightSurface: "#DCEAD9",
        lightBorder: "#B9D4B5",
        darkAccent: "#A3C9A8",
        darkAccentText: "#18181B",
        fontHeading: "'Lora', serif",
        fontBody: "'DM Sans', sans-serif",
        radius: "8px",
      },
      ocean: {
        label: "Ocean",
        accent: "#1B4965",
        accentText: "#FFFFFF",
        lightBg: "#E6F4F1",
        lightSurface: "#D0ECEA",
        lightBorder: "#A8DADC",
        darkAccent: "#29ADB2",
        darkAccentText: "#0D1B2A",
        fontHeading: "'Plus Jakarta Sans', sans-serif",
        fontBody: "'Inter', sans-serif",
        radius: "8px",
      },
      sunset: {
        label: "Sunset",
        accent: "#E94F37",
        accentText: "#FFFFFF",
        lightBg: "#FFF2E7",
        lightSurface: "#FDD9B5",
        lightBorder: "#F7BC85",
        darkAccent: "#F9844A",
        darkAccentText: "#18181B",
        fontHeading: "'Space Grotesk', sans-serif",
        fontBody: "'DM Sans', sans-serif",
        radius: "12px",
      },
      lavender: {
        label: "Lavender",
        accent: "#5E4B8B",
        accentText: "#FFFFFF",
        lightBg: "#F6F2FB",
        lightSurface: "#E7D6F7",
        lightBorder: "#CFAEEB",
        darkAccent: "#B9A7E0",
        darkAccentText: "#18181B",
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Plus Jakarta Sans', sans-serif",
        radius: "14px",
      },
      mustard: {
        label: "Mustard",
        accent: "#D4A017",
        accentText: "#18181B",
        lightBg: "#FFFDF5",
        lightSurface: "#F7E7B5",
        lightBorder: "#E5CC80",
        darkAccent: "#F0C94C",
        darkAccentText: "#18181B",
        fontHeading: "'Space Grotesk', sans-serif",
        fontBody: "'Inter', sans-serif",
        radius: "6px",
      },
      tealGray: {
        label: "Teal",
        accent: "#455A64",
        accentText: "#FFFFFF",
        lightBg: "#ECEFF1",
        lightSurface: "#CFD8DC",
        lightBorder: "#B0BEC5",
        darkAccent: "#80CBC4",
        darkAccentText: "#18181B",
        fontHeading: "'Inter', sans-serif",
        fontBody: "'Inter', sans-serif",
        radius: "6px",
      },
      berry: {
        label: "Berry",
        accent: "#9D174D",
        accentText: "#FFFFFF",
        lightBg: "#FFE6EC",
        lightSurface: "#FBCAD6",
        lightBorder: "#F7A1B3",
        darkAccent: "#F7A1B3",
        darkAccentText: "#2B0618",
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Lora', serif",
        radius: "10px",
      },
      arctic: {
        label: "Arctic",
        accent: "#1E88E5",
        accentText: "#FFFFFF",
        lightBg: "#E3F2FD",
        lightSurface: "#BBDEFB",
        lightBorder: "#90CAF9",
        darkAccent: "#64B5F6",
        darkAccentText: "#0D1B2A",
        fontHeading: "'Plus Jakarta Sans', sans-serif",
        fontBody: "'Inter', sans-serif",
        radius: "8px",
      },
      neutral: {
        label: "Neutral",
        accent: "#333333",
        accentText: "#FFFFFF",
        lightBg: "#FAFAFA",
        lightSurface: "#EEEEEE",
        lightBorder: "#BDBDBD",
        darkAccent: "#EEEEEE",
        darkAccentText: "#18181B",
        fontHeading: "'Space Mono', monospace",
        fontBody: "'Inter', sans-serif",
        radius: "4px",
      },
    },
    modes: {
      light: {
        bgPage: "#ffffff",
        bgSurface: "#f4f4f5",
        textPrimary: "#18181b",
        textMuted: "#52525b",
        border: "#e4e4e7",
      },
      dark: {
        bgPage: "#09090b",
        bgSurface: "#18181b",
        textPrimary: "#fafafa",
        textMuted: "#a1a1aa",
        border: "#27272a",
      },
    },
  };

  if (!document.querySelector(`link[href="${CONFIG.fontsUrl}"]`)) {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = CONFIG.fontsUrl;
    document.head.appendChild(fontLink);
  }

  let css = `
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0 auto;
      max-width: 960px;
      padding: 4.5rem 1.25rem 3rem;
      background: var(--bg-page);
      color: var(--text-primary);
      font-family: var(--font-body);
      line-height: 1.65;
      transition: background 0.2s ease, color 0.2s ease;
    }
    h1, h2, h3, h4 {
      font-family: var(--font-heading);
      line-height: 1.2;
      margin: 0 0 0.75rem;
      letter-spacing: -0.02em;
    }
    h1 { font-size: clamp(1.85rem, 4vw, 2.5rem); }
    h2 { font-size: clamp(1.4rem, 3vw, 1.85rem); }
    h3 { font-size: 1.2rem; }
    p { margin: 0 0 1rem; }
    small, footer { color: var(--text-muted); font-size: 0.875rem; }
    hr { border: none; border-top: 1px solid var(--border); margin: 2rem 0; }
    code, pre {
      font-family: 'Space Mono', monospace;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 0.15rem 0.4rem;
      font-size: 0.875em;
    }
    pre { padding: 1rem; overflow-x: auto; }
    pre code { border: none; padding: 0; background: transparent; }
    a { color: var(--accent); text-decoration: none; font-weight: 600; }
    a:hover { text-decoration: underline; }
    header { margin-bottom: 2rem; }
    nav {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.25rem;
      padding-bottom: 0.85rem;
      border-bottom: 1px solid var(--border);
    }
    section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.25rem;
      margin-bottom: 1.75rem;
    }
    section > article { margin-bottom: 0; }
    article, aside, details {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
      margin-bottom: 1.5rem;
    }
    blockquote {
      margin: 0 0 1.5rem;
      padding: 1rem 1.25rem;
      border-left: 4px solid var(--accent);
      background: var(--bg-surface);
      border-radius: 0 var(--radius) var(--radius) 0;
    }
    summary { font-family: var(--font-heading); font-weight: 600; cursor: pointer; }
    button, input[type="submit"], input[type="button"] {
      background: var(--accent);
      color: var(--accent-text);
      border: 1px solid var(--accent);
      border-radius: var(--radius);
      padding: 0.65rem 1.25rem;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    button:hover, input[type="submit"]:hover { opacity: 0.88; }
    button[type="reset"], button[data-variant="outline"] {
      background: transparent;
      color: var(--text-primary);
      border: 1px solid var(--border);
    }
    mark {
      background: var(--accent);
      color: var(--accent-text);
      padding: 0.15rem 0.55rem;
      border-radius: 99px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    fieldset {
      border: none;
      padding: 0;
      margin: 0 0 1rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    fieldset > * { flex: 1 1 200px; margin-bottom: 0; }
    label {
      display: block;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: 0.35rem;
    }
    input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]),
    textarea, select {
      width: 100%;
      padding: 0.65rem 0.85rem;
      margin-bottom: 1rem;
      background: var(--bg-page);
      color: var(--text-primary);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      font-family: var(--font-body);
      font-size: 0.95rem;
    }
    input:focus, textarea:focus, select:focus {
      outline: 2px solid var(--accent);
      outline-offset: -1px;
    }
    table { width: 100%; border-collapse: collapse; margin-bottom: 1.5rem; }
    th, td { text-align: left; padding: 0.75rem; border-bottom: 1px solid var(--border); }
    th { font-family: var(--font-heading); background: var(--bg-surface); }
    img, video { max-width: 100%; height: auto; border-radius: var(--radius); }
  `;

  for (const [key, m] of Object.entries(CONFIG.modes)) {
    const prefix = key === CONFIG.defaultMode ? ":root, " : "";
    css += `${prefix}[data-mode="${key}"] {
      --bg-page: ${m.bgPage};
      --bg-surface: ${m.bgSurface};
      --text-primary: ${m.textPrimary};
      --text-muted: ${m.textMuted};
      --border: ${m.border};
    }`;
  }

  for (const [key, b] of Object.entries(CONFIG.brands)) {
    const prefix = key === CONFIG.defaultBrand ? ":root, " : "";
    css += `${prefix}[data-brand="${key}"] {
      --accent: ${b.accent};
      --accent-text: ${b.accentText};
      --font-heading: ${b.fontHeading};
      --font-body: ${b.fontBody};
      --radius: ${b.radius};
    }`;
    if (b.lightBg) {
      css += `${prefix}[data-brand="${key}"][data-mode="light"] {
        --bg-page: ${b.lightBg};
        --bg-surface: ${b.lightSurface || "#f4f4f5"};
        --border: ${b.lightBorder || "#e4e4e7"};
      }`;
    }
    if (b.darkAccent) {
      css += `[data-brand="${key}"][data-mode="dark"] {
        --accent: ${b.darkAccent};
        --accent-text: ${b.darkAccentText || b.accentText};
      }`;
    }
  }

  const styleTag = document.createElement("style");
  styleTag.id = "auto-theme-styles";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  const root = document.documentElement;
  let brand = localStorage.getItem("at-brand") || CONFIG.defaultBrand;
  let mode = localStorage.getItem("at-mode") || CONFIG.defaultMode;
  if (!CONFIG.brands[brand]) brand = CONFIG.defaultBrand;
  if (!CONFIG.modes[mode]) mode = CONFIG.defaultMode;

  let barHost;
  function updateBar() {
    if (!barHost || !barHost.shadowRoot) return;
    barHost.shadowRoot.querySelectorAll("[data-brand]").forEach((el) => {
      el.classList.toggle("active", el.dataset.brand === brand);
    });
    barHost.shadowRoot.querySelectorAll("[data-mode]").forEach((el) => {
      el.classList.toggle("active", el.dataset.mode === mode);
    });
  }

  function setTheme(newBrand, newMode) {
    brand = newBrand;
    mode = newMode;
    root.setAttribute("data-brand", brand);
    root.setAttribute("data-mode", mode);
    localStorage.setItem("at-brand", brand);
    localStorage.setItem("at-mode", mode);
    updateBar();
  }

  setTheme(brand, mode);

  window.AutoTheme = {
    setBrand: (b) => CONFIG.brands[b] && setTheme(b, mode),
    setMode: (m) => CONFIG.modes[m] && setTheme(brand, m),
    getState: () => ({ brand, mode }),
  };

  function mountBar() {
    if (document.getElementById("auto-theme-dock")) return;
    barHost = document.createElement("div");
    barHost.id = "auto-theme-dock";
    const shadow = barHost.attachShadow({ mode: "open" });

    const brandBtns = Object.entries(CONFIG.brands)
      .map(([k, v]) => `<button data-brand="${k}">${v.label}</button>`)
      .join("");

    shadow.innerHTML = `
      <style>
        .dock {
          position: fixed;
          top: 10px;
          left: 10px;
          right: 10px;
          z-index: 999999;
          display: flex;
          gap: 4px;
          align-items: center;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          padding: 6px 10px;
          border-radius: 99px;
          background: var(--bg-surface, #f4f4f5);
          border: 1px solid var(--border, #e4e4e7);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
          font-family: system-ui, sans-serif;
        }
        .dock::-webkit-scrollbar { display: none; }
        .sep {
          width: 1px;
          height: 16px;
          background: var(--border, #ccc);
          margin: 0 4px;
          flex-shrink: 0;
        }
        button {
          border: none;
          background: transparent;
          color: var(--text-primary, #111);
          padding: 5px 11px;
          border-radius: 99px;
          cursor: pointer;
          font-size: 12px;
          white-space: nowrap;
          flex-shrink: 0;
        }
        button.active {
          background: var(--accent, #42426F);
          color: var(--accent-text, #fff);
          font-weight: 600;
        }
      </style>
      <div class="dock">
        ${brandBtns}
        <span class="sep"></span>
        <button data-mode="light" aria-label="Light Mode">☀️</button>
        <button data-mode="dark" aria-label="Dark Mode">🌙</button>
      </div>
    `;

    shadow.querySelectorAll("[data-brand]").forEach((btn) =>
      btn.addEventListener("click", () => setTheme(btn.dataset.brand, mode))
    );
    shadow.querySelectorAll("[data-mode]").forEach((btn) =>
      btn.addEventListener("click", () => setTheme(brand, btn.dataset.mode))
    );

    document.body.prepend(barHost);
    updateBar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBar);
  } else {
    mountBar();
  }
})();
