document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.getElementById('site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Hero Text Slider
    const heroSlides = document.querySelectorAll('.hero-text-slider .slide');
    let currentHeroSlide = 0;

    if (heroSlides.length > 0) {
        setInterval(() => {
            heroSlides[currentHeroSlide].classList.remove('active');
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            heroSlides[currentHeroSlide].classList.add('active');
        }, 3000);
    }

    // Promotional Banner Carousel
    const promoSlides = document.querySelectorAll('.promo-slide');
    let currentPromoSlide = 0;

    if (promoSlides.length > 0) {
        setInterval(() => {
            promoSlides[currentPromoSlide].classList.remove('active');
            currentPromoSlide = (currentPromoSlide + 1) % promoSlides.length;
            promoSlides[currentPromoSlide].classList.add('active');
        }, 4000);
    }

    // Tabbed Content Functionality
    const tabButtons = document.querySelectorAll('.tab-links button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.parentElement.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button and target pane
            button.parentElement.classList.add('active');
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Mobile Menu Toggle (Basic implementation)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navList = document.querySelector('.nav-list');

    if (mobileMenuBtn && navList) {
        mobileMenuBtn.addEventListener('click', () => {
            navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
            if (navList.style.display === 'flex') {
                navList.style.flexDirection = 'column';
                navList.style.position = 'absolute';
                navList.style.top = '100%';
                navList.style.left = '0';
                navList.style.width = '100%';
                navList.style.background = 'white';
                navList.style.padding = '2rem';
                navList.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }
        });
    }
});
