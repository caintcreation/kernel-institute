/**
 * KERNEL INSTITUTE — PRODUCTION-READY INTERACTIVITY V2
 * Modern animations, smooth interactions, form validation
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // LOGO FALLBACK
    // ==========================================
    const logoImg = document.querySelector('.logo-img');
    const logoFallback = document.getElementById('logo-fallback');
    
    if (logoImg && logoFallback) {
        logoImg.addEventListener('error', () => {
            logoImg.style.display = 'none';
            logoFallback.style.display = 'block';
        });
    }

    // ==========================================
    // 1. PAGE SWITCHING LOGIC (SPA)
    // ==========================================
    window.showPage = function(pageId) {
        // Prevent duplicate navigation
        if (currentPage === pageId) return;
        currentPage = pageId;

        // Hide all pages with fade-out
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));

        // Show target page with fade-in
        const targetPage = document.getElementById(`page-${pageId}`);
        if (targetPage) {
            targetPage.classList.add('active');

            // Smooth scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            // Re-trigger reveal animations for new page
            setTimeout(() => refreshReveal(), 100);

            // Update URL (for deep linking)
            window.history.pushState(null, null, `#${pageId}`);
        }

        // Update nav active state
        updateNavActiveState(pageId);

        // Handle header transparency (transparent on home, solid on others)
        const header = document.getElementById('main-header');
        if (pageId === 'home') {
            header.classList.remove('internal');
            updateHeaderScroll();
        } else {
            header.classList.add('internal');
        }

        // Close mobile nav if open
        closeMobileNav();
    };

    let currentPage = 'home';

    // ==========================================
    // 2. NAVIGATION ACTIVE STATE
    // ==========================================
    function updateNavActiveState(pageId) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));

        const activeNav = document.getElementById(`nav-${pageId}`);
        if (activeNav) {
            activeNav.classList.add('active');
        }
    }

    // ==========================================
    // 3. STICKY HEADER WITH SCROLL DETECTION
    // ==========================================
    const header = document.getElementById('main-header');
    let lastScrollY = 0;

    function updateHeaderScroll() {
        if (header.classList.contains('internal')) return;

        if (window.scrollY > 50) {
            if (!header.classList.contains('scrolled')) {
                header.classList.add('scrolled');
            }
        } else {
            if (header.classList.contains('scrolled')) {
                header.classList.remove('scrolled');
            }
        }

        lastScrollY = window.scrollY;
    }

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    // ==========================================
    // 4. SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    function refreshReveal() {
        const reveals = document.querySelectorAll('.reveal:not(.revealed)');
        reveals.forEach(el => revealObserver.observe(el));
    }

    // Initial reveal setup
    refreshReveal();

    // ==========================================
    // 5. STATS COUNTER ANIMATION
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const hasText = entry.target.nextElementSibling && entry.target.nextElementSibling.textContent;
                animateCount(entry.target, target, hasText ? 250 : 0);
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.8 });

    statNumbers.forEach(num => countObserver.observe(num));

    function animateCount(el, target, offset = 0) {
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        const startTime = Date.now() + offset;

        function update() {
            const elapsed = Date.now() - startTime;
            if (elapsed < 0) {
                requestAnimationFrame(update);
                return;
            }

            current += step;
            if (current >= target) {
                el.textContent = target;
            } else {
                el.textContent = Math.floor(current);
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // ==========================================
    // 6. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');

        if (mobileNav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    function closeMobileNav() {
        menuToggle.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close mobile nav when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Close mobile nav when pressing Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
            closeMobileNav();
        }
    });

    // ==========================================
    // 7. CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }

    function handleContactFormSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const btn = form.querySelector('button');
        const originalText = btn.textContent;

        // Validate form
        if (!validateForm(form)) {
            showFormError(btn, 'Please fill in all required fields correctly');
            return;
        }

        // Submit animation
        btn.disabled = true;
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';

        // Simulate API call
        setTimeout(() => {
            // Success state
            btn.textContent = '✓ Message Sent';
            btn.style.backgroundColor = '#28a745';
            btn.style.opacity = '1';

            // Reset form
            form.reset();

            // Show success message
            showFormSuccess(form);

            // Reset button after delay
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.opacity = '';
            }, 3000);
        }, 1200);
    }

    function validateForm(form) {
        const email = form.querySelector('input[type="email"]');
        const name = form.querySelector('input[type="text"]');
        const message = form.querySelector('textarea');

        let isValid = true;

        if (!name || !name.value.trim()) {
            isValid = false;
        }

        if (!email || !isValidEmail(email.value)) {
            isValid = false;
        }

        if (!message || !message.value.trim()) {
            isValid = false;
        }

        return isValid;
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function showFormError(btn, message) {
        const originalText = btn.textContent;
        btn.style.backgroundColor = '#dc3545';
        btn.textContent = message;

        setTimeout(() => {
            btn.style.backgroundColor = '';
            btn.textContent = originalText;
        }, 3000);
    }

    function showFormSuccess(form) {
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--white);
            padding: 32px 48px;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            z-index: 10000;
            text-align: center;
            animation: slideInUp 0.4s ease;
        `;
        successMsg.innerHTML = `
            <div style="font-size: 48px; margin-bottom: 16px;">✓</div>
            <h3 style="margin-bottom: 8px;">Thank you!</h3>
            <p style="color: var(--text-muted); margin: 0;">We'll get back to you within 48 hours.</p>
        `;
        document.body.appendChild(successMsg);

        setTimeout(() => {
            successMsg.style.animation = 'slideOutDown 0.4s ease';
            setTimeout(() => successMsg.remove(), 400);
        }, 2000);
    }

    // ==========================================
    // 8. NEWSLETTER FORM
    // ==========================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    function handleNewsletterSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const input = form.querySelector('input[type="email"]');
        const btn = form.querySelector('button');
        const originalText = btn.textContent;

        if (!isValidEmail(input.value)) {
            input.style.borderColor = '#dc3545';
            return;
        }

        input.style.borderColor = '';
        btn.disabled = true;
        btn.textContent = 'Subscribing...';

        setTimeout(() => {
            btn.textContent = '✓ Subscribed';
            input.value = '';

            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = originalText;
            }, 2000);
        }, 800);
    }

    // ==========================================
    // 9. DEEP LINKING / INITIAL PAGE LOAD
    // ==========================================
    const hash = window.location.hash.substring(1);
    const validPages = ['home', 'about', 'research', 'academy', 'accelerator', 'ai', 'team', 'publications', 'contact'];

    if (hash && validPages.includes(hash)) {
        showPage(hash);
    } else {
        showPage('home');
    }

    // ==========================================
    // 10. KEYBOARD NAVIGATION
    // ==========================================
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus search (future enhancement)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Future: focus search input
        }
    });

    // ==========================================
    // 11. PERFORMANCE: LAZY LOAD IMAGES
    // ==========================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ==========================================
    // 12. SMOOTH SCROLL BEHAVIOR ENHANCEMENT
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // 13. ANIMATIONS CSS KEYFRAME INJECTION
    // ==========================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes slideOutDown {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(20px);
            }
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // 14. ACCESSIBILITY: FOCUS MANAGEMENT
    // ==========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    // ==========================================
    // 15. PERFORMANCE MONITORING (Optional)
    // ==========================================
    if (window.performance && window.performance.timing) {
        window.addEventListener('load', () => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        });
    }

    // ==========================================
    // 16. INITIALIZATION LOG
    // ==========================================
    console.log('✓ Kernel Institute website initialized successfully');
    console.log('✓ Pages: home, about, research, academy, accelerator, ai, team, publications, contact');
    console.log('✓ Features: SPA routing, animations, form validation, mobile nav');
});

// ==========================================
// GLOBAL UTILITY FUNCTIONS
// ==========================================

/**
 * Debounce function for performance optimization
 */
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

/**
 * Throttle function for performance optimization
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
