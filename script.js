/* =========================================
   Shivansh Builders - Main JavaScript
   =========================================
   Project: Shivansh Builders Website
   Functionality: Animations (GSAP), Navigation, Scroll Effects
   Dependencies: GSAP, ScrollTrigger
   Author: Shivansh Builders Team
   ========================================= */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// --- Configuration ---
// Centralized config for consistent timing and easing
const CONFIG = {
    easing: "power3.out",
    duration: {
        preloader: 1.5,
        fade: 1.5,
        reveal: 1.2,
        text: 1.0
    }
};

/* -----------------------------------------
   1. Hero Section Animations
   - Orchestrates the opening sequence
   - Zoom out video, reveal nav, text stagger
   ----------------------------------------- */
const initHeroAnimation = () => {
    const tl = gsap.timeline({ defaults: { ease: CONFIG.easing } });

    // 1. Video Intro (Scale down & Opacity)
    // Start immediately, no delay from preloader
    tl.to(".hero-video", {
        opacity: 1,
        scale: 1.1, // Start slightly scaled up for parallax space
        duration: 2.5,
        ease: "power2.inOut"
    });

    // 2. Navbar Reveal
    tl.to(".navbar", {
        opacity: 1,
        duration: 1.0
    }, "-=1.5");

    // 3. Logo Reveal (Added)
    tl.to(".hero-logo", {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: "power2.out"
    }, "-=0.5");


    // 4. Headline Reveal (Staggered Words)
    // We need to select all .hero-word spans
    const words = document.querySelectorAll(".hero-word");
    tl.to(words, {
        y: "0%",
        duration: CONFIG.duration.text,
        stagger: 0.1,
        ease: "expo.out"
    }, "-=0.5");

    // 5. Subtitle Reveal
    tl.to(".hero-subtitle", {
        opacity: 1,
        y: "0%",
        duration: 1.0
    }, "-=0.8");

    // 6. CTA Reveal
    tl.to(".hero-cta-container", {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: "back.out(1.7)"
    }, "-=0.8");

    // 7. Ambient Drift (Subtle Breathing)
    // Continuous scale and slight rotation for organic feel
    gsap.to(".hero-video", {
        scale: 1.15,
        rotation: 0.5,
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    return tl;
};

// --- Mouse Parallax Removed ---
// User requested static background


/* -----------------------------------------
   2. Global Scroll Interactions
   - Parallax effects
   - Section reveals
   ----------------------------------------- */
const initScrollEffects = () => {
    // Parallax Hero Content
    gsap.to(".hero-content", {
        yPercent: 50,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // Video Blur Removed to prevent flickering
    /* 
       Optimization: The CSS backdrop-filter on sections already provides 
       the blur effect. Animating filters on a 1080p video during scroll 
       is very heavy and causes flickering on some GPUs. 
    */

    // Sections Fade In - Refined for Stagger
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => {
        // Target content inside the container for better stagger
        const elementsToAnimate = section.querySelectorAll("h2, .section-header, p, .about-content-wrapper, .service-card, form");

        if (elementsToAnimate.length > 0) {
            // Animation removed to ensure immediate visibility
            gsap.set(elementsToAnimate, { opacity: 1, y: 0 });
        }
    });
};

/* -----------------------------------------
   3. Navigation Logic
   - Mobile Menu Toggle (Burger)
   - Scroll State (Glassmorphism)
   ----------------------------------------- */
// --- Mobile Navigation ---
const initMobileNav = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger) { // Safety check
        burger.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            burger.classList.toggle('toggle');

            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });
        });
    }
};

// --- Navbar Scroll Effect ---
const initNavbarScroll = () => {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
};

/* Inject Keyframes for Mobile Menu */
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes navLinkFade {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
    }
    .toggle .line1 { transform: rotate(-45deg) translate(-5px, 6px); }
    .toggle .line2 { opacity: 0; }
    .toggle .line3 { transform: rotate(45deg) translate(-5px, -6px); }
`;
document.head.appendChild(styleSheet);


import { initJourneyAnimation } from './journey.js';

/* -----------------------------------------
   4. Master Initialization
   - Loads all modules
   - Orchestrates timeline
   ----------------------------------------- */
window.addEventListener("load", () => {
    const masterTl = gsap.timeline();

    // Chain animations - Start Immediately
    masterTl
        .add(initHeroAnimation());

    initScrollEffects();
    // initParallax(); // Removed interactions
    initMobileNav();
    initNavbarScroll(); // Add navbar effect
    initVideoOptimization(); // Pause video when off-screen
    initMissionVisionAnimation(); // Animate Mission & Vision cards
    initTeamAnimation(); // Animate Team Section
    initSetsApartAnimation(); // Animate "What Sets Shivansh Apart"
    initAboutImageAnimation(); // Animate About Image
    initJourneyAnimation(); // Animate Company Journey
});

/* -----------------------------------------
   5. Performance Optimizations
   - IntersectionObserver for Video
   ----------------------------------------- */
// --- Video Optimization ---
const initVideoOptimization = () => {
    const video = document.querySelector('.hero-video');
    if (!video) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (video.paused) video.play().catch(e => console.log("Video play failed", e));
            } else {
                if (!video.paused) video.pause();
            }
        });
    }, { threshold: 0.1 });

    const heroSection = document.querySelector('#hero');
    if (heroSection) observer.observe(heroSection);
};

/* -----------------------------------------
   6. Section Animations
   - About, Team, Sets Apart, Mission
   ----------------------------------------- */
// --- About Image Reveal ---
const initAboutImageAnimation = () => {
    const container = document.querySelector('.about-image-container');
    const image = document.querySelector('.about-image');

    if (!container || !image) return;

    // Zoom Out Animation
    // Start larger and zoom out to natural size
    gsap.fromTo(image,
        { scale: 1.3 }, // Start zoomed in
        {
            scale: 1.0,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: "#about",
                start: "top 70%", // Start when section is well into view
                toggleActions: "play none none reverse"
            }
        }
    );

    // Parallax Effect (Vertical Movement)
    gsap.to(image, {
        scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        yPercent: 10,
        ease: "none"
    });
};

// --- Team Section Animation (Optimized) ---
const initTeamAnimation = () => {
    const section = document.querySelector('.team-section');
    const cards = document.querySelectorAll('.team-card');
    const header = document.querySelector('.team-header');

    if (!section || cards.length === 0) return;

    // Mobile Check
    const isMobile = window.innerWidth < 768;

    // Reveal Header
    gsap.to(header, {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.6 : 0.8, // Faster on mobile
        ease: "power2.out",
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // Reveal Cards
    gsap.to(cards, {
        opacity: 1,
        x: 0,
        duration: isMobile ? 0.5 : 0.8,
        stagger: isMobile ? 0.05 : 0.2, // Very fast ripple on mobile
        ease: "back.out(1.2)",
        scrollTrigger: {
            trigger: ".team-cards-wrapper",
            start: isMobile ? "top 90%" : "top 85%", // Trigger earlier on mobile
            toggleActions: "play none none reverse"
        }
    });
};

/* -----------------------------------------
   7. "What Sets Apart" Animation
   - Batched updates for performance
   - Mouse-tracking glow effect
   ----------------------------------------- */
// --- What Sets Shivansh Apart Animation (Peak Optimization) ---
const initSetsApartAnimation = () => {
    const section = document.querySelector('.sets-apart-section');
    const cards = document.querySelectorAll('.set-card');

    if (!section || cards.length === 0) return;

    // 1. Batched Scroll Entrance (Better for rapid scrolling)
    ScrollTrigger.batch(cards, {
        onEnter: batch => gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true
        }),
        start: "top 85%",
        once: true // Only animate once for performance
    });

    // 2. High-Performance Mouse Glow Effect
    // Use requestAnimationFrame for smooth 60fps updates
    cards.forEach(card => {
        let bounds;

        const updateBounds = () => {
            bounds = card.getBoundingClientRect();
        };

        // Update bounds on scroll/resize to ensure accuracy without constant recalc
        window.addEventListener('scroll', updateBounds, { passive: true });
        window.addEventListener('resize', updateBounds, { passive: true });
        updateBounds(); // Initial

        card.addEventListener('mousemove', (e) => {
            if (!bounds) updateBounds();
            const x = e.clientX - bounds.left;
            const y = e.clientY - bounds.top;

            // Direct CSS Variable Update (Fastest)
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        }, { passive: true });
    });
};

/* -----------------------------------------
   8. Mission & Vision Animation
   - 3D Tilt Effect on Desktop
   ----------------------------------------- */
// --- Mission & Vision Animation & 3D Tilt ---
const initMissionVisionAnimation = () => {
    const cards = document.querySelectorAll('.mv-card');
    if (cards.length === 0) return;

    const isMobile = window.innerWidth < 768;

    // 1. Entrance Animation (ScrollTrigger)
    gsap.from(cards, {
        scrollTrigger: {
            trigger: ".mission-vision-section",
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: isMobile ? 0.8 : 1.2, // Faster on mobile
        stagger: isMobile ? 0.1 : 0.3,  // Less wait time
        ease: "power3.out"
    });

    // 2. 3D Tilt Effect - Desktop Only
    if (!isMobile) {
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                gsap.to(card, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    duration: 0.5,
                    ease: "power2.out",
                    transformPerspective: 1000,
                    transformOrigin: "center"
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 1.0,
                    ease: "elastic.out(1, 0.5)"
                });
            });
        });
    }
};
