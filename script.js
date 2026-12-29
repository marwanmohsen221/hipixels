/* =====================================================
   CONTENT — edit these arrays with your own information
   ===================================================== */

const JOURNEY = [
  {
    "year": "01",
    "title": "CRM",
    "handle": "@crm",
    "short": "Every lead, follow-up and sale in one place.",
    "full": "We build CRMs around the way your team sells: a lead inbox, a clear pipeline, scheduled follow-ups and reports that show what is moving and what needs attention."
  },
  {
    "year": "02",
    "title": "Operating Systems",
    "handle": "@systems",
    "short": "One system that runs the daily work of your business.",
    "full": "Staff, attendance, payroll, appointments, stock and accounting, connected in one system. You choose the parts you need, and each person sees only what their role allows."
  },
  {
    "year": "03",
    "title": "Websites",
    "handle": "@websites",
    "short": "Online stores and company sites that look good and sell.",
    "full": "Fast, responsive websites and online stores in Arabic and English, with clear navigation, shopping cart, order tracking and content that suits your brand."
  },
  {
    "year": "04",
    "title": "Landing Pages",
    "handle": "@landing",
    "short": "One focused page that turns visitors into customers.",
    "full": "Pages built for a single offer or campaign, with a strong message, smooth motion and a clear next step, whether that is a WhatsApp chat, a booking or an order."
  }
];

// image: put files in /images and set e.g. "images/project-1.jpg" (leave "" for a placeholder)
const PROJECTS = [
  {
    "name": "CRM Workspace",
    "tags": [
      "CRM",
      "Web app",
      "Arabic / RTL"
    ],
    "desc": "Arabic-first CRM with a lead inbox, sales pipeline, scheduled follow-ups and reporting.",
    "image": "images/crm/dashboard.webp",
    "url": "project-crm.html"
  },
  {
    "name": "HR Operating System",
    "tags": [
      "HR platform",
      "Web app",
      "Arabic / RTL"
    ],
    "desc": "WHALE OS, an Arabic-first system that connects employee files, attendance, requests and payroll, from the first check-in to the bank file.",
    "image": "images/project-8.webp",
    "url": "project-whale-os.html"
  },
  {
    "name": "Al Salon System",
    "tags": [
      "Desktop app",
      "Arabic/English",
      "Dashboard"
    ],
    "desc": "Desktop system for running a barbershop: appointments, waiting queue, checkout, stock, staff attendance and financial reports.",
    "image": "images/project-5.webp",
    "url": "project-alsalon.html"
  },
  {
    "name": "WHALE Career Page",
    "tags": [
      "Landing page",
      "Motion",
      "Arabic / RTL"
    ],
    "desc": "Personalised landing page for an HR diploma that greets each prospect by name and builds the course story around their background and career goal.",
    "image": "images/project-14.webp",
    "url": "project-whale-career.html"
  },
  {
    "name": "Shadwo",
    "tags": [
      "E-commerce",
      "Dark UI",
      "Bilingual"
    ],
    "desc": "Dark, moody storefront for luxury lighters with a hero slider, category shortcuts, product search, best-deals section and delivery across Egypt.",
    "image": "images/project-2.webp",
    "url": "project-shadwo.html"
  },
  {
    "name": "Silvéra",
    "tags": [
      "E-commerce",
      "Bilingual",
      "Jewelry"
    ],
    "desc": "Online store for a sterling silver jewelry brand: an elegant editorial design, shopping by category, cart and wishlist, order tracking and Arabic/English support.",
    "image": "images/project-1.webp",
    "url": "project-silvera.html"
  },
  {
    "name": "Mimikok",
    "tags": [
      "E-commerce",
      "Kids",
      "Bilingual"
    ],
    "desc": "Bright, playful toy shop for kids and families: family games, toys and daily essentials, with promo codes, search, wishlist and order tracking.",
    "image": "images/project-3.webp",
    "url": "project-mimikok.html"
  },
  {
    "name": "Al Salon Barber Shop",
    "tags": [
      "Landing page",
      "Motion",
      "Branding"
    ],
    "desc": "Cinematic website for a premium barbershop: bold typography, scroll-driven storytelling, an animated marquee and an Arabic/English switch.",
    "image": "images/project-4.webp",
    "url": "project-alsalon-site.html"
  },
  {
    "name": "GAMRA",
    "tags": [
      "E-commerce",
      "Handmade",
      "Bilingual"
    ],
    "desc": "Boutique online store for an Egyptian brand of handmade women’s accessories, with a campaign hero slider, offers, wishlist and order tracking.",
    "image": "images/project-6.webp",
    "url": "project-gamra.html"
  },
  {
    "name": "Mesaharaty",
    "tags": [
      "E-commerce",
      "Ramadan",
      "Bilingual"
    ],
    "desc": "Warm seasonal store for Ramadan lanterns, home decorations, tableware and children’s toys, with colour and size options and delivery across Egypt.",
    "image": "images/project-9.webp",
    "url": "project-mesaharaty.html"
  },
  {
    "name": "Cazo",
    "tags": [
      "E-commerce",
      "Leather",
      "Bilingual"
    ],
    "desc": "Dark, refined storefront for handmade leather wallets, with a cinematic product hero, featured products, offers, wishlist and order tracking.",
    "image": "images/project-10.webp",
    "url": "project-cazo.html"
  },
  {
    "name": "WHALE Academy",
    "tags": [
      "LMS",
      "Web app",
      "Arabic / RTL"
    ],
    "desc": "Learning platform for an HR training academy, with separate portals for students, instructors and administrators behind an interactive landing page.",
    "image": "images/project-11.webp",
    "url": "project-whale-academy.html"
  },
  {
    "name": "Balmas",
    "tags": [
      "E-commerce",
      "Fashion",
      "Bilingual"
    ],
    "desc": "Editorial fashion store with a full-screen campaign hero, brand strip, best deals, promo codes, wishlist and order tracking.",
    "image": "images/project-12.webp",
    "url": "project-balmas.html"
  },
  {
    "name": "DEVA4",
    "tags": [
      "E-commerce",
      "Footwear",
      "Bilingual"
    ],
    "desc": "Bold sneaker and footwear store with campaign banners, men’s and women’s edits, shopping by brand and category, and order tracking.",
    "image": "images/project-13.webp",
    "url": "project-deva4.html"
  }
];

const TESTIMONIALS = [
  {
    "title": "A clear starting point.",
    "text": "We define the project goals, main features and delivery expectations together.",
    "name": "Discovery",
    "role": "01 / Project brief",
    "photo": "images/process-1.svg"
  },
  {
    "title": "Thoughtful implementation.",
    "text": "Responsive layouts and useful interactions turn the agreed idea into a working experience.",
    "name": "Development",
    "role": "02 / Build and review",
    "photo": "images/process-2.svg"
  },
  {
    "title": "Feedback along the way.",
    "text": "Review the progress and refine the details before the final handover.",
    "name": "Collaboration",
    "role": "03 / Refine together",
    "photo": "images/process-3.svg"
  },
  {
    "title": "Ready for the next step.",
    "text": "Deployment and handover are planned around your project, with support discussed upfront.",
    "name": "Delivery",
    "role": "04 / Launch and support",
    "photo": "images/process-4.svg"
  }
];

const FAQ = [
  { q: "How long does a typical project take?", a: "The timeline depends on the scope, content and integrations. We agree on milestones before development starts." },
  { q: "Can you build applications as well as websites?", a: "Yes. We develop web and app experiences, including dashboards, interactive interfaces and API-connected features. We agree on the platforms and integrations your project needs." },
  { q: "Do you work with designers and agencies?", a: "Yes. We can work with your designer or agency to turn an agreed design into a responsive website or application." },
  { q: "Will I be able to edit the site myself?", a: "If you need editable content, we can include a CMS and a handover walkthrough in your project scope." },
  { q: "What do you need from me to get started?", a: "A short brief, your designs (or references), and access to any existing accounts. We'll handle the rest together on a kickoff call." },
];

/* =====================================================
   RENDERING
   ===================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const yearsAgo = (y) => {
  const n = new Date().getFullYear() - Number(y);
  return n <= 0 ? "now" : `${n} year${n > 1 ? "s" : ""} ago`;
};

$("#journey").innerHTML = JOURNEY.map((j, i) => `
  <article class="j-card reveal">
    <div class="j-year">${esc(j.year)}</div>
    <h3>${esc(j.title)}</h3>
    <p>${esc(j.short)}</p>
    <div class="j-meta">
      <span><span class="handle">${esc(j.handle)}</span> · What we build</span>
      <button class="j-more" data-i="${i}">Read more</button>
    </div>
  </article>`).join("");

$("#workGrid").innerHTML = PROJECTS.map((p, i) => `
  <a class="project reveal" href="${esc(p.url)}"${/^https?:/.test(p.url) ? ` target="_blank" rel="noopener"` : ""}>
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />` : `<div class="p-ph"></div>`}
    <div class="p-top">
      <span class="p-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="p-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
    <div class="p-bottom">
      <div><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></div>
      <span class="p-arrow">↗</span>
    </div>
  </a>`).join("");

$("#testimonials").innerHTML = TESTIMONIALS.map((t) => `
  <article class="t-card">
    <h3>${esc(t.title)}</h3>
    <p>${esc(t.text)}</p>
    <div class="t-person">
      ${t.photo ? `<img src="${esc(t.photo)}" alt="${esc(t.name)}" />` : `<div class="av">${esc(t.name[0])}</div>`}
      <div><b>${esc(t.name)}</b><span>${esc(t.role)}</span></div>
    </div>
  </article>`).join("");

$("#faqList").innerHTML = FAQ.map((f) => `
  <div class="faq-item">
    <button class="faq-q" aria-expanded="false">${esc(f.q)}<span>+</span></button>
    <div class="faq-a"><p>${esc(f.a)}</p></div>
  </div>`).join("");

$("#year").textContent = new Date().getFullYear();

/* =====================================================
   INTERACTIONS
   ===================================================== */

// Sidebar: show after hero, highlight current section, dark mode over dark sections
const sidebar = $("#sidebar");
const sections = $$("main section[id]");
const navLinks = $$(".side-nav a");
function onScroll() {
  const y = window.scrollY;
  sidebar.classList.toggle("show", y > window.innerHeight * 0.7);
  const mid = y + window.innerHeight * 0.4;
  let current = sections[0];
  for (const s of sections) if (s.offsetTop <= mid) current = s;
  navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === current.id));
  document.body.classList.toggle("on-dark", current.classList.contains("dark"));
  litStatement();
  updateTimeline();
}
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
$$(".reveal, .h-section, .cap, .price-card").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

// "What you get" statement: words light up as you scroll
const statement = $(".statement");
statement.innerHTML = statement.innerHTML.replace(/(<span class="pill-ico">.*?<\/span>)|([^\s<]+)/g,
  (m, pill, word) => pill || `<span class="word">${word}</span>`);
const words = $$(".statement .word");
function litStatement() {
  const r = statement.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.4)));
  const n = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("lit", i < n));
}

// Journey modal
const modal = $("#modal");
let modalTrigger;
$("#journey").addEventListener("click", (e) => {
  const btn = e.target.closest(".j-more");
  if (!btn) return;
  modalTrigger = btn;
  const j = JOURNEY[btn.dataset.i];
  $(".modal-year", modal).textContent = j.year;
  $(".modal-title", modal).textContent = j.title;
  $(".modal-body", modal).textContent = j.full;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".modal-close", modal).focus();
});
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; modalTrigger?.focus(); };
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
document.addEventListener("keydown", (e) => { if (!modal.classList.contains("open")) return; if (e.key === "Escape") closeModal(); if (e.key === "Tab") { e.preventDefault(); $(".modal-close", modal).focus(); } });

// FAQ accordion
$("#faqList").addEventListener("click", (e) => {
  const q = e.target.closest(".faq-q");
  if (!q) return;
  const item = q.parentElement;
  const open = !item.classList.contains("open");
  $$(".faq-item").forEach((i) => { i.classList.remove("open"); $(".faq-a", i).style.maxHeight = null; $(".faq-q", i).setAttribute("aria-expanded", "false"); });
  if (open) { q.setAttribute("aria-expanded", "true"); item.classList.add("open"); const a = $(".faq-a", item); a.style.maxHeight = a.scrollHeight + "px"; }
});

// Testimonials slider: arrows + drag
const track = $("#testimonials");
const step = () => (track.firstElementChild?.offsetWidth || 400) + 16;
$("#nextT").onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
$("#prevT").onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
let drag = null;
track.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, s: track.scrollLeft }; track.style.scrollSnapType = "none"; });
window.addEventListener("pointermove", (e) => { if (drag) track.scrollLeft = drag.s - (e.clientX - drag.x); });
window.addEventListener("pointerup", () => { if (drag) { drag = null; track.style.scrollSnapType = ""; } });

// Copy email
$(".side-email").addEventListener("click", async (e) => {
  let copied = false;
  try { await navigator.clipboard.writeText(e.currentTarget.dataset.copy); copied = true; } catch {
    const input = document.createElement('textarea'); input.value = e.currentTarget.dataset.copy; document.body.appendChild(input); input.select(); try { copied = document.execCommand('copy'); } catch {} input.remove();
  }
  const t = $("#toast");
  t.textContent = copied ? "Email copied" : "Copy email: amr.mohamed.ayman@gmail.com";
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1600);
});

// Rolling digits on journey years (start at 0000, roll to the real year when revealed)
$$(".j-year").forEach((el) => {
  const digits = el.textContent.trim().split("");
  el.innerHTML = `<span class="roll">${digits.map((d) =>
    /\d/.test(d) ? `<span class="col" data-d="${d}">${"0123456789".split("").map((n) => `<span>${n}</span>`).join("")}</span>` : `<span>${d}</span>`
  ).join("")}</span>`;
});
const rollIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    $$(".col", e.target).forEach((c, i) => {
      c.style.transitionDelay = `${i * 0.08}s`;
      c.style.transform = `translateY(-${c.dataset.d * 1.15}em)`;
    });
    rollIO.unobserve(e.target);
  });
}, { threshold: 0.6 });
$$(".j-year").forEach((el) => rollIO.observe(el));

// "DRAG" cursor over testimonials
const cursor = document.createElement("div");
cursor.className = "drag-cursor";
cursor.textContent = "DRAG";
document.body.appendChild(cursor);
track.addEventListener("pointerenter", () => cursor.classList.add("on"));
track.addEventListener("pointerleave", () => cursor.classList.remove("on"));
window.addEventListener("pointermove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Journey timeline: a curved line through the edge dot of every card,
// with a glowing dot that travels along it as you scroll up or down.
const tl = { svg: $(".timeline-line"), base: $(".tl-base"), prog: $(".tl-progress"), dot: $(".tl-dot"), len: 0, anchors: [] };
function buildTimeline() {
  const box = $(".timeline").getBoundingClientRect();
  // offset* values ignore the reveal animation's transform, so anchors stay exact mid-animation
  tl.anchors = $$(".j-card").map((card, i) => ({
    card,
    x: card.offsetLeft + (i % 2 === 0 ? card.offsetWidth : 0),
    y: card.offsetTop + card.offsetHeight / 2,
  }));
  const a = tl.anchors;
  if (a.length < 2) return;
  let d = `M ${a[0].x} ${a[0].y}`;
  for (let i = 1; i < a.length; i++) {
    const p = a[i - 1], q = a[i], dy = q.y - p.y;
    d += ` C ${p.x} ${p.y + dy * 0.55}, ${q.x} ${q.y - dy * 0.55}, ${q.x} ${q.y}`;
  }
  tl.svg.setAttribute("width", box.width);
  tl.svg.setAttribute("height", box.height);
  tl.base.setAttribute("d", d);
  tl.prog.setAttribute("d", d);
  tl.len = tl.prog.getTotalLength();
  tl.prog.style.strokeDasharray = tl.len;
  updateTimeline();
}
function updateTimeline() {
  if (!tl.len) return;
  const box = $(".timeline").getBoundingClientRect();
  const target = window.innerHeight * 0.55 - box.top; // where the dot should sit, in timeline space
  // The path only ever moves downward, so binary-search the length whose y matches the target.
  let lo = 0, hi = tl.len;
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (tl.prog.getPointAtLength(mid).y < target) lo = mid; else hi = mid;
  }
  const pt = tl.prog.getPointAtLength(lo);
  tl.dot.setAttribute("cx", pt.x);
  tl.dot.setAttribute("cy", pt.y);
  tl.prog.style.strokeDashoffset = tl.len - lo;
  for (const an of tl.anchors) an.card.classList.toggle("passed", pt.y >= an.y - 1);
}
window.addEventListener("resize", buildTimeline);
window.addEventListener("load", buildTimeline);
document.fonts?.ready.then(buildTimeline);
buildTimeline();

onScroll();

window.addEventListener("load", () => requestAnimationFrame(() => {
  document.body.classList.add("loaded");
}));
