/* =========================================
   Shivansh Builders - Journey Animation
   =========================================
   Project: Shivansh Builders Website
   Functionality: Vertical Timeline Animations
   Dependencies: GSAP, ScrollTrigger
   Author: Shivansh Builders Team
   ========================================= */

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

/* -----------------------------------------
   Initialize Journey Animation
   - Animates the central line
   - Staggers timeline items
   ----------------------------------------- */
export const initJourneyAnimation = () => {
    const section = document.querySelector('.journey-section');
    const timelineLine = document.querySelector('.timeline-line-progress');
    const items = document.querySelectorAll('.timeline-item');
    const closing = document.querySelector('.journey-closing');

    if (!section || !timelineLine) return;

    // 1. Animate Line Growth (Sync with scroll)
    // The line fills up as the user scrolls down the container
    gsap.fromTo(timelineLine, {
        height: '0%'
    }, {
        scrollTrigger: {
            trigger: '.timeline-container',
            start: "top center",
            end: "bottom center",
            scrub: 1.5 // Smooth scrubbing
        },
        height: '100%',
        ease: "none"
    });

    // 2. Animate Items (Staggered Reveal)
    // Reveal each item as it comes into view
    items.forEach((item, i) => {
        // Determine direction based on class (slide from left or right)
        // Note: Currently set to come from up/down in code, ignoring xOffset?
        // Code below uses 'y: 50', so it slides up.
        // xOffset unused in GSAP below but defined. 
        // We'll keep logic simple: Fade Up + Blur removal.
        const xOffset = item.classList.contains('left') ? -50 : 50;

        gsap.fromTo(item, {
            opacity: 0,
            y: 50,
            filter: "blur(10px)"
        }, {
            scrollTrigger: {
                trigger: item,
                start: "top 80%", // Reveal when top of item hits 80% viewport height
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            ease: "power3.out"
        });
    });

    // 3. Closing Message (Soft Fade In)
    if (closing) {
        gsap.fromTo(closing, {
            opacity: 0,
            y: 30,
            scale: 0.95
        }, {
            scrollTrigger: {
                trigger: closing,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.5,
            ease: "power2.out"
        });
    }
};
