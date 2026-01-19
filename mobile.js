let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const slider = document.querySelector(".slider");

function showSlide() {
  slider.style.transform = `translateY(-${currentSlide * 100}vh)`;
}

window.addEventListener("wheel", (e) => {
  if (e.deltaY > 0 && currentSlide < slides.length - 1) {
    currentSlide++;
  } else if (e.deltaY < 0 && currentSlide > 0) {
    currentSlide--;
  }
  showSlide();
});

let startY = 0;

window.addEventListener("touchstart", e => {
  startY = e.touches[0].clientY;
});

window.addEventListener("touchend", e => {
  let endY = e.changedTouches[0].clientY;
  if (startY - endY > 50 && currentSlide < slides.length - 1) {
    currentSlide++;
  } else if (endY - startY > 50 && currentSlide > 0) {
    currentSlide--;
  }
  showSlide();
});
