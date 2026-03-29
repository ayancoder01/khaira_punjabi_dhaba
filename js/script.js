/* ===================================
   KHAIRA PUNJABI DHABA — v2 Scripts
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Navbar scroll ----
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navLinks');

    function onScroll() {
        const sy = window.scrollY;
        navbar.classList.toggle('scrolled', sy > 60);
        document.getElementById('backToTop')?.classList.toggle('visible', sy > 600);

        // Active link
        const offset = 140;
        sections.forEach(sec => {
            const top = sec.offsetTop - offset;
            const bottom = top + sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (sy >= top && sy < bottom) {
                navLinks.forEach(l => {
                    l.classList.toggle('active', l.getAttribute('href') === '#' + id);
                });
            }
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---- Hamburger ----
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ---- Smooth scroll ----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const t = document.querySelector(a.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ---- Back to top ----
    document.getElementById('backToTop')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---- Menu category tabs ----
    const catBtns = document.querySelectorAll('.cat-btn');
    const menuRows = document.querySelectorAll('.menu-row');

    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.category;
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            menuRows.forEach(row => {
                if (row.dataset.category === cat) {
                    row.style.display = '';
                    row.style.animation = 'fadeRowIn 0.4s ease forwards';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

    // ---- Scroll reveal ----
    const revealElements = document.querySelectorAll(
        '.section-intro, .dish-card, .story-visual, .story-content, ' +
        '.review-card, .ribbon-item, .gal-item, .c-card, .contact-map, ' +
        '.contact-cta-group, .section-label, .section-heading, .section-sub'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, i * 60);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---- Hero text stagger ----
    const heroLines = document.querySelectorAll('.hero-line');
    heroLines.forEach((line, i) => {
        line.style.opacity = '0';
        line.style.transform = 'translateY(40px)';
        line.style.transition = `opacity 0.9s ease ${0.2 + i * 0.2}s, transform 0.9s ease ${0.2 + i * 0.2}s`;
        requestAnimationFrame(() => {
            line.style.opacity = '1';
            line.style.transform = 'translateY(0)';
        });
    });

    // ---- Hero badge/desc/actions fade ----
    ['.hero-badge', '.hero-desc', '.hero-actions', '.hero-trust'].forEach((sel, i) => {
        const el = document.querySelector(sel);
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.7s ease ${0.8 + i * 0.15}s, transform 0.7s ease ${0.8 + i * 0.15}s`;
            requestAnimationFrame(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        }
    });

    // ---- Counter animation for 15+ years ----
    const yearsNum = document.querySelector('.years-num');
    if (yearsNum) {
        let done = false;
        const cObserver = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !done) {
                done = true;
                let n = 0;
                const timer = setInterval(() => {
                    n += 1;
                    yearsNum.innerHTML = n + '<sup>+</sup>';
                    if (n >= 15) clearInterval(timer);
                }, 80);
                cObserver.unobserve(yearsNum);
            }
        }, { threshold: 0.5 });
        cObserver.observe(yearsNum);
    }

    // ---- Gallery lightbox ----
    document.querySelectorAll('.gal-item img').forEach(img => {
        img.addEventListener('click', () => {
            const overlay = document.createElement('div');
            Object.assign(overlay.style, {
                position: 'fixed', inset: '0',
                background: 'rgba(14,9,6,0.92)',
                backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: '10000', cursor: 'pointer',
                opacity: '0', transition: 'opacity 0.3s ease'
            });

            const clone = img.cloneNode();
            Object.assign(clone.style, {
                maxWidth: '90vw', maxHeight: '90vh',
                objectFit: 'contain', borderRadius: '16px',
                transform: 'scale(0.85)', transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.6)'
            });

            overlay.appendChild(clone);
            document.body.appendChild(overlay);

            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                clone.style.transform = 'scale(1)';
            });

            overlay.addEventListener('click', () => {
                overlay.style.opacity = '0';
                clone.style.transform = 'scale(0.85)';
                setTimeout(() => overlay.remove(), 300);
            });
        });
    });

    // ---- Parallax hero images ----
    const heroImgMain = document.querySelector('.hero-img-main');
    if (heroImgMain && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const sy = window.scrollY;
            if (sy < window.innerHeight) {
                heroImgMain.style.transform = `translateY(${sy * 0.15}px)`;
            }
        }, { passive: true });
    }

});
