document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll para âncoras
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Reveal suave com IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Tracking dos cliques (Meta Pixel Lead Event)
    const ctaButtons = document.querySelectorAll('[data-cta]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const ctaName = button.getAttribute('data-cta');
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', {
                    content_name: ctaName,
                    content_category: 'CTA Click'
                });
                console.log(`Tracking Lead: ${ctaName}`);
            }
        });
    });
});

/**
 * Nota para Etapa 2:
 * Este arquivo JS foi estruturado para ser leve e funcional.
 * Não há necessidade de alterações estruturais para o desktop,
 * a menos que novos comportamentos interativos sejam solicitados.
 */
