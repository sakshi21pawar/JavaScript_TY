const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section, header.hero");
const helloBtn = document.getElementById("helloBtn");
const helloText = document.getElementById("helloText");
const yearText = document.getElementById("yearText");
const revealEls = document.querySelectorAll(".reveal");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navAnchors.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");

    if (window.innerWidth <= 760 && navLinks) {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const current = entry.target.getAttribute("id");
      navAnchors.forEach((link) => {
        const href = link.getAttribute("href")?.replace("#", "");
        link.classList.toggle("active", href === current);
      });
    });
  },
  { threshold: 0.5 }
);

sections.forEach((section) => sectionObserver.observe(section));

if (helloBtn && helloText) {
  helloBtn.addEventListener("click", () => {
    helloText.textContent = "Hi, I am Aarav. Thanks for checking my portfolio.";
  });
}

if (yearText) {
  const year = new Date().getFullYear();
  yearText.textContent = `(c) ${year} Aarav Sharma. All rights reserved.`;
}

const canvas = document.getElementById("constellation");
if (canvas instanceof HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");

  if (ctx) {
    let width = 0;
    let height = 0;
    const points = [];
    const total = 64;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      points.length = 0;
      for (let i = 0; i < total; i += 1) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() * 1.8 + 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.fillStyle = "rgba(153, 236, 255, 0.85)";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < points.length; j += 1) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.45;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(98, 186, 245, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
  }
}
