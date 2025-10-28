
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 500);
});

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // Hamburger Menu
    const hamburgerButton = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    if (hamburgerButton) {
        hamburgerButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            iconOpen.classList.toggle('hidden');
            iconClose.classList.toggle('hidden');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            gsap.to(window, { duration: 1, scrollTo: this.getAttribute('href') });
            if (mobileMenu.classList.contains('hidden') === false) {
                mobileMenu.classList.add('hidden');
                iconOpen.classList.remove('hidden');
                iconClose.classList.add('hidden');
            }
        });
    });

    // Active navigation link on scroll
    const sections = gsap.utils.toArray('section');
    const navLinks = gsap.utils.toArray('header nav a');

    sections.forEach(section => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => {
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${section.id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            },
            onEnterBack: () => {
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${section.id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    });


    // Hero Animation
    const heroTitle = new SplitType('.hero-title', { types: 'words, chars' });
    gsap.from(heroTitle.chars, {
        duration: 0.8,
        opacity: 0,
        y: 20,
        ease: 'power3.out',
        stagger: 0.05,
        delay: 0.5 // Delay after preloader
    });

    gsap.from('.hero-text-shadow p', {
        duration: 1,
        opacity: 0,
        y: 20,
        ease: 'power3.out',
        delay: 1 // Delay after title
    });

    // Section Titles Animation
    gsap.utils.toArray('h2').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            duration: 1,
            opacity: 0,
            x: -50,
            ease: 'power3.out'
        });
    });

    // Menu Items Animation
    gsap.utils.toArray('.menu-item').forEach((item, index) => {
        const direction = index % 2 === 0 ? -50 : 50;
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            opacity: 0,
            x: direction,
            ease: 'power3.out'
        });
    });

    // Info Section Animation
    gsap.from('#info .text-justify', {
        scrollTrigger: {
            trigger: '#info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        opacity: 0,
        y: 30,
        ease: 'power3.out'
    });

    gsap.from('#info .grid-cols-2.gap-4 img:first-child', {
        scrollTrigger: {
            trigger: '#info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        opacity: 0,
        x: -100,
        ease: 'power3.out'
    });

    gsap.from('#info .grid-cols-2.gap-4 img:last-child', {
        scrollTrigger: {
            trigger: '#info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        opacity: 0,
        x: 100,
        ease: 'power3.out'
    });

    // Reviews Animation
    gsap.from('.review-item', {
        scrollTrigger: {
            trigger: '#reviews',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        opacity: 0,
        scale: 0.8,
        stagger: 0.3,
        ease: 'power3.out'
    });

    // Footer Animation
    gsap.from('footer p, footer a', {
        scrollTrigger: {
            trigger: 'footer',
            start: 'top 95%',
            toggleActions: 'play none none none'
        },
        duration: 1,
        opacity: 0,
        y: 20,
        stagger: 0.2,
        ease: 'power3.out'
    });
});
