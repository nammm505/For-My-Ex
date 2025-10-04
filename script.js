let currentSlide = 0;
const slides = document.querySelector('.slides');
const dots = document.querySelectorAll('.dot');
const totalSlides = dots.length;

function updateSlidePosition() {
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

function moveToSlide(index) {
  currentSlide = index;
  updateSlidePosition();
}

// Auto slide every 4 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlidePosition();
}, 4000);

// Set initial active dot
updateSlidePosition();
