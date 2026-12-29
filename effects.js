/* =====================================================
   EXTRA EFFECTS — progress bar, cursor glow, magnetic
   buttons, card tilt, heading line reveal, hero parallax,
   and auto-fitting the big name to the screen width.
   ===================================================== */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  // 1) Fit big display names to the viewport width (works for any name length)
  function fitText(el, maxVw, ratio = 0.96) {
    if (!el) return;
    el.style.fontSize = maxVw + "vw";
    el.style.whiteSpace = "nowrap";
    const avail = el.parentElement.clientWidth * ratio;
    // measure the letters themselves, not the full-width box around them
    const range = document.createRange();
    range.selectNodeContents(el);
    const w = range.getBoundingClientRect().width;
    if (w > avail) el.style.fontSize = (maxVw * avail / w).toFixed(2) + "vw";
  }
  const fitAll = () => {
    const mobile = window.innerWidth <= 900;
    // on phones start large and shrink, so the name spans the screen width
    fitText(qs(".hero-name"), mobile ? 60 : 32.64); // 32.64vw = the size desktop has always had
    fitText(qs(".footer-name"), 21.12); // its size before the measuring fix
  };
  fitAll();
  document.fonts?.ready.then(fitAll);
  window.addEventListener("resize", fitAll);

  // 2) Scroll progress bar
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  const setProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", setProgress, { passive: true });
  setProgress();

  // 3) Heading line reveal: each <br>-separated line slides up from a mask
  qsa(".h-section, .cta-title").forEach((h) => {
    const lines = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = lines.map((l, i) =>
      `<span class="line-mask"><span class="line" style="transition-delay:${i * 0.09}s">${l.trim()}</span></span>`
    ).join("");
    h.classList.remove("reveal", "in");
    h.classList.add("split");
  });
  const lineIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("lines-in"); lineIO.unobserve(e.target); } });
  }, { threshold: 0.3 });
  qsa(".split").forEach((h) => lineIO.observe(h));

  if (reduce || !finePointer) return; // pointer-driven effects below are desktop-only

  // 4) Soft cursor spotlight
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  window.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add("on"); });
  document.addEventListener("pointerleave", () => glow.classList.remove("on"));
  (function loop() {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    requestAnimationFrame(loop);
  })();

  // 5) Magnetic buttons
  qsa(".btn, .round, .j-more").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      b.style.transform = `translate(${x}px, ${y}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  // 6) 3D tilt + light sheen on project & capability cards
  qsa(".project, .cap, .price-card").forEach((card) => {
    card.classList.add("tilt");
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const max = card.classList.contains("project") ? 8 : 5;
      card.style.transform = `perspective(900px) rotateY(${(px - 0.5) * max}deg) rotateX(${(0.5 - py) * max}deg) translateY(-4px)`;
      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  // 7) Hero wordmark parallax
  const hero = qs(".hero"), name = qs(".hero-name");
  hero?.addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    name.style.translate = `${x * -24}px ${y * -12}px`;
  });
  hero?.addEventListener("pointerleave", () => { name.style.translate = ""; });
})();

// Blend neighbouring views to suggest depth as the mascot turns.
(async () => {
  const gallery = document.querySelector(".hero-gallery");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!gallery || motion.matches) return;
  const front = gallery.querySelector("img");
  let frames;
  try {
    frames = await Promise.all([4, 3, 1, 2, 5].map(async (angle) => {
      if (angle === 1) return front;
      const frame = new Image(660, 990);
      frame.alt = "";
      frame.className = "mascot-angle";
      frame.style.opacity = "0";
      frame.src = `images/hero-mascot-${angle}.webp`;
      await frame.decode();
      return frame;
    }));
  } catch {
    return;
  }
  gallery.append(...frames.filter(frame => frame !== front));
  gallery.classList.add("has-rotation");

  let position = 2;
  let target = 2;
  let animation = 0;
  let drag = null;
  function render() {
    animation = 0;
    position += (target - position) * 0.16;
    if (Math.abs(target - position) < 0.005) position = target;
    const left = Math.floor(position);
    const right = Math.min(left + 1, frames.length - 1);
    frames.forEach((frame, index) => {
      frame.style.opacity = String(index === left ? 1 : index === right ? position - left : 0);
      frame.style.zIndex = index === right ? "2" : index === left ? "1" : "0";
    });
    gallery.style.setProperty("--mascot-turn", `${(position - 2) * 3}deg`);
    if (position !== target) animation = requestAnimationFrame(render);
  }
  function aim(value) {
    target = motion.matches ? 2 : Math.max(0, Math.min(4, value));
    if (!animation) animation = requestAnimationFrame(render);
  }
  const hero = gallery.closest(".hero");
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const bounds = gallery.getBoundingClientRect();
    aim((event.clientX - bounds.left) / bounds.width * 4);
  });
  hero.addEventListener("pointerleave", () => aim(2));
  gallery.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    drag = { id: event.pointerId, x: event.clientX, position };
    gallery.setPointerCapture(event.pointerId);
  });
  gallery.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    aim(drag.position + (event.clientX - drag.x) * 4 / gallery.clientWidth);
  });
  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    aim(2);
  }
  gallery.addEventListener("pointerup", endDrag);
  gallery.addEventListener("pointercancel", endDrag);
  gallery.addEventListener("lostpointercapture", endDrag);
  motion.addEventListener("change", () => aim(2));
  render();
})();
