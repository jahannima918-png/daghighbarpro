document.addEventListener("DOMContentLoaded", function () {

// اسلایدر تصاویر هدر دقیق بار
const slides = document.querySelectorAll(".db-slide");
const dotsBox = document.getElementById("dbDots");

if (slides.length > 0) {
let currentSlide = 0;
let timer;

// ساخت دکمه‌های زیر تصاویر
if (dotsBox) {
  dotsBox.innerHTML = "";

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "db-dot";
    dot.setAttribute("aria-label", "تصویر " + (index + 1));

    dot.addEventListener("click", function () {
      showSlide(index);
      startSlider();
    });

    dotsBox.appendChild(dot);
  });
}

const dots = dotsBox
  ? dotsBox.querySelectorAll("button")
  : [];

function showSlide(index) {
  currentSlide = index;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  showSlide((currentSlide + 1) % slides.length);
}

function startSlider() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 4000);
}

showSlide(0);
startSlider();

}

});
