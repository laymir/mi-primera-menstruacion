/* ============================================================
   MI PRIMERA MENSTRUACIÓN — script.js
   JavaScript vanilla. Funciones organizadas y comentadas.
   ============================================================ */

'use strict';

// ==============================
// 1. MENÚ HAMBURGUESA (MÓVIL)
// ==============================
function initHamburgerMenu() {
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!hamburger || !mobileMenu) return;

    function setMenu(open) {
        hamburger.classList.toggle('open', open);
        mobileMenu.classList.toggle('open', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        mobileMenu.inert = !open;
    }

    // Alternar menú al hacer clic en hamburguesa
    hamburger.addEventListener('click', () => {
        setMenu(!mobileMenu.classList.contains('open'));
    });

    // Cerrar menú al hacer clic en un enlace
    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    // Cerrar menú si se redimensiona a pantalla grande
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) setMenu(false);
    });
}


// ==============================
// 2. NAVBAR CON EFECTO SCROLL
// ==============================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Agregar clase "scrolled" al bajar la página
    const onScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Ejecutar al cargar por si ya hay scroll
}


// ==============================
// 3. NAVEGACIÓN ACTIVA (highlight en navbar)
// ==============================
function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === `#${id}`
                    );
                });
            }
        });
    }, {
        rootMargin: '-50% 0px -50% 0px' // La sección activa es la que está en el centro
    });

    sections.forEach(section => observer.observe(section));
}


// ==============================
// 4. ANIMACIONES AL HACER SCROLL (REVEAL)
// ==============================
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    // Respetar preferencia de movimiento reducido
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        // Si el usuario prefiere sin movimiento, mostrar todo directamente
        revealElements.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Dejar de observar una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,       // Visible cuando el 10% del elemento está en pantalla
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}


// ==============================
// 5. TARJETAS DE MITOS (FLIP)
// ==============================
function initMythCards() {
    const mythCards = document.querySelectorAll('.myth-card');
    if (!mythCards.length) return;

    mythCards.forEach(card => {
        // Al hacer clic
        card.addEventListener('click', () => toggleMyth(card));

        // Al presionar Enter o Espacio (accesibilidad de teclado)
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMyth(card);
            }
        });
    });

    function toggleMyth(card) {
        const isFlipped = card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', String(isFlipped));

        // Solo la cara visible debe exponerse a lectores de pantalla
        const front = card.querySelector('.myth-front');
        const back  = card.querySelector('.myth-back');
        if (front) front.setAttribute('aria-hidden', String(isFlipped));
        if (back)  back.setAttribute('aria-hidden', String(!isFlipped));

        // Actualizar el aria-label para accesibilidad
        if (isFlipped) {
            const realityText = card.querySelector('.myth-back .myth-text')?.textContent;
            if (realityText) {
                card.setAttribute('aria-label', `Realidad: ${realityText}. Haz clic para volver al mito.`);
            }
        } else {
            const mythText = card.querySelector('.myth-front .myth-text')?.textContent;
            if (mythText) {
                card.setAttribute('aria-label', `Mito: ${mythText}. Haz clic para ver la realidad.`);
            }
        }
    }
}


// ==============================
// 6. LIGHTBOX / MODAL DE CÓMIC
// ==============================
function initComicModal() {
    const modal      = document.getElementById('comic-modal');
    const modalImg   = document.getElementById('modal-img');
    const modalCap   = document.getElementById('modal-caption');
    const closeBtn   = document.getElementById('modal-close');
    const backdrop   = document.getElementById('modal-backdrop');

    if (!modal || !modalImg || !modalCap || !closeBtn) return;

    // Elementos que quedan fuera del diálogo y deben desactivarse mientras está abierto
    const background = [
        document.getElementById('main-content'),
        document.getElementById('navbar'),
        document.querySelector('.trust-bar'),
        document.querySelector('.footer')
    ].filter(Boolean);

    let lastFocused = null;

    function setBackgroundInert(inert) {
        background.forEach(el => { el.inert = inert; });
    }

    // Función para abrir el modal
    function openModal(src, alt, caption) {
        lastFocused = document.activeElement;

        modal.inert = false;
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('open');
        modalImg.src  = src;
        modalImg.alt  = alt;
        modalCap.textContent = caption || '';
        document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
        setBackgroundInert(true);
        closeBtn.focus();
    }

    // Función para cerrar el modal
    function closeModal() {
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('open');
        modal.inert = true;
        modalImg.removeAttribute('src');
        modalImg.alt = '';
        modalCap.textContent = '';
        document.body.style.overflow = '';
        setBackgroundInert(false);

        // Devolver el foco al elemento que abrió el modal
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
        lastFocused = null;
    }

    // Escuchar clics en los botones del cómic
    document.querySelectorAll('.comic-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;

            const img      = btn.querySelector('.comic-img');
            const card     = btn.closest('.comic-card');
            const caption  = card?.querySelector('.comic-caption')?.textContent || '';

            // No abrir modal si la imagen falló (placeholder)
            if (!img || card?.classList.contains('comic-placeholder')) return;

            openModal(img.src, img.alt, caption);
        });
    });

    // Escuchar clics en imágenes ampliables (infografía del ciclo, cuidados, ayuda)
    document.querySelectorAll('.zoomable-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const img = btn.querySelector('img');
            if (!img) return;
            const caption = btn.dataset.caption || img.alt || '';
            openModal(img.src, img.alt, caption);
        });
    });

    // Cerrar con botón X
    closeBtn.addEventListener('click', closeModal);

    // Cerrar al hacer clic en el fondo
    backdrop?.addEventListener('click', closeModal);

    // Mantener el foco dentro del diálogo (focus trap)
    modal.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;

        const focusables = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;

        const first = focusables[0];
        const last  = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    });

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}


// ==============================
// 7. FAQ — ACORDEÓN
// ==============================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer   = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        question.addEventListener('click', () => {
            const isOpen = question.getAttribute('aria-expanded') === 'true';

            // Cerrar todos los demás (comportamiento acordeón)
            faqItems.forEach(otherItem => {
                const otherQ = otherItem.querySelector('.faq-question');
                const otherA = otherItem.querySelector('.faq-answer');
                if (otherQ && otherA && otherQ !== question) {
                    otherQ.setAttribute('aria-expanded', 'false');
                    otherA.hidden = true;
                }
            });

            // Alternar el actual
            question.setAttribute('aria-expanded', !isOpen);
            answer.hidden = isOpen;
        });
    });
}


// ==============================
// 8. AÑO AUTOMÁTICO EN EL FOOTER
// ==============================
function initCurrentYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}


// ==============================
// 9. SCROLL SUAVE PARA ANCLAS
// ==============================
function initSmoothScroll() {
    // La mayoría de navegadores modernos soporta scroll-behavior: smooth en CSS,
    // pero añadimos JavaScript como respaldo para anclas internas.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();

            const navbarHeight = document.getElementById('navbar')?.offsetHeight || 70;
            const targetPos    = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

            window.scrollTo({
                top: targetPos,
                behavior: 'smooth'
            });
        });
    });
}


// ==============================
// 10. VIDEO DE YOUTUBE (OPCIONAL)
// ==============================
function initVideoEmbed() {
    const container = document.getElementById('video-container');
    if (!container) return;

    // Si ya existe un iframe cargado en el HTML, respetarlo
    if (container.querySelector('iframe')) return;

    const videoId = (container.dataset.videoId || '').trim();
    if (!videoId) return; // Se mantiene el aviso de "video en preparación"

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
    iframe.title = 'Video educativo sobre la primera menstruación y la menarquia';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    container.replaceChildren(iframe);
}


// ==============================
// INICIALIZACIÓN DE TODO
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    initHamburgerMenu();     // Menú móvil
    initNavbarScroll();      // Efecto scroll en navbar
    initActiveNavLinks();    // Link activo según sección visible
    initRevealAnimations();  // Aparición progresiva al hacer scroll
    initMythCards();         // Tarjetas flip de mitos
    initComicModal();        // Lightbox para cómic
    initFAQ();               // Acordeón de preguntas frecuentes
    initCurrentYear();       // Año en el footer
    initSmoothScroll();      // Scroll suave
    initVideoEmbed();        // Video de YouTube si hay ID configurado
});
