// ========== SLIDESHOW LOGIC ==========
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
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const targets = document.querySelectorAll('[data-animate], .animate-on-scroll');
    if (!targets || targets.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                if (entry.target.dataset.once === 'true') obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    targets.forEach(t => observer.observe(t));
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

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    try {
        const header = document.querySelector('header');
        const headerOffset = header ? header.offsetHeight : 0;

        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (!href || href === '#') return;
                const targetId = href.slice(1);
                const target = document.getElementById(targetId);
                if (!target) return;
                e.preventDefault();
                const rect = target.getBoundingClientRect();
                const top = window.scrollY + rect.top - headerOffset - 10;
                window.scrollTo({ top: top, behavior: 'smooth' });
                // update hash without jumping
                if (history && history.pushState) history.pushState(null, '', '#' + targetId);
            });
        });
    } catch (e) {
        console.warn('initSmoothScroll failed', e);
    }
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    ensureMenuToggleExists();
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

/**
 * Ensure the menu toggle button exists in the DOM. If missing, create and insert it before the main nav.
 */
function ensureMenuToggleExists(){
    try{
        if(document.getElementById('menuToggle')) return;
        const header = document.querySelector('header');
        const mainNav = document.getElementById('mainNav');

        const btn = document.createElement('button');
        btn.className = 'menu-toggle';
        btn.id = 'menuToggle';
        btn.type = 'button';
        btn.setAttribute('aria-label','Apri menu');
        btn.setAttribute('aria-expanded','false');
        if(mainNav) btn.setAttribute('aria-controls','mainNav');

        for(let i=0;i<3;i++){ const span = document.createElement('span'); btn.appendChild(span); }
        // Ensure visible immediately even if external styles attempt to hide it
        try{ btn.style.display = 'flex'; }catch(e){}

        if(header && mainNav){
            header.insertBefore(btn, mainNav);
            console.log('DEBUG: menuToggle created and inserted before mainNav');
        } else if(header){
            header.appendChild(btn);
            console.log('DEBUG: menuToggle created and appended to header');
        } else if(mainNav && mainNav.parentNode){
            mainNav.parentNode.insertBefore(btn, mainNav);
            console.log('DEBUG: menuToggle created and inserted near mainNav');
        } else {
            document.body.insertBefore(btn, document.body.firstChild);
            console.log('DEBUG: menuToggle created and prepended to body');
        }
    }catch(e){ console.error('ensureMenuToggleExists failed', e); }
}

// ========== BUTTON CLICK HANDLERS ==========
function initButtonHandlers() {
    // Scopri di Più button
    const scopriBtn = document.querySelector('.cta-btn-primary');
    if (scopriBtn) {
        scopriBtn.addEventListener('click', function(e) {
            e.stopPropagation();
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
    initNavDropdowns();
    initMenuDiagnostics();
    // runtime debug removed
    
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

// Ensure dropdown submenus are visible on hover/click as a safe fallback
function initNavDropdowns(){
    try{
        const dropdowns = document.querySelectorAll('nav .nav-dropdown');
        dropdowns.forEach(dd=>{
            const submenu = dd.querySelector('.submenu');
            if(!submenu) return;
            dd.addEventListener('mouseenter', ()=>{
                // Force visibility with high specificity to override external styles/animations
                try{
                    submenu.style.setProperty('visibility','visible','important');
                    submenu.style.setProperty('opacity','1','important');
                    submenu.style.setProperty('display','flex','important');
                    submenu.style.setProperty('max-height','400px','important');
                    submenu.style.setProperty('pointer-events','auto','important');
                }catch(e){
                    // fallback
                    submenu.style.visibility = 'visible';
                    submenu.style.opacity = '1';
                }
            });
            dd.addEventListener('mouseleave', ()=>{
                // revert inline important overrides
                try{
                    submenu.style.removeProperty('visibility');
                    submenu.style.removeProperty('opacity');
                    submenu.style.removeProperty('display');
                    submenu.style.removeProperty('max-height');
                    submenu.style.removeProperty('pointer-events');
                }catch(e){
                    submenu.style.visibility = '';
                    submenu.style.opacity = '';
                }
            });
            // also ensure when .open class is toggled (mobile)
            const mo = new MutationObserver((mut)=>{
                mut.forEach(m=>{
                    if(m.attributeName === 'class'){
                        if(dd.classList.contains('open')){
                            submenu.style.visibility = 'visible';
                            submenu.style.maxHeight = '400px';
                        } else {
                            submenu.style.visibility = '';
                            submenu.style.maxHeight = '';
                        }
                    }
                });
            });
            mo.observe(dd, { attributes: true, attributeFilter: ['class'] });
        });
    }catch(e){ console.warn('initNavDropdowns failed', e); }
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

// Debug overlay and helpers removed

// --- Menu diagnostics (temporary) ---
function initMenuDiagnostics(){
    try{
        function logSubmenu(submenu){
            if(!submenu){ console.log('MENU-DIAG: submenu element not found'); return; }
            console.log('MENU-DIAG: submenu children count', submenu.children.length);
            console.log('MENU-DIAG: innerHTML length', submenu.innerHTML.length);
            console.log('MENU-DIAG: textContent length', (submenu.textContent||'').trim().length);
            try{ const cs = getComputedStyle(submenu); console.log('MENU-DIAG: computedStyle', {display: cs.display, visibility: cs.visibility, opacity: cs.opacity, maxHeight: cs.maxHeight, transform: cs.transform, zIndex: cs.zIndex}); }catch(e){ console.log('MENU-DIAG: computedStyle error', e); }
            try{ console.log('MENU-DIAG: boundingRect', submenu.getBoundingClientRect()); }catch(e){}
            Array.from(submenu.children).forEach((ch,i)=>{
                try{ console.log('MENU-DIAG: child', i, ch.tagName, ch.className, (ch.textContent||'').trim().slice(0,80)); }catch(e){}
            });
        }

        document.querySelectorAll('nav .nav-dropdown > a').forEach(a=>{
            const dd = a.closest('.nav-dropdown');
            const submenu = dd ? dd.querySelector('.submenu') : null;
            a.addEventListener('click', (e)=>{
                console.log('MENU-DIAG: click on nav link', a.textContent && a.textContent.trim());
                setTimeout(()=>logSubmenu(submenu), 50);
            });
            a.addEventListener('mouseenter', ()=>{
                console.log('MENU-DIAG: hover on nav link', a.textContent && a.textContent.trim());
                setTimeout(()=>logSubmenu(submenu), 50);
            });
        });
    }catch(e){ console.warn('MENU-DIAG init failed', e); }
}
