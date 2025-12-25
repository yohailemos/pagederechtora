// register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // --- ANIMATIONS ---

    // 1. Hero Text Reveal
    const tlHero = gsap.timeline();

    tlHero.to('.hero-title', { opacity: 1, duration: 1.5, ease: 'power2.out' })
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=1')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.8')
        .to('.scroll-indicator', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.8');

    // 2. Generic Fade Up Elements (ScrollTrigger)
    gsap.utils.toArray('.fade-up').forEach(element => {
        gsap.to(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%', // when the top of the element hits 85% down from the top of the viewport
                toggleActions: 'play none none none' // play once
            },
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // 3. Transformation Lines (Staggered)
    gsap.utils.toArray('.transformation-lines .line').forEach((line, i) => {
        gsap.to(line, {
            scrollTrigger: {
                trigger: '.transformation-box',
                start: 'top 75%'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.3, // Stagger effect manually controlled for precise timing
            ease: 'power2.out'
        });
    });

    gsap.to('.transformation-conclusion', {
        scrollTrigger: {
            trigger: '.transformation-box',
            start: 'top 75%'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.2,
        ease: 'power2.out'
    });

    // 4. Pillars & Features Stagger
    // Assuming 'delay-1', 'delay-2' classes handle the start time relative to the trigger group in a simple CSS approach? 
    // Actually, in the GSAP loop above (Generic Fade Up), elements animate individually when they enter viewport.
    // For specific grids, we might want a stagger if they are visible at once.
    // Let's refine the generic loop to respect 'delay-1' etc via JS if needed, or rely on ScrollTrigger natural timing.
    // The current generic approach animates them as they appear. 
    // However, if we want a true stagger for a grid (like pills or timeline), we can do:

    // Timeline Grid Stagger
    gsap.from('.timeline-item', {
        scrollTrigger: {
            trigger: '.timeline',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out'
    });

    // --- INTERACTIVITY ---

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close others (optional - acts like accordion)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) otherItem.classList.remove('active');
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                // Header offset
                const headerHeight = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// App Showcase Tabs
document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and contents
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Show corresponding content
                const tabId = btn.getAttribute('data-tab');
                const targetContent = document.getElementById(tabId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
});

// Scroll to Top Button Logic
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
