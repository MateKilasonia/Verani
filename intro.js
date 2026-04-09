document.addEventListener("DOMContentLoaded", function () {
  (function() {
    if (sessionStorage.getItem("verani_intro_seen")) return;

    // ALL YOUR CODE HERE

  })();
});


  const slides = [
    {
      label: "Track",
      heading: "ყველა ფილმი,<br>რომელიც <em>ნახე.</em>",
      desc: "Build your personal film diary. Every film you've ever watched, rated, and remembered — in one place.",
      geo: "კინო დღიური"
    },
    {
      label: "Review",
      heading: "შენი აზრი,<br><em>ქართულად.</em>",
      desc: "Write reviews in Georgian. Rate with nuance. Share takes that Letterboxd will never understand.",
      geo: "ქართული რეცენზია"
    },
    {
      label: "Discover",
      heading: "ქართული კინო,<br><em>ახლიდან.</em>",
      desc: "From Abuladze to today's independents. The world's oldest wine country has stories worth watching.",
      geo: "ქართული სინემა"
    }
  ];

  let currentSlide = -1;
  let autoTimer = null;

  const intro = document.createElement("div");
  intro.id = "verani-intro";
  intro.innerHTML = `
    <button class="intro-skip">გამოტოვება</button>

    <div class="intro-logo-wrap">
      <div class="intro-logo">
        <span class="letter">V</span><span class="letter">E</span><span class="letter">R</span><span class="letter gold">A</span><span class="letter">N</span><span class="letter">I</span>
      </div>
      <div class="intro-line"></div>
      <div class="intro-tagline">Georgian Cinema Community</div>
    </div>

    ${slides.map((s, i) => `
      <div class="intro-slide" data-slide="${i}">
        <div class="slide-bg-number">${i + 1}</div>
        <div class="slide-content">
          <div class="slide-bar"></div>
          <div class="slide-label">${s.label}</div>
          <div class="slide-heading">${s.heading}</div>
          <div class="slide-desc">${s.desc}</div>
          <div class="slide-geo">${s.geo}</div>
        </div>
      </div>
    `).join("")}

    <div class="intro-progress" style="display:none;">
      ${slides.map((_, i) => `<div class="progress-dot" data-i="${i}"></div>`).join("")}
    </div>

    <button class="intro-enter">Verani-ში შესვლა</button>
    <div class="intro-curtain"></div>
  `;

  document.body.prepend(intro);
  document.body.style.overflow = "hidden";

  const logoLetters = intro.querySelectorAll(".intro-logo .letter");
  const tagline = intro.querySelector(".intro-tagline");
  const line = intro.querySelector(".intro-line");
  const logoWrap = intro.querySelector(".intro-logo-wrap");
  const slideEls = intro.querySelectorAll(".intro-slide");
  const progressWrap = intro.querySelector(".intro-progress");
  const dots = intro.querySelectorAll(".progress-dot");
  const enterBtn = intro.querySelector(".intro-enter");
  const curtain = intro.querySelector(".intro-curtain");
  const skipBtn = intro.querySelector(".intro-skip");

  // ── PHASE 1: build logo ──
  function phase1() {
    logoLetters.forEach((l, i) => {
      setTimeout(() => l.classList.add("in"), 200 + i * 100);
    });
    setTimeout(() => line.classList.add("in"), 900);
    setTimeout(() => tagline.classList.add("in"), 1100);
    setTimeout(() => phase2(), 2200);
  }

  // ── PHASE 2: slides ──
  function phase2() {
    // fade out logo
    logoWrap.style.transition = "opacity 0.5s";
    logoWrap.style.opacity = "0";
    setTimeout(() => { logoWrap.style.display = "none"; }, 500);

    progressWrap.style.display = "flex";
    setTimeout(() => { progressWrap.style.opacity = "1"; }, 50);

    setTimeout(() => showSlide(0), 400);
  }

  function showSlide(index) {
    if (index >= slides.length) { phase3(); return; }

    // hide previous
    slideEls.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    currentSlide = index;
    slideEls[index].classList.add("active");
    dots[index].classList.add("active");`````

    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => showSlide(index + 1), 3000);

    // show enter on last slide
    if (index === slides.length - 1) {
      setTimeout(() => enterBtn.classList.add("visible"), 900);
      progressWrap.style.display = "none";
    }
  }

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      clearTimeout(autoTimer);
      showSlide(+dot.dataset.i);
    });
  });

  // ── PHASE 3: curtain lift ──
  function phase3() {
    intro.classList.add("exiting");
    sessionStorage.setItem("verani_intro_seen", "1");
    document.body.style.overflow = "";

    // fade out all content first
    slideEls.forEach(s => { s.style.transition = "opacity 0.4s"; s.style.opacity = "0"; });
    enterBtn.style.transition = "opacity 0.4s";
    enterBtn.style.opacity = "0";
    progressWrap.style.transition = "opacity 0.4s";
    progressWrap.style.opacity = "0";

    setTimeout(() => {
      curtain.classList.add("lifting");
      setTimeout(() => {
        intro.style.transition = "opacity 0.3s";
        intro.style.opacity = "0";
        setTimeout(() => intro.remove(), 300);
      }, 950);
    }, 350);
  }

  enterBtn.addEventListener("click", () => {
    clearTimeout(autoTimer);
    phase3();
  });

  skipBtn.addEventListener("click", () => {
    clearTimeout(autoTimer);
    phase3();
  });

  // keyboard: space/arrow to advance, esc to skip
  document.addEventListener("keydown", function handler(e) {
    if (e.key === "Escape") { clearTimeout(autoTimer); phase3(); document.removeEventListener("keydown", handler); }
    if (e.key === " " || e.key === "ArrowRight") { clearTimeout(autoTimer); showSlide(currentSlide + 1); }
    if (e.key === "ArrowLeft" && currentSlide > 0) { clearTimeout(autoTimer); showSlide(currentSlide - 1); }
  });

  // start
  setTimeout(phase1, 100);
})();
