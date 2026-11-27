/* ===================== THEME TOGGLE ===================== */
        const root = document.documentElement;
        const themeBtn = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('theme') || 'light';
        root.setAttribute('data-theme', savedTheme);

        themeBtn.addEventListener('click', () => {
            const current = root.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            root.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });

        /* ===================== LOADER ===================== */
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loader').classList.add('done');
            }, 900);
        });

        /* ===================== HERO VIDEO ===================== */
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            heroVideo.play().catch(() => {
                // Autoplay can be blocked until the user interacts with the page.
            });
        }

        /* ===================== CUSTOM CURSOR ===================== */
        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        let mx = 0, my = 0, rx = 0, ry = 0;

        document.addEventListener('mousemove', (e) => {
            mx = e.clientX; my = e.clientY;
            dot.style.left = mx + 'px';
            dot.style.top = my + 'px';
        });

        function animateRing() {
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            ring.style.left = rx + 'px';
            ring.style.top = ry + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        document.querySelectorAll('a, button, .skill-card, .project-card, .theme-toggle').forEach(el => {
            el.addEventListener('mouseenter', () => ring.classList.add('hover'));
            el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
        });

        /* ===================== 3D HERO PHOTO TILT ===================== */
        const heroVisual = document.getElementById('heroVisual');
        if (heroVisual && window.matchMedia('(pointer: fine)').matches) {
            heroVisual.addEventListener('mousemove', (e) => {
                const rect = heroVisual.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                heroVisual.style.setProperty('--tilt-y', `${x * 18 - 8}deg`);
                heroVisual.style.setProperty('--tilt-x', `${y * -16 + 5}deg`);
            });

            heroVisual.addEventListener('mouseleave', () => {
                heroVisual.style.setProperty('--tilt-y', '-8deg');
                heroVisual.style.setProperty('--tilt-x', '5deg');
            });
        }

        /* ===================== REVEAL ON SCROLL ===================== */
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    // animate skill bars
                    const bar = entry.target.querySelector('.skill-bar-fill');
                    if (bar) {
                        setTimeout(() => {
                            bar.style.width = bar.dataset.fill + '%';
                        }, 200);
                    }
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        /* ===================== SMOOTH NAV HIGHLIGHT ===================== */
        const navLinks = document.querySelectorAll('.nav-links a');
        window.addEventListener('scroll', () => {
            let fromTop = window.scrollY + 120;
            navLinks.forEach(link => {
                const section = document.querySelector(link.getAttribute('href'));
                if (section && section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
                    navLinks.forEach(l => l.style.color = '');
                    link.style.color = 'var(--accent)';
                }
            });
        });

        /* ===================== PARALLAX FOR FLOATING TAGS ===================== */
        const tags = document.querySelectorAll('.floating-tag');
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            tags.forEach((tag, i) => {
                const speed = (i + 1) * 0.1;
                tag.style.setProperty('--scroll-y', `${y * speed * -0.2}px`);
            });
        });
        /* ===================== CONTACT FORM → WHATSAPP ===================== */
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            const status = document.createElement('div');
            status.className = 'form-status';
            status.setAttribute('role', 'status');
            status.setAttribute('aria-live', 'polite');
            contactForm.appendChild(status);

            contactForm.addEventListener('submit', (event) => {
                event.preventDefault();

                if (!contactForm.reportValidity()) return;

                // Add your WhatsApp number in international format, without +, spaces or dashes.
                const WHATSAPP_NUMBER = '918252074506';

                if (WHATSAPP_NUMBER.includes('X')) {
                    status.textContent = 'WhatsApp number is not configured yet. Please contact me by email.';
                    status.className = 'form-status error';
                    return;
                }

                const formData = new FormData(contactForm);
                const name = String(formData.get('name') || '').trim();
                const email = String(formData.get('email') || '').trim();
                const project = String(formData.get('project_type') || 'Other').trim();
                const message = String(formData.get('message') || '').trim();

                const whatsappMessage = [
                    'Hello Aditya! I would like to discuss a project.',
                    '',
                    `Name: ${name}`,
                    `Email: ${email}`,
                    `Project Type: ${project}`,
                    `Message: ${message}`
                ].join('\n');

                const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
                status.textContent = 'Opening WhatsApp with your enquiry. Please press Send in WhatsApp to complete it.';
                status.className = 'form-status success';
                window.open(whatsappURL, '_blank', 'noopener,noreferrer');
            });
        }

        /* ===================== MAGNETIC SERVICE CARDS ===================== */
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const r = card.getBoundingClientRect();
                const x = ((e.clientX - r.left) / r.width - .5) * 5;
                const y = ((e.clientY - r.top) / r.height - .5) * -5;
                card.style.transform = `translateY(-10px) rotateX(${y}deg) rotateY(${x}deg)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
