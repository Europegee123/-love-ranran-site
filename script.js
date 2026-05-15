/* ========== PARTICLE CANVAS ========== */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 80;
const CONNECTION_DIST = 120;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.size = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#00f3ff' : '#bc13fe';
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < CONNECTION_DIST) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = '#00f3ff';
                ctx.globalAlpha = 0.12 * (1 - dist / CONNECTION_DIST);
                ctx.lineWidth = 1;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    drawConnections();
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    resize();
    initParticles();
});

resize();
initParticles();
animate();

/* ========== TYPEWRITER ========== */
const typeText = '我爱我的老婆然然 ... 永远爱你';
const typeEl = document.getElementById('typewriter-text');
let typeIndex = 0;
let isDeleting = false;

function typeWriter() {
    const current = typeText;
    if (!isDeleting) {
        typeEl.textContent = current.substring(0, typeIndex + 1);
        typeIndex++;
        if (typeIndex === current.length) {
            isDeleting = false;
            setTimeout(typeWriter, 3000);
            return;
        }
    } else {
        typeEl.textContent = current.substring(0, typeIndex - 1);
        typeIndex--;
        if (typeIndex === 0) {
            isDeleting = false;
        }
    }
    setTimeout(typeWriter, isDeleting ? 40 : 120);
}

typeWriter();

/* ========== SCROLL COUNTER ========== */
const counters = document.querySelectorAll('.stat-number');
let counted = false;

function animateCounters() {
    if (counted) return;
    const hero = document.querySelector('.hero-stats');
    const rect = hero.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        counted = true;
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(ease * target);
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }
}

window.addEventListener('scroll', animateCounters);
animateCounters();

/* ========== NAVBAR SCROLL ========== */
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(6, 7, 10, 0.9)';
    } else {
        navbar.style.background = 'rgba(6, 7, 10, 0.7)';
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

/* ========== MOBILE MENU ========== */
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
    });
});

/* ========== GLITCH EFFECT TRIGGER ========== */
const glitchTexts = document.querySelectorAll('.glitch-text');
setInterval(() => {
    glitchTexts.forEach(el => {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
    });
}, 4000);

/* ========== SCROLL REVEAL ========== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.about-card, .tech-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
