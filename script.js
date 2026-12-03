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
