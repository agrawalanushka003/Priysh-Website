/* ═══════════════════════════════════════════════════════════
   PRIYESH ZALANI — Website Interactions
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Navigation Scroll Effect ────────────────────────────
    const nav = document.getElementById('nav');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ── Mobile Navigation Toggle ────────────────────────────
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ── Smooth Scroll for Navigation Links ──────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // nav height
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── Intersection Observer for Animations ────────────────
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-in').forEach(el => {
        observer.observe(el);
    });

    // ── Active Navigation Highlighting ──────────────────────
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav__links a:not(.nav__cta)');

    const highlightNav = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navItems.forEach(item => {
                    item.style.color = '';
                    if (item.getAttribute('href') === `#${sectionId}`) {
                        item.style.color = 'var(--navy)';
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // ── Counter Animation for Metrics ───────────────────────
    const animateCounters = () => {
        const metrics = document.querySelectorAll('.exp-block__metric');
        metrics.forEach(metric => {
            if (metric.dataset.animated) return;
            const rect = metric.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                metric.dataset.animated = 'true';
                metric.style.opacity = '0';
                metric.style.transform = 'translateY(8px)';
                setTimeout(() => {
                    metric.style.transition = 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
                    metric.style.opacity = '1';
                    metric.style.transform = 'translateY(0)';
                }, Math.random() * 300);
            }
        });
    };

    window.addEventListener('scroll', animateCounters, { passive: true });

    // ── Keyboard Accessibility ──────────────────────────────
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });

    // ── Initial state ───────────────────────────────────────
    handleScroll();
    animateCounters();
});
