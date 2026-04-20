/* ── LOADER ── */
window.addEventListener('load', () => {
        setTimeout(() => document.getElementById('loader').classList.add('hide'), 2400);
});

    /* ── NAV SCROLL ── */
    const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50), {passive: true });

/* ── HAMBURGER ── */
document.getElementById('hamburger').addEventListener('click', () => document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mobileClose').addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
    function closeMobile() {document.getElementById('mobileMenu').classList.remove('open'); }

    /* ── SCROLL REVEAL ── */
    const revealEls = document.querySelectorAll('.reveal');
const ro = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
}, {threshold: 0.1 });
revealEls.forEach(el => ro.observe(el));

/* ── SKILL BARS ── */
const barObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.bar-fill').forEach(b => b.style.width = b.dataset.w + '%');
                barObs.unobserve(e.target);
            }
        });
}, {threshold: 0.3 });
    const barsEl = document.querySelector('.bars');
    if(barsEl) barObs.observe(barsEl);

    /* ── HERO PARTICLES ── */
    (function() {
  const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, pts = [];
    function resize() {
        W = canvas.width = canvas.parentElement.offsetWidth;
    H = canvas.height = canvas.parentElement.offsetHeight;
  }
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 70; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.2 + .3, o: Math.random() * .4 + .1 });
  }
    let mx = W/2, my = H/2;
  window.addEventListener('mousemove', e => {mx = e.clientX; my = e.clientY; }, {passive: true });
    function draw() {
        ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
    if(p.x < 0) p.x = W; if(p.x > W) p.x = 0;
    if(p.y < 0) p.y = H; if(p.y > H) p.y = 0;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(100,132,255,${p.o})`; ctx.fill();
      pts.slice(i+1).forEach(q => {
        const d = Math.hypot(p.x-q.x, p.y-q.y);
    if(d < 90) {
        ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
    ctx.strokeStyle = `rgba(65,105,255,${.1 * (1 - d / 90)})`; ctx.lineWidth=.6; ctx.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  }
    draw();
})();

    /* ── FULL BG CANVAS — flowing dots ── */
    (function() {
  const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, stars = [];
    function resize() {
        W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 120; i++) {
        stars.push({
            x: Math.random() * W, y: Math.random() * H,
            r: Math.random() * 0.8 + 0.1,
            o: Math.random() * 0.15 + 0.02,
            vx: (Math.random() - .5) * 0.15,
            vy: (Math.random() - .5) * 0.15
        });
  }
    function drawBg() {
        ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
        s.x += s.vx; s.y += s.vy;
    if(s.x < 0) s.x = W; if(s.x > W) s.x = 0;
    if(s.y < 0) s.y = H; if(s.y > H) s.y = 0;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(150,180,255,${s.o})`; ctx.fill();
    });
    requestAnimationFrame(drawBg);
  }
    drawBg();
})();

    /* ── MOUSE PARALLAX ON PHOTO ── */
    (function() {
  const scene = document.getElementById('photoScene');
    if (!scene) return;
    let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
  window.addEventListener('mousemove', e => {
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    targetX = (e.clientY - cy) / cy * -8;
    targetY = (e.clientX - cx) / cx * 8;
  }, {passive: true });
    function animate() {
        tiltX += (targetX - tiltX) * 0.07;
    tiltY += (targetY - tiltY) * 0.07;
    scene.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    requestAnimationFrame(animate);
  }
    animate();

    const photo = document.getElementById('heroPhoto');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight && photo) {
        photo.style.transform = `translateY(${scrolled * 0.18}px)`;
    }
  }, {passive: true });
})();

    /* ── EMAILJS CONFIG ── */
    const EMAILJS_CONFIG = {
        serviceId:  'service_kc1va0m',
        templateId: 'template_b1366mn',
        publicKey:  'eXO70aFJsZ9-1C9fv'
    };
    if (window.emailjs) { emailjs.init(EMAILJS_CONFIG.publicKey); }

    /* ── FORM SUBMIT (EmailJS) ── */
    function handleSubmit(e) {
        if (e && e.preventDefault) e.preventDefault();
        const form = document.getElementById('contactForm');
        const btn = form.querySelector('.f-btn');
        const orig = btn.textContent;

        const firstName = form.firstName.value.trim();
        const lastName  = form.lastName.value.trim();
        const email     = form.email.value.trim();
        const service   = form.service.value;
        const msg       = form.message.value.trim();

        if (!firstName || !email || !msg) {
            btn.textContent = 'Fill required fields';
            btn.style.background = '#f59e0b';
            setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 2500);
            return false;
        }

        btn.textContent = 'Sending...'; btn.disabled = true; btn.style.background = '';

        const templateParams = {
            name: (firstName + ' ' + lastName).trim(),
            email: email,
            message: service ? ('Service: ' + service + '\n\n' + msg) : msg
        };

        if (!window.emailjs) {
            btn.textContent = 'EmailJS not loaded'; btn.style.background = '#ef4444';
            setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 3000);
            return false;
        }

        emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)
            .then(() => {
                btn.textContent = '✓ Message Sent!'; btn.style.background = '#10b981';
                form.reset();
                setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 3500);
            })
            .catch((err) => {
                console.error('EmailJS error:', err);
                btn.textContent = '✗ Failed — Try Again'; btn.style.background = '#ef4444';
                setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; }, 3500);
            });

        return false;
    }

    /* ── ACTIVE NAV ── */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
        let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
  navLinks.forEach(a => {a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--text)' : ''; });
}, {passive: true });