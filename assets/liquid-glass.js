/* liquid-glass.js: the behaviour behind liquid-glass.css. No dependencies.

   <script src="liquid-glass.js" defer></script>   (or import it as a module; it
   attaches itself to window.LiquidGlass and starts on DOMContentLoaded)

   What it does:
   - Light: the specular rim's light angle follows the pointer (--lg-light), and the
     highlight pools under the cursor on hovered glass (data-lg-hover, --lg-x/--lg-y).
   - Touch: pressing .glass-interactive glows from the fingertip, grows, and flexes
     toward the finger like gel (data-lg-press, --lg-dx/--lg-dy), then springs back.
   - Lens (Chromium only): each top-level .glass gets an SVG displacement filter sized
     to it, so its rim refracts what is behind it. The CSS puts it LAST in
     backdrop-filter, after the blur (lens first leaks sharp text at the rim).
     Nested glass (a fill) gets no lens. Safari and Firefox keep the frosted rim.
   - Controls: wires [data-lg="segmented"], [data-lg="slider"], [data-lg="switch"],
     [data-lg="tabs"], [data-lg="theme"] and [data-lg="stepper"] (markup in
     references/web.md). Each is optional.
   Respects prefers-reduced-motion, prefers-reduced-transparency and prefers-contrast. */
(function () {
  "use strict";
  if (typeof window === "undefined" || window.LiquidGlass) return;

  const mq = (q) => window.matchMedia(q);
  const reducedMotion = mq("(prefers-reduced-motion: reduce)");

  /* ── Light and touch ─────────────────────────────────────────────────── */
  function pointerEngine() {
    const root = document.documentElement;
    const fine = mq("(hover: hover) and (pointer: fine)");
    let hoverEl = null, press = null, last = null, frame = 0;

    const setPoint = (el, e) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--lg-x", `${Math.round(e.clientX - b.left)}px`);
      el.style.setProperty("--lg-y", `${Math.round(e.clientY - b.top)}px`);
    };
    // The gel gives a little, then less and less: never more than `reach` px.
    const give = (d, reach) => Math.sign(d) * reach * (1 - Math.exp(-Math.abs(d) / (reach * 4)));

    const paint = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      if (fine.matches && !reducedMotion.matches) {
        const ax = e.clientX / innerWidth - 0.5, ay = e.clientY / innerHeight - 0.5;
        root.style.setProperty("--lg-light", `${Math.round(135 + ax * 40 - ay * 24)}deg`);
      }
      if (e.pointerType === "mouse" && fine.matches) {
        const t = e.target instanceof Element ? e.target.closest(".glass") : null;
        if (t !== hoverEl) {
          hoverEl && hoverEl.removeAttribute("data-lg-hover");
          hoverEl = t;
          t && t.setAttribute("data-lg-hover", "");
        }
        if (t) setPoint(t, e);
      }
      if (press && e.pointerId === press.id) {
        setPoint(press.el, e);
        if (!reducedMotion.matches) {
          press.el.style.setProperty("--lg-dx", `${give(e.clientX - press.x, press.reach).toFixed(2)}px`);
          press.el.style.setProperty("--lg-dy", `${give(e.clientY - press.y, press.reach).toFixed(2)}px`);
        }
      }
    };
    const onMove = (e) => { last = e; if (!frame) frame = requestAnimationFrame(paint); };
    const onDown = (e) => {
      if (e.button !== 0) return;
      const el = e.target instanceof Element ? e.target.closest(".glass-interactive") : null;
      if (!el || el.matches(":disabled, [aria-disabled='true']")) return;
      const b = el.getBoundingClientRect();
      press = { el, id: e.pointerId, x: e.clientX, y: e.clientY, reach: Math.min(6, Math.max(2, Math.min(b.width, b.height) * 0.12)) };
      setPoint(el, e);
      el.setAttribute("data-lg-press", "");
    };
    const release = (e) => {
      if (!press || (e && e.pointerId !== undefined && e.pointerId !== press.id)) return;
      const { el } = press;
      press = null;
      el.removeAttribute("data-lg-press");
      el.style.removeProperty("--lg-dx");
      el.style.removeProperty("--lg-dy");
    };
    const onLeave = () => { hoverEl && hoverEl.removeAttribute("data-lg-hover"); hoverEl = null; release(); };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    addEventListener("pointerup", release, { passive: true });
    addEventListener("pointercancel", release, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    addEventListener("blur", onLeave);
  }

  /* ── Lens ────────────────────────────────────────────────────────────── */
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Only Chromium bends a backdrop with an SVG filter; elsewhere the declaration
  // would be dropped, so the lens is opt-in by engine.
  function lensSupported() {
    const brands = navigator.userAgentData && navigator.userAgentData.brands;
    return Boolean(brands && brands.some((b) => b.brand === "Chromium"));
  }

  // Signed distance to a w×h rounded rectangle centred on (cx, cy), radius r.
  function sdBox(px, py, cx, cy, w, h, r) {
    const qx = Math.abs(px - cx) - w / 2 + r, qy = Math.abs(py - cy) - h / 2 + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
  }

  // Displacement map: red/green encode how far each pixel samples sideways. The bend
  // lives in a bezel at the rim (convex squircle profile); the middle stays clear.
  function lensMap(width, height, radius, bezel, strength) {
    const q = Math.min(1, 480 / Math.max(width, height));
    const w = Math.max(2, Math.round(width * q)), h = Math.max(2, Math.round(height * q));
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const img = ctx.createImageData(w, h), d = img.data;
    const cx = width / 2, cy = height / 2, eps = 0.5;
    const bend = (t) => (1 - Math.min(Math.max(t, 0), 1)) ** 2.6;
    for (let y = 0; y < h; y++) {
      const py = (y + 0.5) / q;
      for (let x = 0; x < w; x++) {
        const px = (x + 0.5) / q, o = (y * w + x) * 4;
        d[o + 2] = 128; d[o + 3] = 255;
        const inside = -sdBox(px, py, cx, cy, width, height, radius);
        if (inside < 0 || inside >= bezel) { d[o] = 128; d[o + 1] = 128; continue; }
        let nx = sdBox(px + eps, py, cx, cy, width, height, radius) - sdBox(px - eps, py, cx, cy, width, height, radius);
        let ny = sdBox(px, py + eps, cx, cy, width, height, radius) - sdBox(px, py - eps, cx, cy, width, height, radius);
        const len = Math.hypot(nx, ny) || 1; nx /= len; ny /= len;
        const m = bend(inside / bezel); // sample inward: the rim magnifies what lies inside it
        d[o] = Math.round(128 - 127 * m * nx);
        d[o + 1] = Math.round(128 - 127 * m * ny);
      }
    }
    ctx.putImageData(img, 0, 0);
    return { href: canvas.toDataURL("image/png"), scale: strength * 2 };
  }

  // Thicker glass bends more: controls thin, panels thicker, sheets thickest.
  function lensFor(el, w, h) {
    const short = Math.min(w, h);
    if (el.classList.contains("glass-raised")) return { bezel: Math.min(30, short / 3), strength: 18 };
    if (el.classList.contains("glass-control") || short <= 64) return { bezel: Math.min(short / 2, 14), strength: 9 };
    return { bezel: Math.min(24, short / 3), strength: 14 };
  }

  function lensEngine() {
    const blocked = mq("(prefers-reduced-transparency: reduce), (prefers-contrast: more)");
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
    const defs = document.createElementNS(SVG_NS, "defs");
    svg.append(defs);
    document.body.append(svg);

    const filters = new Map(), assigned = new Map(), tracked = new Set(), pending = new Set();
    let seq = 0, timer = 0, queued = false;

    const drop = (el) => {
      const key = assigned.get(el);
      if (!key) return;
      assigned.delete(el);
      el.style.removeProperty("--lg-lens");
      const f = filters.get(key);
      if (f && --f.users <= 0) { f.node.remove(); filters.delete(key); }
    };
    const eligible = (el) => el.isConnected && el.classList.contains("glass") && !blocked.matches && !(el.parentElement && el.parentElement.closest(".glass, .surface, .list"));

    const update = (el) => {
      if (!svg.isConnected) document.body.append(svg); // a framework may have re-rendered <body>
      if (!eligible(el)) return drop(el);
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (w < 8 || h < 8) return drop(el);
      const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, Math.min(w, h) / 2);
      const { bezel, strength } = lensFor(el, w, h);
      const prism = el.classList.contains("glass-prism"); // opt-in colour split at the rim
      const key = `${w}x${h}r${Math.round(r)}b${Math.round(bezel)}s${strength}${prism ? "p" : ""}`;
      if (assigned.get(el) === key) return;
      drop(el);
      let f = filters.get(key);
      if (!f) {
        const map = lensMap(w, h, r, bezel, strength);
        if (!map) return;
        const id = `lg-lens-${++seq}`;
        const node = document.createElementNS(SVG_NS, "filter");
        for (const [k, v] of Object.entries({ id, x: "0", y: "0", width: String(w), height: String(h), filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" })) node.setAttribute(k, v);
        const fe = document.createElementNS(SVG_NS, "feImage");
        for (const [k, v] of Object.entries({ href: map.href, x: "0", y: "0", width: String(w), height: String(h), preserveAspectRatio: "none", result: "lens" })) fe.setAttribute(k, v);
        const add = (tag, attrs) => {
          const n = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
          node.append(n);
        };
        const displace = (scale, result) => add("feDisplacementMap", { in: "SourceGraphic", in2: "lens", scale: String(scale), xChannelSelector: "R", yChannelSelector: "G", ...(result && { result }) });
        node.append(fe);
        if (prism) {
          // Dispersion: bend red, green and blue by slightly different amounts, keep one
          // channel from each pass, then add them back. Flat areas recombine unchanged.
          [["r", 1.35, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
           ["g", 1, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
           ["b", 0.65, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"]].forEach(([c, k, values]) => {
            displace(map.scale * k, `d${c}`);
            add("feColorMatrix", { in: `d${c}`, type: "matrix", values, result: c });
          });
          add("feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" });
          add("feBlend", { in: "rg", in2: "b", mode: "screen" });
        } else {
          displace(map.scale);
        }
        defs.append(node);
        f = { id, node, users: 0 };
        filters.set(key, f);
      }
      f.users += 1;
      assigned.set(el, key);
      el.style.setProperty("--lg-lens", `url(#${f.id})`);
    };

    const flush = () => { timer = 0; pending.forEach(update); pending.clear(); };
    const schedule = (el) => { pending.add(el); if (!timer) timer = setTimeout(flush, 60); };
    const resize = new ResizeObserver((entries) => entries.forEach((en) => schedule(en.target)));
    const scan = () => {
      queued = false;
      document.querySelectorAll(".glass").forEach((el) => {
        if (!tracked.has(el)) { tracked.add(el); resize.observe(el); }
        schedule(el);
      });
      tracked.forEach((el) => {
        if (el.isConnected && el.classList.contains("glass")) return;
        tracked.delete(el); resize.unobserve(el); drop(el);
      });
    };
    const queueScan = () => { if (!queued) { queued = true; requestAnimationFrame(scan); } };
    new MutationObserver(queueScan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    blocked.addEventListener("change", queueScan);
    scan();
  }

  /* ── Controls ────────────────────────────────────────────────────────── */

  // Segmented: <div class="lg-segmented" data-lg="segmented" role="radiogroup">
  //   <span class="lg-segmented-platter"></span><button role="radio" aria-checked="true">Month</button>…
  function segmented(root) {
    const platter = root.querySelector(".lg-segmented-platter");
    const items = [...root.querySelectorAll("button")];
    const place = () => {
      const on = items.find((b) => b.getAttribute("aria-checked") === "true") || items[0];
      if (!on || !platter) return;
      root.style.setProperty("--seg-x", `${on.offsetLeft}px`);
      root.style.setProperty("--seg-w", `${on.offsetWidth}px`);
    };
    items.forEach((b, i) => {
      b.addEventListener("click", () => {
        items.forEach((x) => { x.setAttribute("aria-checked", String(x === b)); x.tabIndex = x === b ? 0 : -1; });
        root.setAttribute("data-moving", "");
        setTimeout(() => root.removeAttribute("data-moving"), 260);
        place();
        root.dispatchEvent(new CustomEvent("change", { detail: { value: b.value || b.textContent.trim(), index: i } }));
      });
      b.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const next = items[(i + d + items.length) % items.length];
        next.focus(); next.click();
      });
    });
    place();
    new ResizeObserver(place).observe(root);
    requestAnimationFrame(() => root.setAttribute("data-ready", ""));
  }

  // Slider: <div class="lg-slider" data-lg="slider"><div class="lg-slider-track"><div class="lg-slider-fill"></div></div>
  //   <div class="lg-slider-thumb"></div><input type="range" min="0" max="100" value="50" aria-label="…"></div>
  // Dragging past either end stretches the track like gel, then it springs back.
  function slider(root) {
    const input = root.querySelector("input[type=range]");
    if (!input) return;
    const sync = () => {
      const min = +input.min || 0, max = +input.max || 100;
      root.style.setProperty("--pct", String((+input.value - min) / (max - min || 1)));
    };
    let dragging = false;
    root.addEventListener("pointerdown", () => { dragging = true; root.setAttribute("data-active", ""); });
    root.addEventListener("pointermove", (e) => {
      if (!dragging || reducedMotion.matches) return;
      const b = root.getBoundingClientRect();
      const over = e.clientX < b.left ? e.clientX - b.left : e.clientX > b.right ? e.clientX - b.right : 0;
      const pull = Math.sign(over) * 14 * (1 - Math.exp(-Math.abs(over) / 60));
      root.style.setProperty("--stretch", `${pull.toFixed(1)}px`);
      root.style.setProperty("--stretch-origin", over < 0 ? "right" : "left");
      root.style.setProperty("--stretch-scale", String(1 + Math.abs(pull) / b.width));
    });
    const end = () => {
      dragging = false;
      root.removeAttribute("data-active");
      ["--stretch", "--stretch-scale"].forEach((p) => root.style.removeProperty(p));
    };
    addEventListener("pointerup", end);
    addEventListener("pointercancel", end);
    input.addEventListener("input", sync);
    sync();
  }

  // Switch: <button class="lg-switch" data-lg="switch" role="switch" aria-checked="false" aria-label="…"></button>
  function toggle(el) {
    el.addEventListener("click", () => {
      const on = el.getAttribute("aria-checked") !== "true";
      el.setAttribute("aria-checked", String(on));
      el.dispatchEvent(new CustomEvent("change", { detail: { checked: on } }));
    });
  }

  // Theme switch: <button class="theme-switch" data-lg="theme" role="switch" aria-label="Dark appearance">
  //   <i></i><i></i><i></i><span><svg>sun</svg></span></button>
  // Follows the system until clicked; the choice is remembered.
  function themeSwitch(el) {
    const root = document.documentElement;
    const sys = mq("(prefers-color-scheme: dark)");
    const current = () => (root.classList.contains("dark") ? true : root.classList.contains("light") ? false : sys.matches);
    const paint = () => el.setAttribute("aria-checked", String(current()));
    const saved = localStorage.getItem("lg-theme");
    if (saved) root.classList.add(saved);
    paint();
    sys.addEventListener("change", paint);
    el.addEventListener("click", () => {
      const dark = !current();
      root.classList.remove("dark", "light");
      root.classList.add(dark ? "dark" : "light");
      localStorage.setItem("lg-theme", dark ? "dark" : "light");
      paint();
    });
  }

  // Tabs: <nav class="tab-bar glass" data-lg="tabs" style="--n:4"><span class="tab-platter"></span><a aria-current="page">…
  function tabs(bar) {
    const items = [...bar.querySelectorAll(":scope > a, :scope > button")];
    bar.style.setProperty("--n", String(items.length));
    const place = () => {
      const i = Math.max(0, items.findIndex((x) => x.getAttribute("aria-current") === "page" || x.getAttribute("aria-selected") === "true"));
      bar.style.setProperty("--i", String(i));
    };
    items.forEach((it) => it.addEventListener("click", () => {
      items.forEach((x) => x.removeAttribute("aria-current"));
      it.setAttribute("aria-current", "page");
      place();
    }));
    place();
    requestAnimationFrame(() => bar.setAttribute("data-ready", ""));
  }

  // Stepper: <div class="lg-stepper glass glass-control" data-lg="stepper"><button aria-label="Previous">‹</button>
  //   <output>December 2026</output><button aria-label="Next">›</button></div>
  // Emits "step" with detail {dir: -1|1}; set the new text with LiquidGlass.stepTo(el, text, dir).
  function stepper(root) {
    const [prev, next] = root.querySelectorAll("button");
    prev && prev.addEventListener("click", () => root.dispatchEvent(new CustomEvent("step", { detail: { dir: -1 } })));
    next && next.addEventListener("click", () => root.dispatchEvent(new CustomEvent("step", { detail: { dir: 1 } })));
  }
  function stepTo(root, text, dir) {
    const out = root.querySelector("output");
    if (!out) return;
    out.innerHTML = "";
    const span = document.createElement("span");
    span.textContent = text;
    span.style.display = "inline-block";
    span.className = dir > 0 ? "value-next" : "value-prev";
    out.append(span);
    if (!reducedMotion.matches) root.animate([{ translate: "0 0" }, { translate: `${dir * 3}px 0` }, { translate: "0 0" }], { duration: 320, easing: "cubic-bezier(0.32,0.72,0,1)" });
  }

  /* ── Springs for script-driven animation (WAAPI) ─────────────────────── */
  // Apple's model: duration + bounce → stiffness (2π/d)², damping 4π(1−b)/d.
  function spring(duration = 0.5, bounce = 0) {
    const k = (2 * Math.PI / duration) ** 2, c = (4 * Math.PI * (1 - bounce)) / duration;
    let x = 0, v = 0, t = 0;
    const dt = 1 / 240, pts = [[0, 0]];
    while (t < 5) {
      v += (-k * (x - 1) - c * v) * dt; x += v * dt; t += dt; pts.push([t, x]);
      if (t > 0.1 && Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.02) break;
    }
    const n = 36, out = [];
    for (let i = 0; i <= n; i++) {
      const p = pts[Math.round((i / n) * (pts.length - 1))];
      out.push(`${+p[1].toFixed(3)} ${+((p[0] / t) * 100).toFixed(1)}%`);
    }
    return { easing: `linear(${out.join(", ")})`, duration: Math.round(t * 1000) };
  }

  /* ── Boot ────────────────────────────────────────────────────────────── */
  const wire = { segmented, slider, switch: toggle, theme: themeSwitch, tabs, stepper };
  function wireAll(scope = document) {
    scope.querySelectorAll("[data-lg]").forEach((el) => {
      if (el.__lg) return;
      const fn = wire[el.getAttribute("data-lg")];
      if (fn) { el.__lg = true; fn(el); }
    });
  }
  function start() {
    pointerEngine();
    if (lensSupported()) lensEngine();
    wireAll();
  }

  window.LiquidGlass = { start, wireAll, spring, stepTo, lensSupported };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
