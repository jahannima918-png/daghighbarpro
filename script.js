document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".db-slider .db-slide");
  const dotsBox = document.getElementById("dbDots");

  if (!slides.length) return;

  let current = 0;
  let timer;

  if (dotsBox) {
    dotsBox.innerHTML = "";

    slides.forEach((slide, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "db-dot";

      dot.addEventListener("click", () => {
        showSlide(i);
        startSlider();
      });

      dotsBox.appendChild(dot);
    });
  }

  const dots = dotsBox
    ? dotsBox.querySelectorAll("button")
    : [];

  function showSlide(index) {
    current = index;

    slides.forEach((slide, i) => {
      slide.classList.remove("active", "is-active");
      if (i === index) {
        slide.classList.add("is-active");
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function startSlider() {
    clearInterval(timer);
    timer = setInterval(() => {
      showSlide((current + 1) % slides.length);
    }, 4000);
  }

  showSlide(0);
  startSlider();
});
/* ===== DAGHIGH BAR PREMIUM MOTION ===== */

(function () {
  function initPremiumMotion() {

    const elements = document.querySelectorAll(
      ".db-section, .about-daghighbar, .db-service, .db-reason, .db-coop-card, .db-gallery-card, .db-van-card, .db-pack-card"
    );

    if (!elements.length) return;

    const style = document.createElement("style");

    style.textContent = `
      .db-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition:
          opacity .75s ease,
          transform .75s cubic-bezier(.2,.7,.2,1);
      }

      .db-reveal.db-visible {
        opacity: 1;
        transform: translateY(0);
      }

      @media (prefers-reduced-motion: reduce) {
        .db-reveal {
          opacity: 1;
          transform: none;
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("db-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    elements.forEach((element, index) => {
      element.classList.add("db-reveal");
      element.style.transitionDelay =
        (index % 4) * 90 + "ms";

      observer.observe(element);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initPremiumMotion
    );
  } else {
    initPremiumMotion();
  }
})();

/* ===== END PREMIUM MOTION ===== */
