/* ====================================================
   PAWAN MEHANDI ARTIST — Main JS
   Edit phone / whatsapp / business in SITE object
==================================================== */
const SITE = {
  name: "Pawan Mehandi Artist",
  owner: "Pawan Naik",
  phone: "08652795691",
  whatsapp: "918652795691", // country code prefix for wa.me
  whatsappMsg: "Hello Pawan Mehandi Artist, I want to book mehndi services.",
  address: "Dadar West, Dadar, Mumbai, Maharashtra 400028",
  since: 1996,
  email: "info@pawanmehandiartist.com"
};

const waLink = () =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMsg)}`;

/* ----- NAV BUILDER ----- */
function buildNav(active = "") {
  const links = [
    ["Home","index.html"],["About","about.html"],["Services","services.html"],
    ["Bridal","bridal.html"],["Arabic","arabic.html"],["Festival","festival.html"],
    ["Gallery","gallery.html"],["Portfolio","portfolio.html"],
    ["Pricing","pricing.html"],["Reviews","testimonials.html"],
    ["FAQs","faqs.html"],["Contact","contact.html"]
  ];
  return `
  <nav class="nav" id="nav">
    <div class="nav-inner">
      <a href="index.html" class="logo">
        <span class="logo-mark">P</span>
        <span>Pawan Mehandi <small>Artist • Since 1996</small></span>
      </a>
      <button class="menu-toggle" id="menuToggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">
        ${links.map(([t,h])=>`<li><a href="${h}" class="${active===h?'active':''}">${t}</a></li>`).join("")}
        <li><a href="booking.html" class="btn btn-primary">Book Now</a></li>
      </ul>
    </div>
  </nav>`;
}

/* ----- FOOTER BUILDER ----- */
function buildFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="logo">
            <span class="logo-mark">P</span>
            <span style="color:var(--cream)">Pawan Mehandi <small>Artist • Since 1996</small></span>
          </div>
          <p>Premium bridal & traditional mehndi artistry crafted in the heart of Mumbai. Three decades of intricate henna design, made for the most important days of your life.</p>
          <div class="socials">
            <a href="${waLink()}" target="_blank" aria-label="WhatsApp">✆</a>
            <a href="https://instagram.com" target="_blank" aria-label="Instagram">◎</a>
            <a href="https://facebook.com" target="_blank" aria-label="Facebook">f</a>
            <a href="mailto:${SITE.email}" aria-label="Email">@</a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="gallery.html">Gallery</a></li>
            <li><a href="portfolio.html">Portfolio</a></li>
            <li><a href="pricing.html">Pricing</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="bridal.html">Bridal Mehndi</a></li>
            <li><a href="arabic.html">Arabic Mehndi</a></li>
            <li><a href="festival.html">Festival Mehndi</a></li>
            <li><a href="services.html">Engagement Mehndi</a></li>
            <li><a href="booking.html">Book Appointment</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>📞 <a href="tel:${SITE.phone}">${SITE.phone}</a></li>
            <li>💬 <a href="${waLink()}" target="_blank">WhatsApp Chat</a></li>
            <li>📍 ${SITE.address}</li>
            <li>✉ <a href="mailto:${SITE.email}">${SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        © ${new Date().getFullYear()} Pawan Mehandi Artist • Crafted with love in Mumbai •
        <a href="privacy.html">Privacy</a> • <a href="terms.html">Terms</a>
      </div>
    </div>
  </footer>
  <a href="${waLink()}" target="_blank" class="wa-float" aria-label="Chat on WhatsApp">✆</a>
  <div class="lightbox" id="lightbox"><button class="close" id="lbClose">×</button><img id="lbImg" alt=""></div>`;
}

/* ----- INJECT ON LOAD ----- */
function injectChrome() {
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const navHost = document.getElementById("site-nav");
  const footHost = document.getElementById("site-footer");
  if (navHost) navHost.innerHTML = buildNav(page);
  if (footHost) footHost.innerHTML = buildFooter();
  bindMenu();
  bindScroll();
  bindReveal();
  bindCounters();
  bindFAQ();
  bindLightbox();
  bindForms();
  bindRightClick();
}

function bindMenu() {
  const t = document.getElementById("menuToggle");
  const l = document.getElementById("navLinks");
  if (!t) return;
  t.addEventListener("click", () => { t.classList.toggle("open"); l.classList.toggle("open"); });
  document.querySelectorAll("#navLinks a").forEach(a =>
    a.addEventListener("click", () => { t.classList.remove("open"); l.classList.remove("open"); })
  );
}

function bindScroll() {
  const n = document.getElementById("nav");
  if (!n) return;
  const f = () => n.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", f); f();
}

function bindReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

function bindCounters() {
  const els = document.querySelectorAll(".counter .num[data-to]");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const to = +el.dataset.to;
      const suf = el.dataset.suf || "";
      const dur = 1800; const start = performance.now();
      const step = t => {
        const p = Math.min(1, (t - start) / dur);
        el.textContent = Math.floor(p * to).toLocaleString() + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

function bindFAQ() {
  document.querySelectorAll(".faq-item").forEach(item => {
    item.querySelector(".faq-q").addEventListener("click", () => item.classList.toggle("open"));
  });
}

function bindLightbox() {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const close = document.getElementById("lbClose");
  if (!lb) return;
  document.querySelectorAll("[data-lightbox]").forEach(el => {
    el.addEventListener("click", () => {
      const im = el.querySelector("img");
      img.src = im.src; lb.classList.add("show");
    });
  });
  close.addEventListener("click", () => lb.classList.remove("show"));
  lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("show"); });
}

function bindForms() {
  document.querySelectorAll("form[data-form]").forEach(f => {
    f.addEventListener("submit", e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(f));
      const msg = `Hello Pawan Mehandi Artist!%0A%0A` +
        Object.entries(data).map(([k,v]) => `*${k}:* ${v}`).join("%0A");
      window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
      f.reset();
      const ok = f.querySelector(".form-ok");
      if (ok) { ok.style.display = "block"; setTimeout(()=> ok.style.display="none", 6000); }
    });
  });
}

function bindRightClick() {
  document.addEventListener("contextmenu", e => e.preventDefault());
  document.addEventListener("keydown", e => {
    if (e.key === "F12") e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && ["I","J","C"].includes(e.key.toUpperCase())) e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === "U") e.preventDefault();
  });
}

document.addEventListener("DOMContentLoaded", injectChrome);
