AOS.init({
    duration: 800,
    once: false,
    offset: 100
});


const slides = document.querySelector(".realizations-images");
const images = document.querySelectorAll(".realizations-images img");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let index = 0;

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

next.addEventListener("click", () => {
  index = (index + 1) % images.length;
  updateSlide();
});

prev.addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  updateSlide();
});

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinksSmall = document.querySelector('.nav-links-small');
    const mobileLinks = document.querySelectorAll('.nav-links-small a');

    if (menuToggle && navLinksSmall) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinksSmall.classList.toggle('active');
            menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
        });


        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksSmall.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navLinksSmall.classList.contains('active')) {
                navLinksSmall.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.closest('.faq-item');
        const isOpen = faqItem.classList.toggle('active');

        question.setAttribute('aria-expanded', isOpen);
    });
});

