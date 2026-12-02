(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.getElementById("year").textContent = new Date().getFullYear();

  // Hero title: blur-in word by word
  document.querySelectorAll(".reveal-word").forEach((w, i) => {
    w.style.animationDelay = `${0.15 + i * 0.08}s`;
  });

  // Mobile menu
  const burger = document.querySelector(".nav__burger");
  const menu = document.querySelector(".mobile-menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Reveal on scroll
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        revealIO.unobserve(e.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));

  // Counters
  function countUp(el) {
    const target = Number(el.dataset.count);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    const start = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // 3D tilt: writes --rx / --ry on the element; CSS decides what rotates
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const max = Number(el.dataset.tiltMax || 10);
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
        el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });

    const glow = document.querySelector(".cursor-glow");
    window.addEventListener("pointermove", (e) => {
      glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
    });
  }

  // ASCII sphere (inspired by Inti): characters on a rotating sphere, brightness by depth
  function asciiSphere(canvas, opts) {
    const ctx = canvas.getContext("2d");
    const chars = " .:-=+*#%@";
    const N = opts.points;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push([Math.cos(th) * rad, y, Math.sin(th) * rad]);
    }
    let w = 0, h = 0, dpr = 1, rotY = 0, rotX = 0.35, targetX = 0, targetY = 0, visible = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    if (finePointer) {
      window.addEventListener("pointermove", (e) => {
        targetY = (e.clientX / window.innerWidth - 0.5) * 0.8;
        targetX = (e.clientY / window.innerHeight - 0.5) * 0.5;
      });
    }

    const draw = (t) => {
      if (visible) {
        const { cx, cy, r } = opts.layout(w, h);
        ctx.clearRect(0, 0, w, h);
        ctx.font = `${opts.size}px "Geist Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        rotY += reduceMotion ? 0 : 0.0028;
        const ay = rotY + targetY, ax = rotX + targetX;
        const sy = Math.sin(ay), cyy = Math.cos(ay), sx = Math.sin(ax), cxx = Math.cos(ax);
        const pulse = 1 + Math.sin(t / 1400) * 0.015;
        for (let i = 0; i < N; i++) {
          let [x, y, z] = pts[i];
          // ripple across latitude bands
          const wave = 1 + Math.sin(y * 6 + t / 700) * 0.035;
          x *= wave; z *= wave;
          const x1 = x * cyy - z * sy;
          const z1 = x * sy + z * cyy;
          const y1 = y * cxx - z1 * sx;
          const z2 = y * sx + z1 * cxx;
          const depth = (z2 + 1) / 2; // 0 back · 1 front
          if (depth < 0.18) continue;
          const persp = 1 / (1.9 - z2 * 0.6);
          const px = cx + x1 * r * pulse * persp * 1.3;
          const py = cy + y1 * r * pulse * persp * 1.3;
          const ci = Math.min(chars.length - 1, Math.floor(depth * chars.length));
          const accent = (i % 7 === 0 && depth > 0.55);
          ctx.fillStyle = accent
            ? `rgba(116,172,223,${(0.35 + depth * 0.65).toFixed(3)})`
            : `rgba(200,212,225,${(depth * depth * 0.55).toFixed(3)})`;
          ctx.fillText(chars[ci], px, py);
        }
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }

  const heroCanvas = document.querySelector(".hero__ascii");
  if (heroCanvas) {
    asciiSphere(heroCanvas, {
      points: window.innerWidth < 700 ? 900 : 1700,
      size: window.innerWidth < 700 ? 9 : 11,
      layout: (w, h) => w < 900
        ? { cx: w * 0.5, cy: h * 0.72, r: Math.min(w, h) * 0.42 }
        : { cx: w * 0.7, cy: h * 0.52, r: Math.min(w * 0.4, h * 0.6) },
    });
  }
  const contactCanvas = document.querySelector(".contact__ascii");
  if (contactCanvas) {
    asciiSphere(contactCanvas, {
      points: 1100,
      size: 10,
      layout: (w, h) => ({ cx: w * 0.5, cy: h * 0.5, r: Math.min(w, h) * 0.55 }),
    });
  }
})();
