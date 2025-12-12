// ===================================
// LOADING SCREEN FUNCTIONALITY
// ===================================
document.addEventListener('DOMContentLoaded', function () {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');

    // Simulate loading time (3 seconds)
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');

        // Remove loading screen from DOM after transition
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 3000);
});

// ===================================
// BRAND CIRCLE CLICK HANDLERS
// ===================================
const brandCircles = document.querySelectorAll('.brand-circle');

brandCircles.forEach(circle => {
    circle.addEventListener('click', function () {
        const brandName = this.getAttribute('data-brand');
        navigateToBrand(brandName);
    });

    // Add hover sound effect (optional - can be removed)
    circle.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px)';
    });

    circle.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// ===================================
// PAGE NAVIGATION WITH SMOOTH TRANSITION
// ===================================
function navigateToBrand(brandName) {
    // Create transition overlay
    const transition = document.createElement('div');
    transition.className = 'page-transition';
    document.body.appendChild(transition);

    // Trigger transition
    setTimeout(() => {
        transition.classList.add('active');
    }, 10);

    // Navigate to brand page after transition
    setTimeout(() => {
        window.location.href = `${brandName}.html`;
    }, 600);
}

// ===================================
// SMOOTH SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all brand circles and scroll animation elements
const animatedElements = document.querySelectorAll('.brand-circle, .animate-on-scroll');
animatedElements.forEach(el => {
    observer.observe(el);
});

// ===================================
// PARALLAX EFFECT FOR GEOMETRIC PATTERN
// ===================================
window.addEventListener('scroll', function () {
    const pattern = document.querySelector('.geometric-pattern');
    const scrolled = window.pageYOffset;

    if (pattern) {
        pattern.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ===================================
// PREVENT FLASH OF UNSTYLED CONTENT
// ===================================
window.addEventListener('load', function () {
    document.body.style.visibility = 'visible';
});

// ===================================
// RESPONSIVE TOUCH INTERACTIONS
// ===================================
if ('ontouchstart' in window) {
    brandCircles.forEach(circle => {
        circle.addEventListener('touchstart', function () {
            this.style.transform = 'scale(0.98)';
        });

        circle.addEventListener('touchend', function () {
            this.style.transform = 'scale(1)';
        });
    });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handler
const debouncedScroll = debounce(function () {
    const pattern = document.querySelector('.geometric-pattern');
    const scrolled = window.pageYOffset;

    if (pattern) {
        pattern.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
}, 10);

window.addEventListener('scroll', debouncedScroll);
