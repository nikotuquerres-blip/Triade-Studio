/* ==========================================
   INTERACCIONES WEB - TRIADE STUDIO
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initContactForm();
});

function initNavigation() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const hrefAttribute = link.getAttribute('href');
        if (currentPath.includes(hrefAttribute)) {
            link.classList.add('active');
        } else if ((currentPath.endsWith('/') || currentPath === '') && hrefAttribute === 'index.html') {
            link.classList.add('active');
        }
    });
}

function initScrollEffects() {
    const header = document.querySelector('.header-navigation');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '1.1rem 2rem';
            header.style.backgroundColor = '#070d13';
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.padding = '1.8rem 2rem';
            header.style.backgroundColor = 'rgba(10, 17, 24, 0.9)';
            header.style.boxShadow = 'none';
        }
    });
}

function initContactForm() {
    const form = document.querySelector('.form-container');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('.btn-submit');
        if (!submitBtn) return;
        
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'ENVIANDO...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerText = '¡CONECTADO CON TRIADE!';
            form.reset();
            
            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 3000);
        }, 1200);
    });
}