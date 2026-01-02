// ===== Portfolio JavaScript =====

// Initialize Lenis for buttery smooth scrolling
const lenis = new Lenis({
    duration: 2.5, // Increased from 1.2 for "heavier" smooth feel
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.8, // Slightly reduced to make the heavy scroll more controllable
    touchMultiplier: 2,
    infinite: false,
});

// const lenis = new Lenis({
//   lerp: 0.045,              // 🔥 LOWER = SMOOTHER
//   smoothWheel: true,
//   wheelMultiplier: 0.7,    // calm wheel input
//   touchMultiplier: 1.2,    // controlled touch
//   orientation: 'vertical',
//   gestureOrientation: 'vertical',
//   infinite: false,
// })

// const lenis = new Lenis({
//   lerp: 0.04,            // ⭐ super smooth, cinematic
//   smoothWheel: true,
//   wheelMultiplier: 0.65,  // slow & controlled
//   touchMultiplier: 1.1,   // natural on trackpads/mobile
//   orientation: 'vertical',
//   gestureOrientation: 'vertical',
//   infinite: false,
// })



function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);




document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initLenisAnchors();
    initProfileFallback();
    initContactForm();
    initScrollToTop();
    initScrollAnimations();
    initSmoothExperience();
    initEditingScroll();
});

// ===== Navbar Scroll Effect =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // Active link handling
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

// ===== Lenis Anchor Links =====
function initLenisAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                lenis.scrollTo(targetId, {
                    offset: -80,
                    duration: 1.5
                });
            }
        });
    });
}

// ===== Profile Image Fallback =====
function initProfileFallback() {
    const profileImg = document.getElementById('profile-img');
    const aboutImg = document.getElementById('about-img');
    
    const createPlaceholder = (element, text) => {
        element.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.innerHTML = text;
        placeholder.style.cssText = `
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            font-weight: 600;
            color: #ffffff;
            background: linear-gradient(135deg, #22c55e 0%, #00d4aa 100%);
            border-radius: inherit;
        `;
        element.parentElement.appendChild(placeholder);
    };
    
    if (profileImg) {
        profileImg.onerror = () => createPlaceholder(profileImg, 'A');
    }
    
    if (aboutImg) {
        aboutImg.onerror = () => {
            aboutImg.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 80px;
                font-weight: 600;
                color: rgba(255,255,255,0.1);
                background: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
            `;
            placeholder.innerHTML = 'A';
            aboutImg.parentElement.appendChild(placeholder);
        };
    }
}

// ===== Contact Form =====
function initContactForm() {
    const form = document.getElementById('request-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = `
                <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20"/>
                </svg>
                Sending...
            `;
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    Request Sent!
                `;
                btn.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
                
                form.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
}

// ===== Scroll to Top =====
function initScrollToTop() {
    const scrollBtn = document.getElementById('scroll-top');
    
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollBtn.classList.add('visible');
            } else {
                scrollBtn.classList.remove('visible');
            }
        }, { passive: true });

        scrollBtn.addEventListener('click', () => {
            lenis.scrollTo(0, { duration: 2 });
        });
    }
}

// ===== Scroll Animations (Bidirectional - appear on scroll down, disappear on scroll up) =====
function initScrollAnimations() {
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(60px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        .reveal-left {
            opacity: 0;
            transform: translateX(-60px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .reveal-left.active {
            opacity: 1;
            transform: translateX(0);
        }
        .reveal-right {
            opacity: 0;
            transform: translateX(60px);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .reveal-right.active {
            opacity: 1;
            transform: translateX(0);
        }
        .reveal-scale {
            opacity: 0;
            transform: scale(0.9);
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
        }
        .reveal-scale.active {
            opacity: 1;
            transform: scale(1);
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        .spinner {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);

    // Select elements to animate
    const revealElements = document.querySelectorAll(`
        .hero-content,
        .section-label,
        .section-title,
        .glow-line,
        .video-container,
        .clients-slider,
        .section-header-row,
        .shorts-carousel,
        .videos-carousel,
        .marquee-section,
        .about-container,
        .request-container
    `);

    // Add reveal class to elements
    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        // Stagger the animations slightly
        el.style.transitionDelay = `${index * 0.05}s`;
    });

    // Intersection Observer for bidirectional animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Remove active class when element leaves viewport (scroll up effect)
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));

    // Animate individual items in carousels with stagger
    const carouselItems = document.querySelectorAll('.short-item, .client-item');
    carouselItems.forEach((item, index) => {
        item.classList.add('reveal');
        item.style.transitionDelay = `${0.1 + (index % 6) * 0.1}s`;
        observer.observe(item);
    });
}

// ===== Scroll-Triggered Editing Carousel =====
function initEditingScroll() {
    const section = document.querySelector('.editing-section');
    const track = document.querySelector('.editing-track');
    const cards = document.querySelectorAll('.editing-card');
    const header = document.querySelector('.editing-header');
    
    if (!section || !track || cards.length === 0) return;
    
    const totalCards = cards.length;
    
    // Calculate positions
    const updateCarousel = () => {
        const sectionRect = section.getBoundingClientRect();
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;
        
        // Calculate scroll progress within the section (0 to 1)
        const scrollProgress = Math.max(0, Math.min(1, 
            (window.scrollY - sectionTop) / (sectionHeight - viewportHeight)
        ));
        
        // --- Logic: Grow first, then Side-scroll ---
        
        // 1. Growth Phase (0% to 15% of scroll)
        const growthPhaseCmd = Math.min(1, scrollProgress / 0.15); 
        
        // 2. Slide Phase (15% to 100% of scroll)
        const slideProgress = Math.max(0, (scrollProgress - 0.15) / 0.85);

        // Constants
        const cardBaseWidth = 350;
        const cardBaseHeight = 200;
        const gap = 30;
        
        // Calculate Max Scale to fit comfortably in viewport (approx 70% of view)
        // We constrain by both width and height to prevent overflow
        const maxScaleWidth = (viewportWidth * 0.70) / cardBaseWidth;
        const maxScaleHeight = (viewportHeight * 0.70) / cardBaseHeight;
        const maxScale = Math.min(maxScaleWidth, maxScaleHeight);
        
        const minScale = 0.8;
       
        // Fade out header during growth
        if (header) {
            // Accelerate fade out so it's gone before card gets too big
            header.style.opacity = Math.max(0, 1 - (growthPhaseCmd * 2)); 
            header.style.transform = `translateY(${growthPhaseCmd * -50}px)`;
        }

        // --- Uniform Scale Logic ---
        // All cards scale together based on growth phase
        const currentScale = minScale + (maxScale - minScale) * growthPhaseCmd;
        
        // --- Track Translation Logic ---
        // We want the track to move such that the "active" point slides from 0 to totalCards-1
        const floatIndex = slideProgress * (totalCards - 1);
        
        // Calculate track translation
        const cardOrbit = cardBaseWidth + gap;
        const focusPointX = floatIndex * cardOrbit + (cardBaseWidth / 2);
        const translateX = (viewportWidth / 2) - focusPointX;
        
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update Card Scales & Opacity
        cards.forEach((card, index) => {
             // Uniform Scale
            card.style.transform = `scale(${currentScale})`;
            
            // Opacity: Fade in during growth, valid for ALL cards
            const opacity = 0.3 + (0.7 * growthPhaseCmd);
            card.style.opacity = opacity;
            
            // Z-Index: Active card on top
            const dist = Math.abs(index - floatIndex);
            card.style.zIndex = Math.round(100 - dist * 10);
            
            // Active class logic (controls border/glow)
            card.classList.remove('active', 'adjacent');
            
            // Highlight logic:
            // - Must be fully grown (growthPhaseCmd > 0.8)
            // - Must be the card currently in focus (dist < 0.5)
            if (growthPhaseCmd > 0.8) {
                 if (dist < 0.5) {
                    card.classList.add('active');
                } else if (dist < 1.5) {
                   // Adjacent cards also get 'active' like style if we want them to look 'ready'?
                   // User requested "all other cards move as crousel... not getting small".
                   // So they likely want all cards to look "available".
                   // But typically only one is 'active/highlighted'.
                   // Let's keep strict highlighting for focus.
                   card.classList.add('adjacent');
                }
            }
        });
    };
    
    // Use Lenis scroll event
    lenis.on('scroll', updateCarousel);
    
    // Initial update
    updateCarousel();
}

// ===== Smooth Experience Enhancements =====
function initSmoothExperience() {
    // Add smooth scroll behavior to entire page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Reduce motion for users who prefer it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.scrollBehavior = 'auto';
    }

    // Smooth hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .social-link, .short-item, .video-item, .nav-link');
    interactiveElements.forEach(el => {
        el.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    // Add momentum scrolling for carousels
    initCarouselDrag();
}

// ===== Carousel Drag Scroll with Momentum =====
function initCarouselDrag() {
    document.querySelectorAll('.shorts-carousel, .videos-carousel').forEach(carousel => {
        let isDown = false;
        let startX;
        let scrollLeft;
        let velX = 0;
        let momentumID;

        const beginMomentumTracking = () => {
            cancelMomentumTracking();
            momentumID = requestAnimationFrame(momentumLoop);
        };

        const cancelMomentumTracking = () => {
            cancelAnimationFrame(momentumID);
        };

        const momentumLoop = () => {
            carousel.scrollLeft += velX;
            velX *= 0.95; // Friction
            if (Math.abs(velX) > 0.5) {
                momentumID = requestAnimationFrame(momentumLoop);
            }
        };

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            cancelMomentumTracking();
        });

        carousel.addEventListener('mouseleave', () => {
            if (isDown) {
                isDown = false;
                carousel.style.cursor = 'grab';
                beginMomentumTracking();
            }
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
            beginMomentumTracking();
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 1.5;
            const prevScrollLeft = carousel.scrollLeft;
            carousel.scrollLeft = scrollLeft - walk;
            velX = carousel.scrollLeft - prevScrollLeft;
        });

        // Touch support for mobile
        carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
            cancelMomentumTracking();
        }, { passive: true });

        carousel.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX - carousel.offsetLeft;
            const walk = (x - startX) * 1.5;
            const prevScrollLeft = carousel.scrollLeft;
            carousel.scrollLeft = scrollLeft - walk;
            velX = carousel.scrollLeft - prevScrollLeft;
        }, { passive: true });

        carousel.addEventListener('touchend', () => {
            beginMomentumTracking();
        });

        carousel.style.cursor = 'grab';
    });
}

// ===== Button Ripple Effect =====
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===== Page Load Animation =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations after a short delay
    setTimeout(() => {
        document.querySelectorAll('.hero-content').forEach(el => {
            el.classList.add('active');
        });
    }, 100);
});

// ===== Console Easter Egg =====
console.log('%c🚀 Welcome to Aniket\'s Portfolio!', 'font-size: 20px; font-weight: bold; color: #0066ff;');
console.log('%cBuilt with ❤️ for creators worldwide', 'font-size: 14px; color: #a1a1a1;');
