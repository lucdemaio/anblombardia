// ========== SLIDESHOW LOGIC ==========
let newsLightbox = null;
let previousBodyOverflow = '';

function openLightbox(src, alt) {
    if (!src) return;

    if (!newsLightbox) {
        newsLightbox = document.createElement('div');
        newsLightbox.setAttribute('role', 'dialog');
        newsLightbox.setAttribute('aria-modal', 'true');
        newsLightbox.setAttribute('aria-label', 'Immagine ingrandita');
        newsLightbox.style.cssText = 'position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:2rem;background:rgba(0,0,0,.92);cursor:zoom-out;';

        const image = document.createElement('img');
        image.style.cssText = 'display:block;max-width:90vw;max-height:85vh;object-fit:contain;border-radius:6px;cursor:default;';
        image.addEventListener('click', event => event.stopPropagation());

        const caption = document.createElement('div');
        caption.style.cssText = 'position:absolute;bottom:1rem;left:1rem;right:1rem;color:#fff;text-align:center;';

        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.textContent = '×';
        closeButton.setAttribute('aria-label', 'Chiudi immagine');
        closeButton.style.cssText = 'position:absolute;top:1rem;right:1.5rem;border:0;background:transparent;color:#fff;font-size:2.5rem;cursor:pointer;';
        closeButton.addEventListener('click', closeLightbox);

        newsLightbox.append(image, caption, closeButton);
        newsLightbox.addEventListener('click', closeLightbox);
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeLightbox();
            }
        });
        document.body.appendChild(newsLightbox);
    }

    newsLightbox.querySelector('img').src = src;
    newsLightbox.querySelector('img').alt = alt || 'Immagine';
    newsLightbox.querySelector('div').textContent = alt || '';
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    newsLightbox.style.display = 'flex';
}

function closeLightbox() {
    if (!newsLightbox) return;

    newsLightbox.style.display = 'none';
    document.body.style.overflow = previousBodyOverflow;
}

const slides = [
    'immagini/DSC_0126.JPG',
    'immagini/DSC_0129.jpg',
    'immagini/DSC_0192.jpg',
    'immagini/DSC_0198.JPG',
    'immagini/DSC_0211.jpg',
    'immagini/DSC_0214.JPG',
    'immagini/DSC_0221.JPG',
    'immagini/DSC_0226.JPG',
    'immagini/DSC_0287.JPG',
    'immagini/DSC_0294.JPG',
    'immagini/DSC_0321.JPG'
];

let currentSlide = 0;
let slideshowContainer = null;
let slideIndicators = null;

// Initialize slideshow
function initSlideshow() {
    slideshowContainer = document.getElementById('slideshowContainer');
    slideIndicators = document.getElementById('slideIndicators');

    if (!slideshowContainer || !slideIndicators) {
        console.warn('Slideshow not available on this page');
        return;
    }

    // Create slides
    slides.forEach((slide, index) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'slide' + (index === 0 ? ' active' : '');
        slideDiv.style.backgroundImage = `url('${slide}')`;
        slideshowContainer.appendChild(slideDiv);

        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = 'indicator' + (index === 0 ? ' active' : '');
        indicator.onclick = () => goToSlide(index);
        slideIndicators.appendChild(indicator);
    });

    // Auto-play slideshow every 6 seconds
    setInterval(nextSlide, 6000);
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlide();
}

function updateSlide() {
    const slideElements = document.querySelectorAll('.slide');
    const indicatorElements = document.querySelectorAll('.indicator');

    slideElements.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });

    indicatorElements.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// ========== SCROLL ANIMATIONS ==========
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(element => {
        observer.observe(element);
    });
}

// ========== SMOOTH SCROLL BEHAVIOR ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========== HEADER SCROLL EFFECT ==========
function initHeaderScrollEffect() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    if (!menuToggle || !mainNav) return;

    const mobileQuery = window.matchMedia('(max-width: 992px)');

    function setMenuOpen(open) {
        document.body.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    }

    function closeMenu() {
        setMenuOpen(false);
        mainNav.querySelectorAll('.nav-dropdown.open').forEach(function(dropdown) {
            dropdown.classList.remove('open');
        });
    }

    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        setMenuOpen(!document.body.classList.contains('menu-open'));
    });

    document.addEventListener('click', function(e) {
        if (!document.body.classList.contains('menu-open')) return;
        if (mainNav.contains(e.target) || menuToggle.contains(e.target)) return;
        closeMenu();
    });

    mainNav.querySelectorAll('.nav-dropdown > a').forEach(function(link) {
        link.addEventListener('click', function(e) {
            if (!mobileQuery.matches) return;

            e.preventDefault();
            const parent = link.parentElement;
            const wasOpen = parent.classList.contains('open');

            mainNav.querySelectorAll('.nav-dropdown.open').forEach(function(dropdown) {
                if (dropdown !== parent) {
                    dropdown.classList.remove('open');
                }
            });

            parent.classList.toggle('open', !wasOpen);
        });
    });

    mainNav.addEventListener('click', function(e) {
        if (!mobileQuery.matches) return;

        const link = e.target.closest('a');
        if (!link) return;

        const dropdown = link.closest('.nav-dropdown');
        if (dropdown && dropdown.querySelector(':scope > a') === link) {
            return;
        }

        closeMenu();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMenu();
        }
    });

    mobileQuery.addEventListener('change', function() {
        if (!mobileQuery.matches) {
            closeMenu();
        }
    });
}

// ========== BUTTON CLICK HANDLERS ==========
function initButtonHandlers() {
    // Scopri di Più button
    const scopriBtn = document.querySelector('.cta-btn-primary');
    if (scopriBtn) {
        scopriBtn.addEventListener('click', function() {
            const chiSiamoSection = document.getElementById('chi-siamo');
            if (chiSiamoSection) {
                chiSiamoSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing website...');
    
    // Initialize all components
    initSlideshow();
    initScrollAnimations();
    initSmoothScroll();
    initHeaderScrollEffect();
    initMobileMenu();
    initButtonHandlers();
    
    console.log('Website initialized successfully!');
});

// ========== UTILITY FUNCTIONS ==========

/**
 * Animates a number from 0 to the target value
 * @param {HTMLElement} element - The element to update
 * @param {number} targetValue - The final value to reach
 * @param {number} duration - Duration in milliseconds
 */
function animateCounter(element, targetValue, duration = 2000) {
    let current = 0;
    const increment = targetValue / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= targetValue) {
            current = targetValue;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

/**
 * Scroll to a specific section
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Toggle visibility of an element
 * @param {string} elementId - The ID of the element to toggle
 */
function toggleElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = element.style.display === 'none' ? 'block' : 'none';
    }
}

/**
 * Add a class to an element
 * @param {string} elementId - The ID of the element
 * @param {string} className - The class name to add
 */
function addClass(elementId, className) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add(className);
    }
}

/**
 * Remove a class from an element
 * @param {string} elementId - The ID of the element
 * @param {string} className - The class name to remove
 */
function removeClass(elementId, className) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.remove(className);
    }
}

// Export functions for external use if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        scrollToSection,
        toggleElement,
        addClass,
        removeClass,
        animateCounter
    };
}
