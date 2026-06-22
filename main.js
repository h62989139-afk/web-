// اسلایدر اصلی
new Swiper(".mySwiper", {
  spaceBetween: 2,
  centeredSlides: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
});

// اسلایدر محصولات
new Swiper(".productSwiper", {
  slidesPerView: 5,
  spaceBetween: 12,
  pagination: { el: ".swiper-pagination", clickable: true },
  breakpoints: {
    0: { slidesPerView: 2, spaceBetween: 8 },
    576: { slidesPerView: 3, spaceBetween: 10 },
    768: { slidesPerView: 4, spaceBetween: 12 },
    1025: { slidesPerView: 5, spaceBetween: 16 },
  },
});

// منوی همبرگری
const overlay = document.getElementById('mobileMenuOverlay');
const hamburger = document.getElementById('hamburgerBtn');
const closeBtn = document.getElementById('closeMenuBtn');

function openMenu() {
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeMenu();
});

// بخش تومان
const currencyInput = document.querySelector('.currency-wrap .search-input');
if (currencyInput) {
  currencyInput.addEventListener('change', function() {
    console.log('مقدار تومان:', this.value);
  });
}