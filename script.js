/* =============================================
   BIRTHDAY WEBSITE — SCRIPT.JS
============================================= */

// ── CONFIGURATION ──────────────────────────
// ✏️ SET HER BIRTHDAY DATE HERE  (Month is 0-indexed: Jan=0, Dec=11)
const BIRTHDAY = new Date(new Date().getFullYear(), 5, 15); // Example: June 15
// If her birthday has already passed this year, target next year
if (BIRTHDAY < new Date()) BIRTHDAY.setFullYear(BIRTHDAY.getFullYear() + 1);


// ── PETAL RAIN ON HERO ─────────────────────
(function spawnPetals() {
  const container = document.getElementById('heroPetals');
  if (!container) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (4 + Math.random() * 6) + 's';
    p.style.animationDelay = (Math.random() * 8) + 's';
    p.style.width  = (8 + Math.random() * 10) + 'px';
    p.style.height = (12 + Math.random() * 14) + 'px';
    p.style.opacity = 0.5 + Math.random() * 0.5;
    container.appendChild(p);
  }
})();


// ── SMOOTH SCROLL WHEN HERO BUTTON CLICKED ─
function startJourney(e) {
  e.preventDefault();
  const target = document.getElementById('childhood');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}


// ── SCROLL-REVEAL OBSERVER ─────────────────
(function setupReveal() {
  const items = document.querySelectorAll('.reveal-img');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal-img')];
        const delay = siblings.indexOf(entry.target) * 120;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
})();


// ── LIGHTBOX ───────────────────────────────
function openLightbox(src) {
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});


// ── FLIP CARDS ─────────────────────────────
function flipCard(card) {
  card.classList.toggle('flipped');
}


// ── COUNTDOWN TIMER ────────────────────────
function updateCountdown() {
  const now  = new Date();
  const diff = BIRTHDAY - now;

  if (diff <= 0) {
    // It's her birthday! 🎉
    showCelebration();
    return;
  }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('days').textContent    = String(days).padStart(2, '0');
  document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ── CELEBRATION MODE ───────────────────────
function showCelebration() {
  document.getElementById('countdownContent').classList.add('hidden');
  const cel = document.getElementById('celebrationContent');
  cel.classList.remove('hidden');

  // Hearts row
  const hearts = ['❤️','💕','💖','💗','🌸','✨','🎊','🎂'];
  document.getElementById('celebrationHearts').textContent = hearts.join(' ');

  startConfetti();
}


// ── CONFETTI ───────────────────────────────
function startConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx    = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const COLORS = ['#E8556A','#F4A7B2','#F9E8D0','#C9994A','#FFFFFF','#9B5DE5','#00BBF9'];
  const pieces = [];

  for (let i = 0; i < 180; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: 8 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.12,
      vy: 1.8 + Math.random() * 3.5,
      vx: (Math.random() - 0.5) * 2.5,
      opacity: 0.75 + Math.random() * 0.25,
    });
  }

  let running = true;

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();

      p.x   += p.vx;
      p.y   += p.vy;
      p.rot += p.rotSpeed;

      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();

  // Stop after 12 seconds — leave a few stragglers for atmosphere
  setTimeout(() => { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }, 12000);

  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}


// ── BIRTHDAY CHECK ON LOAD ─────────────────
// If today IS her birthday (same month+day), show celebration immediately
(function checkToday() {
  const now = new Date();
  const bd  = new Date(now.getFullYear(), BIRTHDAY.getMonth(), BIRTHDAY.getDate());
  if (
    now.getDate()  === bd.getDate() &&
    now.getMonth() === bd.getMonth()
  ) {
    showCelebration();
  }
})();
