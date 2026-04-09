// 1. Service Card Toggle Logic
const serviceCards = document.querySelectorAll('.srv-card');
serviceCards.forEach(card => {
    card.addEventListener('click', () => {
        serviceCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        card.style.transform = "scale(0.98)";
        setTimeout(() => { card.style.transform = ""; }, 100);
    });
});

// 2. Cursor Logic
const cur = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; 
    my = e.clientY;
    if(cur) {
        cur.style.left = mx + 'px'; 
        cur.style.top = my + 'px';
    }
});

(function animRing() {
    rx += (mx - rx) * 0.1; 
    ry += (my - ry) * 0.1;
    if(ring) {
        ring.style.left = rx + 'px'; 
        ring.style.top = ry + 'px';
    }
    requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cur.style.width = '20px'; cur.style.height = '20px';
        ring.style.width = '60px'; ring.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
        cur.style.width = '12px'; cur.style.height = '12px';
        ring.style.width = '40px'; ring.style.height = '40px';
    });
});

// 3. Navbar and Reveal Logic
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => nav?.classList.toggle('scrolled', window.scrollY > 60));

const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { 
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
        } 
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));

// 4. Cases Slider Logic
const track = document.getElementById('casesTrack');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function updateSlider() {
    if (!track) return;
    const cards = track.querySelectorAll('.case-card');
    if (cards.length === 0) return;

    const cardWidth = cards[0].offsetWidth;
    const gap = 20; 
    const moveDistance = currentIndex * (cardWidth + gap);
    
    track.style.transform = `translateX(-${moveDistance}px)`;
    track.style.transition = "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)";

    // FIX: Force visibility on all slider cards immediately
    cards.forEach(card => {
        card.classList.add('visible');
        card.style.opacity = "1";
        card.style.transform = "none"; // Remove any reveal-left/right offsets
    });

    // Update Dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });

    // Toggle Button States
    if (prevBtn) prevBtn.classList.toggle('active', currentIndex > 0);
    const maxIndex = cards.length - getVisibleCards();
    if (nextBtn) nextBtn.classList.toggle('active', currentIndex < maxIndex);
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        const cards = track.querySelectorAll('.case-card');
        const maxIndex = cards.length - getVisibleCards();
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
    });
});

// 5. Staggered Card Reveals
document.querySelectorAll('.srv-card, .imp-card, .sf-item, .case-card, .member-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.08) + 's';
});

// Initialize
window.addEventListener('resize', updateSlider);
// Small delay ensures the browser has calculated widths before moving the track
setTimeout(updateSlider, 100);