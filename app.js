const $ = (s) => document.querySelector(s);
const menu = $(".menu");
menu.onclick = () => menu.setAttribute("aria-expanded", $("nav").classList.toggle("abierto"));

const iconos = [
  "M3 4h18v6H3zM3 14h18v6H3zM7 7h1M7 17h1",
  "M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4",
  "M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z",
  "M13 2L4 14h7l-1 8 10-13h-7z",
  "M3 4h18v12H3zM8 21h8M12 16v5",
  "M8 6l-6 6 6 6M16 6l6 6-6 6",
  "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  "M21 12a8 8 0 01-11.6 7.1L4 20l1-5A8 8 0 1121 12z",
  "M3 5h18v14H3zM3 6l9 7 9-7",
  "M4 9h4v11H4zM6 4v1M10 9h4v2c1-2 6-3 6 2v7h-4v-6c0-2-2-2-2 0v6h-4z",
  "M6 9h12a4 4 0 010 8H6a4 4 0 010-8zM7 13h.01M12 13h.01M17 13h.01",
  "M3 20h18M4 20l2-8 2 8M10 20l2-12 2 12M16 20l2-8 2 8",
  "M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",
  "M3 20h14v-4H3zM5 16v-6h6l2 6M12 11l6-6 3 3-5 6",
  "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8a4 4 0 100 8 4 4 0 000-8zM17.5 6.5h.01",
  "M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z",
];
document
  .querySelectorAll("[data-i]")
  .forEach(
    (e) =>
      (e.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${iconos[e.dataset.i]}"/></svg>`),
  );

const empresas = document.querySelectorAll("[data-empresa]");
const paneles = document.querySelectorAll(".panel");
empresas.forEach(
  (b) =>
    (b.onclick = () => {
      empresas.forEach((x, i) => {
        x.setAttribute("aria-pressed", x === b);
        paneles[i].hidden = x !== b;
      });
    }),
);

document.querySelectorAll("[data-copiar]").forEach((b) => {
  const texto = b.textContent;
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copiar);
      b.textContent = "¡Copiado!";
    } catch {
      b.textContent = "No se pudo copiar";
    }
    setTimeout(() => (b.textContent = texto), 2000);
  };
});

const cab = $(".top");
const barra = document.createElement("div");
barra.className = "progreso";
document.body.prepend(barra);
function alScroll() {
  const h = document.documentElement;
  barra.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
  cab.classList.toggle("scrolled", h.scrollTop > 20);
}
addEventListener("scroll", alScroll, { passive: true });
alScroll();

if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add("ya");
        io.unobserve(t);
        setTimeout(() => {
          t.classList.remove("antes", "ya");
          t.style.transitionDelay = "";
        }, 1200);
      }),
    { threshold: 0.12 },
  );
  const objetivos = new Set(
    document.querySelectorAll(
      ".reveal, main > section:not(.hero):not(.th-hero) > h2, .cifras > div, .doble > *, .tarjetas > article, .ficha, .dos > div, .linea-t, .cargo, .cierre > *",
    ),
  );
  objetivos.forEach((e) => {
    const i = [...e.parentElement.children].indexOf(e);
    e.style.transitionDelay = `${(i % 4) * 0.1}s`;
    e.classList.add("antes");
    io.observe(e);
  });

  const contar = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      contar.unobserve(el);
      const fin = +el.dataset.fin;
      const t0 = performance.now();
      const paso = (t) => {
        const p = Math.min((t - t0) / 1400, 1);
        el.textContent = Math.round(fin * (1 - (1 - p) ** 3)) + el.dataset.suf;
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }),
  );
  document.querySelectorAll(".cifras strong").forEach((el) => {
    const m = el.textContent.match(/^(\d+)(.*)$/);
    if (!m) return;
    el.dataset.fin = m[1];
    el.dataset.suf = m[2];
    el.textContent = "0" + m[2];
    contar.observe(el);
  });
}
