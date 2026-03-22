const navLinks = document.querySelectorAll('.nav-menu .nav-link'); //linked line 14
const menuOpenButton = document.querySelector('#menu-open-button'); //linked line 11
const menuCloseButton = document.querySelector('#menu-close-button'); //linked line 11 here too

menuOpenButton.addEventListener('click',() => {
    // Toggle mobile menu visibility
    document.body.classList.toggle('show-mobile-menu');
});

// close menu when the close button is clicked
menuCloseButton.addEventListener('click',() => menuOpenButton.click());

// close menu when the nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click',() => menuOpenButton.click());
})

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor: true,
  spaceBetween :25,

  
  // If we need pagination
    pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints:{
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    }
  }
});