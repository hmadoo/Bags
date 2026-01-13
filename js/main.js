/* Menu */

let menu = document.querySelector(".menu-icon");
let navbar = document.querySelector(".navbar");

menu.addEventListener("click", () => {
    menu.classList.toggle("move");
    navbar.classList.toggle("menu-open");
})

window.onscroll = () => {
    menu.classList.remove("move");
    navbar.classList.remove("menu-open");
}

/* Header */

let header = document.querySelector("header");

window.addEventListener("scroll", () =>{
    header.classList.toggle("shadow", window.scrollY > 0)
})



/* Testimonials slider */

var swiper = new Swiper(".testimonial-content", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 7500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        320: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 1.5,
        },
      }
      
    });


