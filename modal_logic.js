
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
