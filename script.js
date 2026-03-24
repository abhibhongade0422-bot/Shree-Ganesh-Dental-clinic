/* ============================================
   Shri Ganesh Dental Clinic — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Navbar scroll effect ----------
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---------- Mobile nav toggle ----------
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const spans = navToggle.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        }
    });

    // Close mobile nav on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = '';
            spans[1].style.opacity = '1';
            spans[2].style.transform = '';
        });
    });

    // ---------- Active nav link on scroll ----------
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    const observerOptions = {
        rootMargin: '-40% 0px -60% 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinkEls.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // ---------- Counter animation ----------
    const statNums = document.querySelectorAll('.hero-stat-num[data-count]');

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(num => counterObserver.observe(num));

    // ---------- Scroll reveal animations ----------
    const revealElements = document.querySelectorAll(
        '.about-card, .service-card, .review-card, .contact-item, .gallery-item, .contact-form'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ---------- Popular Times Chart ----------
    const timesData = {
        mon: [0, 10, 25, 50, 70, 60, 45, 55, 65, 50, 30, 15, 5, 0, 0],
        tue: [0, 15, 30, 55, 75, 65, 50, 60, 80, 70, 45, 20, 8, 0, 0],
        wed: [0, 10, 20, 45, 60, 55, 40, 50, 60, 55, 35, 18, 5, 0, 0],
        thu: [0, 12, 28, 52, 68, 58, 48, 55, 72, 62, 40, 22, 7, 0, 0],
        fri: [0, 18, 35, 60, 82, 72, 55, 65, 85, 75, 50, 25, 10, 0, 0],
        sat: [0, 20, 40, 70, 90, 80, 65, 70, 88, 78, 55, 30, 12, 0, 0],
        sun: [0, 5, 15, 30, 40, 35, 25, 30, 35, 28, 18, 10, 3, 0, 0]
    };

    const timesChart = document.getElementById('timesChart');
    const dayButtons = document.querySelectorAll('.time-day');

    function renderChart(day) {
        const data = timesData[day];
        timesChart.innerHTML = '';

        data.forEach((val, i) => {
            const bar = document.createElement('div');
            bar.className = 'time-bar';
            bar.style.height = `${Math.max(val, 3)}%`;

            // Mark current hour
            const currentHour = new Date().getHours();
            const barHour = 6 + i;
            if (barHour === currentHour) {
                bar.classList.add('current');
            }

            bar.title = `${barHour > 12 ? barHour - 12 : barHour}${barHour >= 12 ? 'PM' : 'AM'}: ${val}% busy`;
            timesChart.appendChild(bar);

            // Animate in
            setTimeout(() => {
                bar.style.height = `${Math.max(val, 3)}%`;
            }, i * 30);
        });
    }

    dayButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            dayButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderChart(btn.dataset.day);
        });
    });

    renderChart('tue');

    // ---------- Appointment Form ----------
    const form = document.getElementById('appointmentForm');
    const formSuccess = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.style.display = 'none';
        formSuccess.classList.add('show');

        // Reset after 5 seconds
        setTimeout(() => {
            form.reset();
            form.style.display = 'block';
            formSuccess.classList.remove('show');
        }, 5000);
    });

    // Set min date to today
    const dateInput = document.getElementById('appointmentDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // ---------- Floating Tooth Particles ----------
    const particleContainer = document.getElementById('toothParticles');
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        particle.setAttribute('viewBox', '0 0 60 70');
        const size = 20 + Math.random() * 30;
        particle.style.width = size + 'px';
        particle.style.height = (size * 1.17) + 'px';
        particle.style.position = 'absolute';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = 0.04 + Math.random() * 0.06;
        particle.style.animation = `toothFloat ${15 + Math.random() * 20}s linear infinite`;
        particle.style.animationDelay = `-${Math.random() * 20}s`;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M30 5C22 5 18 10 16 16C14 22 12 30 14 38C16 46 20 55 24 55C28 55 28 42 30 42C32 42 32 55 36 55C40 55 44 46 46 38C48 30 46 22 44 16C42 10 38 5 30 5Z');
        path.setAttribute('fill', Math.random() > 0.5 ? '#00d4aa' : '#0099ff');
        path.setAttribute('stroke', 'none');

        particle.appendChild(path);
        particleContainer.appendChild(particle);
    }

    // ---------- Gallery Images (CSS gradient placeholders) ----------
    const galleryColors = [
        'linear-gradient(135deg, #00d4aa22, #0099ff33)',
        'linear-gradient(135deg, #0099ff22, #6c5ce733)',
        'linear-gradient(135deg, #00b89422, #00d4aa33)',
        'linear-gradient(135deg, #6c5ce722, #0099ff33)',
        'linear-gradient(135deg, #00d4aa22, #00b89433)'
    ];

    // Create dental-themed gallery backgrounds
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryIcons = [
        // Treatment room - tooth with cross
        `<svg viewBox="0 0 120 120" width="60" height="60" style="opacity:0.3">
            <path d="M60 20C44 20 36 30 32 40C28 50 24 64 28 78C32 92 40 102 48 102C56 102 56 82 60 82C64 82 64 102 72 102C80 102 88 92 92 78C96 64 92 50 88 40C84 30 76 20 60 20Z" fill="none" stroke="#00d4aa" stroke-width="2"/>
            <path d="M52 50h16M60 42v16" stroke="#00d4aa" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
        // Reception - desk/person
        `<svg viewBox="0 0 120 120" width="60" height="60" style="opacity:0.3">
            <circle cx="60" cy="40" r="18" fill="none" stroke="#0099ff" stroke-width="2"/>
            <path d="M30 100c0-16.6 13.4-30 30-30s30 13.4 30 30" fill="none" stroke="#0099ff" stroke-width="2"/>
        </svg>`,
        // Sterilization - shield
        `<svg viewBox="0 0 120 120" width="60" height="60" style="opacity:0.3">
            <path d="M60 16l34 16v24c0 22-14 42-34 50-20-8-34-28-34-50V32L60 16z" fill="none" stroke="#00d4aa" stroke-width="2"/>
            <path d="M50 58l8 8 16-16" fill="none" stroke="#00d4aa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
        // Equipment - tool
        `<svg viewBox="0 0 120 120" width="60" height="60" style="opacity:0.3">
            <circle cx="60" cy="44" r="20" fill="none" stroke="#0099ff" stroke-width="2"/>
            <path d="M60 64v38M50 90h20" stroke="#0099ff" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`,
        // Waiting area - couch
        `<svg viewBox="0 0 120 120" width="60" height="60" style="opacity:0.3">
            <rect x="24" y="46" width="72" height="30" rx="6" fill="none" stroke="#00d4aa" stroke-width="2"/>
            <path d="M36 46V36a6 6 0 016-6h36a6 6 0 016 6v10" fill="none" stroke="#00d4aa" stroke-width="2"/>
            <path d="M30 76v10M90 76v10" stroke="#00d4aa" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`
    ];

    galleryItems.forEach((item, i) => {
        item.style.background = galleryColors[i];
        item.style.display = 'flex';
        item.style.alignItems = 'center';
        item.style.justifyContent = 'center';
        item.innerHTML = galleryIcons[i] + item.innerHTML;
    });

    // ---------- Smooth scroll for anchor links ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---------- Parallax subtle on mouse move for hero tooth ----------
    const heroVisual = document.querySelector('.hero-tooth-3d');
    if (heroVisual && window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            heroVisual.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    // ---------- Rating bars animation ----------
    const ratingBars = document.querySelectorAll('.rating-bar-fill');
    const ratingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                ratingBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 300);
                });
                ratingObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const ratingOverview = document.querySelector('.rating-overview');
    if (ratingOverview) ratingObserver.observe(ratingOverview);
});
