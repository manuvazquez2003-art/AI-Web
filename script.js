document.addEventListener("DOMContentLoaded", function() {
    // Intersection Observer for fade-in animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once visible if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeSections = document.querySelectorAll('.fade-in-section');
    fadeSections.forEach(section => {
        observer.observe(section);
    });

    // Smooth scroll for anchor links (if browser doesn't support CSS scroll-behavior natively)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Remove Spline Viewer watermark
    const removeSplineLogo = () => {
        const splineViewer = document.querySelector('spline-viewer');
        if (splineViewer && splineViewer.shadowRoot) {
            const logo = splineViewer.shadowRoot.querySelector('#logo');
            if (logo) {
                logo.remove();
            }
        }
    };
    
    // Check periodically for the spline viewer shadow dom (since it loads asynchronously)
    const logoInterval = setInterval(() => {
        const splineViewer = document.querySelector('spline-viewer');
        if (splineViewer && splineViewer.shadowRoot) {
            const logo = splineViewer.shadowRoot.querySelector('#logo');
            if (logo) {
                logo.remove();
                clearInterval(logoInterval); // Stop checking once removed
            }
        }
    }, 100);

    // Also clear the interval after 5 seconds to avoid running indefinitely if something changes
    setTimeout(() => {
        clearInterval(logoInterval);
    }, 5000);

    // Fix scroll over Spline viewer by intercepting events early
    // This allows the page to scroll, while keeping pointer interactiveness intact.
    window.addEventListener('wheel', (e) => {
        const isSpline = e.composedPath().some(el => el.tagName && el.tagName.toLowerCase() === 'spline-viewer');
        if (isSpline) {
            e.stopPropagation(); // Prevents spline-viewer from hijacking the scroll wheel
        }
    }, { capture: true });
    
    window.addEventListener('touchmove', (e) => {
        const isSpline = e.composedPath().some(el => el.tagName && el.tagName.toLowerCase() === 'spline-viewer');
        if (isSpline) {
            e.stopPropagation(); // Appicable to mobile devices as well
        }
    }, { capture: true });
});
