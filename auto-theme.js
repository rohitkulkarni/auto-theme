(function () {
  const CONFIG = {
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=Inter:wght@400;600;700&family=Lora:wght@400;600;700&family=Playfair+Display:wght@700&family=Plus+Jakarta+Sans:wght@400;600;700&family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&display=swap",
    defaultBrand: "dusk",
    defaultMode: "light",
    defaultSurface: "clean", // "clean" (white/neutral base) | "tinted" (brand-tinted base)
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
        darkBg: "#12121D",
        darkSurface: "#1B1B2B",
        darkBorder: "#2E2E48",
        fontHeading: "'Playfair Display', serif",
        fontBody: "'Inter', sans-serif",
        radius: "10px",
      },
      crimson: {
        label: "Crimson",
        accent: "#B80C09",
        accentText: "#FFFFFF",
        lightBg: "#FFF8F7",
        lightSurface: "#FDECEC",
        lightBorder: "#F5C6C6",
        darkAccent: "#F25C54",
        darkAccentText: "#1A0505",
        darkBg: "#160B0B",
        darkSurface: "#221212",
        darkBorder: "#3D1E1E",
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
        darkBg: "#0F1612",
        darkSurface: "#17221C",
        darkBorder: "#283A30",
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
        darkBg: "#0B151E",
        darkSurface: "#12212E",
        darkBorder: "#1F374B",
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
        darkBg: "#18100C",
        darkSurface: "#241812",
        darkBorder: "#3D291F",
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
        darkBg: "#13101A",
        darkSurface: "#1D1828",
        darkBorder: "#312944",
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
        darkBg: "#16140C",
        darkSurface: "#221E12",
        darkBorder: "#3A341F",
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
        darkBg: "#0F1416",
        darkSurface: "#171F22",
        darkBorder: "#28353A",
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
        darkBg: "#180B11",
        darkSurface: "#25111A",
        darkBorder: "#3F1D2C",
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
        darkBg: "#0B131C",
        darkSurface: "#121E2C",
        darkBorder: "#1E3249",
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
        darkBg: "#09090B",
        darkSurface: "#18181B",
        darkBorder: "#27272A",
        fontHeading: "'Space Mono', monospace",
        fontBody: "'Inter', sans-serif",
        radius: "4px",
      },
    },
    modes: {
      light: {
        bgPage: "#FFFFFF",
        bgSurface: "#FAFAFA",
        bgCard: "#FFFFFF",
        textPrimary: "#18181B",
        textMuted: "#52525B",
        border: "#E4E4E7",
        shadow: "0 2px 10px rgba(0, 0, 0, 0.04)",
      },
      dark: {
        bgPage: "#09090B",
        bgSurface: "#141417",
        bgCard: "#18181B",
        textPrimary: "#FAFAFA",
        textMuted: "#A1A1AA",
        border: "#27272A",
        shadow: "0 4px 16px rgba(0, 0, 0, 0.35)",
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
    :root {
      --space-xs: 0.35rem;
      --space-sm: 0.75rem;
      --space-md: 1.25rem;
      --space-lg: 1.75rem;
      --space-xl: 2.5rem;
      --color-success: #16A34A;
      --color-warning: #D97706;
      --color-error: #DC2626;
    }

    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0 auto;
      max-width: 960px;
      padding: 4.5rem 1.5rem 3rem;
      background: var(--bg-page);
      color: var(--text-primary);
      font-family: var(--font-body);
      line-height: 1.65;
      transition: background 0.2s ease, color 0.2s ease;
    }

    h1, h2, h3, h4 {
      font-family: var(--font-heading);
      line-height: 1.2;
      margin: 0 0 var(--space-sm);
      letter-spacing: -0.02em;
      color: var(--heading-color, var(--text-primary));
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
      gap: var(--space-md);
      padding-bottom: 0.85rem;
      border-bottom: 1px solid var(--border);
    }

    section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: var(--space-md);
      margin-bottom: var(--space-lg);
    }
    section > article { margin-bottom: 0; }

    article, aside, details {
      background: var(--bg-card, var(--bg-surface));
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: var(--shadow);
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    article:hover {
      border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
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
      transition: opacity 0.15s ease, transform 0.1s ease;
    }
    button:hover, input[type="submit"]:hover { opacity: 0.9; }
    button:active, input[type="submit"]:active { transform: translateY(1px); }
    button[type="reset"], button[data-variant="outline"] {
      background: var(--bg-card, transparent);
      color: var(--text-primary);
      border: 1px solid var(--border);
    }
    button[type="reset"]:hover, button[data-variant="outline"]:hover {
      border-color: var(--accent);
      color: var(--accent);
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
      gap: var(--space-sm);
    }
    fieldset > * { flex: 1 1 200px; margin-bottom: 0; }
    label {
      display: block;
      font-family: var(--font-heading);
      font-weight: 600;
      font-size: 0.9rem;
      margin-bottom: var(--space-xs);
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

  // Base Mode Tokens
  for (const [key, m] of Object.entries(CONFIG.modes)) {
    const selector = key === CONFIG.defaultMode ? `:root, [data-mode="${key}"]` : `[data-mode="${key}"]`;
    css += `${selector} {
      --bg-page: ${m.bgPage};
      --bg-surface: ${m.bgSurface};
      --bg-card: ${m.bgCard};
      --text-primary: ${m.textPrimary};
      --text-muted: ${m.textMuted};
      --border: ${m.border};
      --shadow: ${m.shadow};
    }`;
  }

  // Brand Tokens (Scoped cleanly to [data-brand] without :root specificity leaks)
  for (const [key, b] of Object.entries(CONFIG.brands)) {
    css += `[data-brand="${key}"] {
      --accent: ${b.accent};
      --accent-text: ${b.accentText};
      --font-heading: ${b.fontHeading};
      --font-body: ${b.fontBody};
      --radius: ${b.radius};
    }`;

    // Clean White Canvas mode: keeps white/neutral background, optionally tints display headings
    css += `[data-brand="${key}"][data-surface="clean"][data-mode="light"] {
      --heading-color: ${b.accent};
    }`;

    // Tinted Canvas mode: applies brand background & surface fills
    if (b.lightBg) {
      css += `[data-brand="${key}"][data-surface="tinted"][data-mode="light"] {
        --bg-page: ${b.lightBg};
        --bg-surface: ${b.lightSurface || "#F4F4F5"};
        --bg-card: ${b.lightSurface || "#FFFFFF"};
        --border: ${b.lightBorder || "#E4E4E7"};
        --heading-color: var(--text-primary);
      }`;
    }

    if (b.darkAccent) {
      css += `[data-brand="${key}"][data-mode="dark"] {
        --accent: ${b.darkAccent};
        --accent-text: ${b.darkAccentText || b.accentText};
      }`;
    }

    if (b.darkBg) {
      css += `[data-brand="${key}"][data-surface="tinted"][data-mode="dark"] {
        --bg-page: ${b.darkBg};
        --bg-surface: ${b.darkSurface || "#18181B"};
        --bg-card: ${b.darkSurface || "#18181B"};
        --border: ${b.darkBorder || "#27272A"};
      }`;
    }
  }

  const existingStyle = document.getElementById("auto-theme-styles");
  if (existingStyle) existingStyle.remove();

  const styleTag = document.createElement("style");
  styleTag.id = "auto-theme-styles";
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  const root = document.documentElement;
  let brand = localStorage.getItem("at-brand") || CONFIG.defaultBrand;
  let mode = localStorage.getItem("at-mode") || CONFIG.defaultMode;
  let surface = localStorage.getItem("at-surface") || CONFIG.defaultSurface;

  if (!CONFIG.brands[brand]) brand = CONFIG.defaultBrand;
  if (!CONFIG.modes[mode]) mode = CONFIG.defaultMode;
  if (surface !== "clean" && surface !== "tinted") surface = CONFIG.defaultSurface;

  function setTheme(newBrand, newMode, newSurface = surface) {
    brand = newBrand;
    mode = newMode;
    surface = newSurface;
    root.setAttribute("data-brand", brand);
    root.setAttribute("data-mode", mode);
    root.setAttribute("data-surface", surface);
    localStorage.setItem("at-brand", brand);
    localStorage.setItem("at-mode", mode);
    localStorage.setItem("at-surface", surface);
    updateBar();
  }

  setTheme(brand, mode, surface);

  let barHost;
  function updateBar() {
    if (!barHost || !barHost.shadowRoot) return;
    barHost.shadowRoot.querySelectorAll("[data-brand]").forEach((el) => {
      el.classList.toggle("active", el.dataset.brand === brand);
    });
    barHost.shadowRoot.querySelectorAll("[data-mode]").forEach((el) => {
      el.classList.toggle("active", el.dataset.mode === mode);
    });
    barHost.shadowRoot.querySelectorAll("[data-surface]").forEach((el) => {
      el.classList.toggle("active", el.dataset.surface === surface);
    });
  }

  function mountBar() {
    if (document.getElementById("auto-theme-dock-host")) return;

    barHost = document.createElement("div");
    barHost.id = "auto-theme-dock-host";
    const shadow = barHost.attachShadow({ mode: "open" });

    const brandBtns = Object.entries(CONFIG.brands)
      .map(([k, v]) => `<button data-brand="${k}">${v.label}</button>`)
      .join("");

    shadow.innerHTML = `
      <style>
        .dock {
          position: fixed;
          top: 12px;
          right: 12px;
          left: 12px;
          max-width: fit-content;
          margin-left: auto;
          z-index: 99999;
          display: flex;
          gap: 4px;
          align-items: center;
          overflow-x: auto;
          padding: 5px 8px;
          border-radius: 99px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border, #e4e4e7);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          font-family: system-ui, sans-serif;
        }
        .sep {
          width: 1px;
          height: 14px;
          background: var(--border, #ccc);
          margin: 0 4px;
          flex-shrink: 0;
        }
        button {
          border: none;
          background: transparent;
          color: var(--text-primary, #111);
          padding: 4px 10px;
          border-radius: 99px;
          cursor: pointer;
          font-size: 12px;
          white-space: nowrap;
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
        <button data-surface="clean" title="Clean White Canvas">Clean</button>
        <button data-surface="tinted" title="Brand Tinted Canvas">Tinted</button>
        <span class="sep"></span>
        <button data-mode="light" aria-label="Light Mode">☀️</button>
        <button data-mode="dark" aria-label="Dark Mode">🌙</button>
      </div>
    `;

    shadow.querySelectorAll("[data-brand]").forEach((btn) =>
      btn.addEventListener("click", () => setTheme(btn.dataset.brand, mode, surface))
    );
    shadow.querySelectorAll("[data-surface]").forEach((btn) =>
      btn.addEventListener("click", () => setTheme(brand, mode, btn.dataset.surface))
    );
    shadow.querySelectorAll("[data-mode]").forEach((btn) =>
      btn.addEventListener("click", () => setTheme(brand, btn.dataset.mode, surface))
    );

    document.body.prepend(barHost);
    updateBar();
  }

  if (document.body) {
    mountBar();
  } else {
    window.addEventListener("DOMContentLoaded", mountBar);
  }

  window.AutoTheme = {
    setBrand: (b) => CONFIG.brands[b] && setTheme(b, mode, surface),
    setMode: (m) => CONFIG.modes[m] && setTheme(brand, m, surface),
    setSurface: (s) => (s === "clean" || s === "tinted") && setTheme(brand, mode, s),
    getState: () => ({ brand, mode, surface }),
  };
})();
