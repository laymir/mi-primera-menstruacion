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
        document.querySelector('.footer'),
        document.getElementById('chat-assistant')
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
// 11. ASISTENTE VIRTUAL (BOT GUIADO POR REGLAS)
// ==============================
// Responde con contenido curado del sitio. No usa internet,
// no envía datos y no guarda la conversación.
function initChatAssistant() {
    const root     = document.getElementById('chat-assistant');
    const launcher = document.getElementById('chat-launcher');
    const panel    = document.getElementById('chat-panel');
    const closeBtn = document.getElementById('chat-close');
    const messages = document.getElementById('chat-messages');
    const quick    = document.getElementById('chat-quick');
    const form     = document.getElementById('chat-form');
    const input    = document.getElementById('chat-input');

    if (!root || !launcher || !panel || !messages || !quick) return;

    // Base de conocimiento: cada tema tiene palabras clave, respuesta y temas relacionados.
    const TOPICS = {
        'que-es': {
            label: '¿Qué es la menarquia?',
            keywords: ['menarquia', 'primera regla', 'primera menstruacion', 'que es la regla', 'que es menstruar', 'que me esta pasando'],
            answer: 'La menarquia es el nombre de tu primera menstruación. Es una señal de que el cuerpo está madurando y entra en la pubertad: es un proceso natural, no una enfermedad.',
            link: { href: '#que-es', text: 'Leer más en «¿Qué es?»' },
            next: ['cuando', 'duracion', 'dolor']
        },
        'cuando': {
            label: '¿A qué edad llega?',
            keywords: ['cuando llega', 'a que edad', 'que edad', 'edad tengo', 'cuando me viene', 'cuando viene'],
            answer: 'La primera menstruación suele llegar entre los 9 y los 16 años. No hay una edad exacta ni una fecha igual para todas: cada cuerpo sigue su propio ritmo.',
            link: { href: '#cuando-llega', text: 'Ver «¿Cuándo llega?»' },
            next: ['que-es', 'duracion', 'irregular']
        },
        'duracion': {
            label: '¿Cuánto dura?',
            keywords: ['cuanto dura', 'cuantos dias', 'dias dura', 'dura la regla', 'cuanto tiempo'],
            answer: 'Una menstruación suele durar entre 3 y 7 días. El ciclo completo, de una regla a la siguiente, suele ser de unos 28 días, aunque es normal que varíe.',
            link: { href: '#normal', text: 'Ver qué es normal' },
            next: ['dolor', 'irregular', 'productos']
        },
        'dolor': {
            label: 'Me duele',
            keywords: ['duele', 'dolor', 'colico', 'colicos', 'calambres', 'retorcijones'],
            answer: 'Los cólicos son frecuentes y suelen mejorar con calor en la zona, descanso e hidratación. Si el dolor es muy intenso, no cede o te impide tus actividades, habla con un adulto y busca atención médica.',
            link: { href: '#pedir-ayuda', text: 'Ver señales de alarma' },
            next: ['alarma', 'higiene', 'deporte']
        },
        'manche': {
            label: 'Me manché en el colegio',
            keywords: ['manche', 'mancho', 'mancha', 'sangre en la ropa', 'sangre en el pantalon', 'en el colegio', 'en la escuela'],
            answer: 'No pasa nada: le puede pasar a cualquiera. Ve al baño, usa una toalla o papel de forma provisional y pide ayuda en la enfermería o a un adulto de confianza. Llevar un kit en la mochila te da tranquilidad.',
            link: { href: '#preparate', text: 'Ver cómo preparar tu kit' },
            next: ['productos', 'ayuda', 'higiene']
        },
        'productos': {
            label: '¿Qué producto uso?',
            keywords: ['producto', 'productos', 'toalla', 'toallas', 'compresa', 'que uso', 'que debo usar'],
            answer: 'Puedes usar toalla desechable, toalla de tela, calzón menstrual o copa. No hay una opción correcta para todas: elige la que te resulte cómoda y cámbiala cada 4-8 horas.',
            link: { href: '#productos', text: 'Ver todos los productos' },
            next: ['higiene', 'tampon', 'dolor']
        },
        'tampon': {
            label: '¿Puedo usar tampón?',
            keywords: ['tampon', 'tampones', 'copa menstrual', 'copa'],
            answer: 'Sí, puedes usar tampón o copa si te sientes cómoda. El tampón debe cambiarse cada 4-8 horas. Si de repente tienes fiebre alta con sarpullido mientras lo usas, retíralo y busca atención médica.',
            link: { href: '#productos', text: 'Ver productos' },
            next: ['productos', 'higiene', 'deporte']
        },
        'higiene': {
            label: 'Higiene y baño',
            keywords: ['higiene', 'banar', 'ducha', 'ducharme', 'olor', 'limpieza', 'lavar'],
            answer: 'Puedes bañarte con normalidad. Lava la zona genital con agua y jabón neutro, sin duchas vaginales ni perfumes. Lávate las manos antes y después de cambiar el producto.',
            link: { href: '#cuidados', text: 'Ver hábitos de cuidado' },
            next: ['productos', 'deporte', 'flujo']
        },
        'deporte': {
            label: '¿Puedo hacer deporte?',
            keywords: ['deporte', 'educacion fisica', 'gimnasia', 'nadar', 'piscina', 'ejercicio', 'correr'],
            answer: 'Sí, puedes hacer deporte, educación física y natación. Menstruar no te lo impide y el movimiento puede incluso aliviar los cólicos. Escucha tu cuerpo y descansa si lo necesitas.',
            link: { href: '#mitos', text: 'Ver mitos y realidades' },
            next: ['dolor', 'higiene', 'productos']
        },
        'irregular': {
            label: 'Ciclo irregular',
            keywords: ['irregular', 'retraso', 'no me viene', 'se me atraso', 'ciclo', 'descontrolado'],
            answer: 'Al principio es normal que el ciclo sea irregular: el cuerpo necesita tiempo para regularizarse y pueden pasar meses entre una regla y otra. Si ya tenías ciclos regulares y llevas varios meses sin menstruar, consulta con un profesional.',
            link: { href: '#normal', text: 'Ver qué es normal' },
            next: ['alarma', 'cuando', 'flujo']
        },
        'flujo': {
            label: 'Flujo y coágulos',
            keywords: ['flujo', 'coagulo', 'coagulos', 'color de la sangre', 'olor fuerte'],
            answer: 'El flujo vaginal claro o blanquecino es normal, y durante la regla puede haber coágulos pequeños. Consulta si tiene mal olor fuerte, picazón, color inusual o si los coágulos son muy grandes.',
            link: { href: '#normal', text: 'Ver qué es normal' },
            next: ['higiene', 'alarma', 'ayuda']
        },
        'ayuda': {
            label: '¿A quién le cuento?',
            keywords: ['pedir ayuda', 'a quien le digo', 'verguenza', 'contarle', 'le digo a mi mama', 'hablar con'],
            answer: 'Puedes hablar con mamá, papá, una abuela, una tía, una hermana, la enfermera escolar, una maestra o cualquier adulto de confianza. Pedir ayuda no es exagerar: es cuidarte.',
            link: { href: '#pedir-ayuda', text: 'Ver opciones de apoyo' },
            next: ['alarma', 'hospital', 'manche']
        },
        'alarma': {
            label: 'Señales de alarma',
            keywords: ['alarma', 'cuando ir al medico', 'cuando consultar', 'es grave', 'emergencia', 'urgente'],
            answer: 'Busca atención médica si tienes dolor muy intenso que no cede, sangrado que empapa un producto cada hora, ausencia prolongada de la regla o síntomas que afectan tu sueño, escuela o día a día. También si algo te genera miedo o ansiedad.',
            link: { href: '#pedir-ayuda', text: 'Ver cuándo pedir ayuda' },
            next: ['hospital', 'ayuda', 'dolor']
        },
        'hospital': {
            label: 'Hospital de la Mujer',
            keywords: ['hospital', 'donde atienden', 'centro de salud', 'medico', 'doctor', 'ginecologo'],
            answer: 'El Hospital de la Mujer, en La Paz, es un centro de referencia. Dirección: Av. Saavedra N.º 2273, Miraflores. Teléfonos: +591 2 2400096 y +591 2 2221250.',
            link: { href: '#pedir-ayuda', text: 'Ver datos de contacto' },
            next: ['alarma', 'ayuda']
        },
        'embarazo': {
            label: 'Retraso o embarazo',
            keywords: ['embarazo', 'embarazada', 'prueba de embarazo', 'quede embarazada'],
            answer: 'La menstruación se detiene durante el embarazo. Si tuviste relaciones sexuales y hay retraso o dudas, lo mejor es hacer una prueba o acudir a un centro de salud: puedes hacerlo con confianza y sin juicios.',
            link: { href: '#pedir-ayuda', text: 'Ver centros de ayuda' },
            next: ['alarma', 'ayuda']
        },
        'anticonceptivos': {
            label: 'Anticonceptivos',
            keywords: ['anticonceptivo', 'anticonceptivos', 'pastillas', 'pastilla', 'metodo anticonceptivo'],
            answer: 'No puedo recomendarte anticonceptivos: eso debe evaluarlo un profesional de salud contigo. En un centro de salud pueden orientarte de forma confidencial.',
            link: { href: '#pedir-ayuda', text: 'Ver centros de ayuda' },
            next: ['alarma', 'ayuda', 'hospital']
        },
        'crisis': {
            label: 'Necesito ayuda urgente',
            hidden: true,
            keywords: [],
            answer: 'Lo que sientes es importante y merece apoyo. Si estás pensando en hacerte daño, habla ahora con un adulto de confianza o acude al servicio de emergencia más cercano; también puedes pedir ayuda en un centro de salud. No estás sola.',
            link: { href: '#pedir-ayuda', text: 'Ver opciones de apoyo' },
            next: ['ayuda', 'hospital']
        },
        'abuso': {
            label: 'Alguien me está haciendo daño',
            hidden: true,
            keywords: [],
            answer: 'Si alguien te está haciendo daño o te sientes en peligro, no es tu culpa. Cuéntaselo a un adulto de confianza y busca ayuda profesional o el servicio de emergencia más cercano. No tienes que enfrentarlo sola.',
            link: { href: '#pedir-ayuda', text: 'Ver opciones de apoyo' },
            next: ['ayuda', 'hospital']
        },
        'gracias': {
            label: 'Gracias',
            hidden: true,
            keywords: ['gracias', 'muchas gracias', 'grax'],
            answer: '¡De nada! Si te surge otra duda, aquí estaré. Y recuerda: ante cualquier preocupación, hablar con un adulto de confianza o con un profesional de salud siempre es una buena idea.',
            next: ['que-es', 'dolor', 'ayuda']
        },
        'saludo': {
            label: 'Hola',
            hidden: true,
            keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'hey'],
            answer: '¡Hola! Soy el asistente de esta guía. Te respondo con la información del sitio y no guardo tus datos. ¿Sobre qué te gustaría saber?',
            next: ['que-es', 'dolor', 'productos', 'ayuda']
        }
    };

    const CRISIS_PATTERNS = ['suicid', 'matarme', 'quitarme la vida', 'no quiero vivir', 'autolesion', 'cortarme', 'hacerme dano'];
    const ABUSE_PATTERNS = ['abuso sexual', 'violacion', 'violaron', 'me violo', 'me toco sin', 'me toca sin', 'me obligo', 'acoso sexual', 'me acosa'];

    let isOpen = false;
    let started = false;
    let queue = Promise.resolve();
    let typingEl = null;

    function normalize(text) {
        return String(text)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function findTopic(raw) {
        const text = normalize(raw);
        let best = null;
        let bestScore = 0;

        Object.keys(TOPICS).forEach(id => {
            let score = 0;
            TOPICS[id].keywords.forEach(keyword => {
                const k = normalize(keyword);
                if (k.length > 2 && text.includes(k)) score += 1 + (k.length / 40);
            });
            if (score > bestScore) {
                bestScore = score;
                best = id;
            }
        });

        return best;
    }

    function detectSafety(raw) {
        const text = normalize(raw);
        if (CRISIS_PATTERNS.some(p => text.includes(p))) return 'crisis';
        if (ABUSE_PATTERNS.some(p => text.includes(p))) return 'abuso';
        return null;
    }

    function scrollToEnd() {
        messages.scrollTop = messages.scrollHeight;
    }

    function addMessage(role, text, options) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-msg chat-msg-' + role;

        const paragraph = document.createElement('p');
        paragraph.className = 'chat-msg-text';
        paragraph.textContent = text;
        bubble.appendChild(paragraph);

        if (options && options.link) {
            const link = document.createElement('a');
            link.className = 'chat-msg-link';
            link.href = options.link.href;
            link.textContent = options.link.text;
            bubble.appendChild(link);
        }

        messages.appendChild(bubble);
        scrollToEnd();
    }

    function showTyping() {
        typingEl = document.createElement('div');
        typingEl.className = 'chat-msg chat-msg-bot chat-typing';
        typingEl.setAttribute('aria-hidden', 'true');
        typingEl.innerHTML = '<span></span><span></span><span></span>';
        messages.appendChild(typingEl);
        scrollToEnd();
    }

    function hideTyping() {
        if (typingEl) {
            typingEl.remove();
            typingEl = null;
        }
    }

    function renderChips(ids, includeAll) {
        quick.replaceChildren();

        (ids || []).forEach(id => {
            const topic = TOPICS[id];
            if (!topic) return;

            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'chat-chip';
            chip.textContent = topic.label;
            chip.addEventListener('click', () => sendQuestion(topic.label, id));
            quick.appendChild(chip);
        });

        if (includeAll !== false) {
            const all = document.createElement('button');
            all.type = 'button';
            all.className = 'chat-chip chat-chip-all';
            all.textContent = 'Ver todos los temas';
            all.addEventListener('click', showAllTopics);
            quick.appendChild(all);
        }
    }

    function showAllTopics() {
        addMessage('bot', 'Estos son los temas que puedo responder. Toca uno o escribe tu pregunta:');

        const list = document.createElement('div');
        list.className = 'chat-topics';

        Object.keys(TOPICS)
            .filter(id => !TOPICS[id].hidden)
            .forEach(id => {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.className = 'chat-chip';
                chip.textContent = TOPICS[id].label;
                chip.addEventListener('click', () => sendQuestion(TOPICS[id].label, id));
                list.appendChild(chip);
            });

        messages.appendChild(list);

        // Mostrar la lista desde el inicio, sin ocultar los primeros temas.
        const listTop = list.getBoundingClientRect().top - messages.getBoundingClientRect().top + messages.scrollTop;
        messages.scrollTop = Math.max(0, listTop - 8);

        renderChips(['que-es', 'dolor', 'productos', 'alarma']);
    }

    function answerTopic(id) {
        const topic = TOPICS[id];
        addMessage('bot', topic.answer, { link: topic.link });
        renderChips(topic.next);
    }

    function answerFallback() {
        addMessage(
            'bot',
            'No tengo una respuesta preparada para eso. Puedo ayudarte con la primera regla, dolor, productos, higiene, escuela, deporte o cuándo pedir ayuda. También puedes revisar las preguntas frecuentes o descargar la guía.',
            { link: { href: '#faq', text: 'Ver preguntas frecuentes' } }
        );
        renderChips(['que-es', 'dolor', 'productos', 'alarma']);
    }

    function respondWith(id) {
        return new Promise(resolve => {
            showTyping();
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            setTimeout(() => {
                hideTyping();
                if (TOPICS[id]) answerTopic(id);
                else answerFallback();
                resolve();
            }, reduceMotion ? 120 : 520);
        });
    }

    function sendQuestion(text, forcedId) {
        addMessage('user', text);

        const safeId = forcedId ? null : detectSafety(text);
        const topicId = safeId || forcedId || findTopic(text);

        queue = queue.then(() => respondWith(topicId));
    }

    function startConversation() {
        if (started) return;
        started = true;
        addMessage('bot', '¡Hola! Soy el asistente de esta guía. Te respondo con la información del sitio, sin guardar tus datos. ¿Sobre qué quieres saber?');
        renderChips(['que-es', 'dolor', 'manche', 'productos']);
    }

    function openChat() {
        if (isOpen) return;
        isOpen = true;
        panel.inert = false;
        panel.setAttribute('aria-hidden', 'false');
        panel.classList.add('is-open');
        launcher.setAttribute('aria-expanded', 'true');
        startConversation();
        if (input) setTimeout(() => input.focus({ preventScroll: true }), 80);
    }

    function closeChat() {
        if (!isOpen) return;
        isOpen = false;
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        panel.inert = true;
        launcher.setAttribute('aria-expanded', 'false');
        launcher.focus({ preventScroll: true });
    }

    launcher.addEventListener('click', () => {
        if (isOpen) closeChat();
        else openChat();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeChat);

    if (form && input) {
        form.addEventListener('submit', event => {
            event.preventDefault();
            const value = input.value.trim();
            if (!value) return;
            input.value = '';
            sendQuestion(value);
        });
    }

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && isOpen) closeChat();
    });

    document.addEventListener('click', event => {
        if (!isOpen) return;

        // Si el clic nació dentro del widget, no cerrar. Se comprueba también
        // el caso de botones que se reemplazan al hacer clic (quedan desconectados).
        const target = event.target;
        if (root.contains(target) || !target.isConnected) return;

        closeChat();
    });

    messages.addEventListener('click', event => {
        const link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
        if (link) closeChat();
    });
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
    initChatAssistant();     // Asistente de dudas
});
