gsap.registerPlugin(ScrollTrigger);

// Heading animation (stagger letters)
gsap.from(".heading span", {
    opacity: 0,
    y: 60,
    stagger: 0.08,
    duration: 1,
    ease: "power3.out"
});

// Stats animation (one by one)
gsap.to(".stat", {
    opacity: 1,
    y: -10,
    stagger: 0.3,
    delay: 1,
    ease: "power2.out"
});

// Scroll-based car movement (MAIN FEATURE)
gsap.to(".car", {
    x: window.innerWidth + 300,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});