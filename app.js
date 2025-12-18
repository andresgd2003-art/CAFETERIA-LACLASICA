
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

    // Bento Grid Animation
    gsap.from('.bento-item', {
        scrollTrigger: {
            trigger: '#info',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        duration: 0.8,
        opacity: 0,
        y: 50,
        scale: 0.9,
        stagger: 0.2,
        ease: 'back.out(1.2)'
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

    // Modal Logic
    const modal = document.getElementById('recommendation-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalPanel = document.getElementById('modal-panel');
    const closeModalBtn = document.getElementById('close-modal');
    const openModalBtns = document.querySelectorAll('.open-modal');

    // Modal Elements to Populate
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalPairing = document.getElementById('modal-pairing');

    function openModal(data) {
        modal.classList.remove('hidden');
        // Populate Data
        modalImage.src = data.image;
        modalTitle.textContent = data.name;
        modalDesc.textContent = data.desc;
        modalPairing.textContent = data.pairing;

        // Animate In
        gsap.to(modalBackdrop, { opacity: 1, duration: 0.3 });
        gsap.to(modalPanel, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)'
        });
    }

    function closeModal() {
        // Animate Out
        gsap.to(modalBackdrop, { opacity: 0, duration: 0.3 });
        gsap.to(modalPanel, {
            opacity: 0,
            y: 20,
            scale: 0.95,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                modal.classList.add('hidden');
            }
        });
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const data = {
                name: btn.dataset.name,
                desc: btn.dataset.desc,
                pairing: btn.dataset.pairing,
                image: btn.dataset.image
            };
            openModal(data);
        });
    });

    closeModalBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

});
