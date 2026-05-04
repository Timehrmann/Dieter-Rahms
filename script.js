/* ================================================
   DIETER RAMS GALLERY — SCROLL REVEAL ENGINE
   
   Uses Intersection Observer API for precise,
   scroll-position-bound opacity transitions.
   
   Architecture:
   - Each [data-reveal] element is observed.
   - When it enters the viewport (threshold met),
     .is-visible is added → opacity transitions 0→1.
   - Delays are staggered via data-delay attribute.
   - No parallax. No sliding. Only opacity.
   ================================================ */

(function () {
    'use strict';

    // ---- Configuration ----
    const CONFIG = {
        // Low threshold: trigger as soon as any part enters
        threshold: 0.05,

        // Trigger 40px before the element enters the viewport
        rootMargin: '40px 0px -40px 0px',
    };

    // ---- Intersection Observer Setup ----
    function initRevealObserver() {
        const revealElements = document.querySelectorAll('[data-reveal]');

        if (!revealElements.length) return;

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const delay = parseInt(el.dataset.delay, 10) || 0;

                    // Apply staggered delay for methodical reveal
                    setTimeout(() => {
                        el.classList.add('is-visible');
                    }, delay);

                    // Stop observing once revealed (one-way)
                    obs.unobserve(el);
                }
            });
        }, {
            threshold: CONFIG.threshold,
            rootMargin: CONFIG.rootMargin,
        });

        // Observe each element
        revealElements.forEach(el => {
            observer.observe(el);
        });
    }

    // ---- Back to Top ----
    function initBackToTop() {
        const btn = document.getElementById('back-to-top');
        if (!btn) return;

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
        });
    }

    // ---- Initialize ----
    function init() {
        initRevealObserver();
        initBackToTop();
    }

    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
