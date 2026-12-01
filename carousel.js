let current = 0;
const slides = document.querySelectorAll('.carousel-slide');
const track = document.querySelector('.carousel-track');

setInterval(() => {
  current = (current + 1) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
}, 5000);
