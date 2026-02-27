/* main.js – Shared utilities across all pages */

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ===== HAMBURGER MENU =====
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (links) links.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const links = document.getElementById('navLinks');
    if (links) links.classList.remove('open');
  });
});

// ===== MODAL SYSTEM =====
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// ===== SCROLL REVEAL ANIMATION =====
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
}
initReveal();

// ===== COUNTDOWN TIMERS =====
function initCountdowns() {
  const timers = document.querySelectorAll('.countdown[data-seconds]');
  timers.forEach(timer => {
    let seconds = parseInt(timer.dataset.seconds);
    
    const update = () => {
      if (seconds <= 0) {
        timer.textContent = '00:00:00';
        timer.style.color = '#ccc';
        // Auto-hide parent card
        const card = timer.closest('.deal-card, .rescue-card');
        if (card) {
          card.style.opacity = '0.4';
          card.style.pointerEvents = 'none';
          const badge = card.querySelector('.badge');
          if (badge) badge.textContent = 'EXPIRED';
        }
        return;
      }
      seconds--;
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = seconds % 60;
      timer.textContent =
        String(h).padStart(2, '0') + ':' +
        String(m).padStart(2, '0') + ':' +
        String(s).padStart(2, '0');

      // Urgent pulse if < 15 min
      if (seconds < 900) {
        timer.style.color = 'var(--orange)';
        timer.style.animation = 'urgentPulse 1.2s ease-in-out infinite';
      }
    };
    update();
    setInterval(update, 1000);
  });
}
initCountdowns();

// ===== LIKE BUTTON =====
function toggleLike(btn) {
  const countEl = btn.querySelector('.like-count');
  const current = parseInt(countEl.textContent);
  if (btn.classList.toggle('liked')) {
    countEl.textContent = current + 1;
    btn.querySelector('.heart') && (btn.querySelector('.heart').textContent = '❤️');
  } else {
    countEl.textContent = current - 1;
  }
  // Pop animation
  btn.style.transform = 'scale(1.25)';
  setTimeout(() => btn.style.transform = '', 250);
}

// ===== UPLOAD PREVIEW HELPER ===== 
function triggerUpload(inputId) {
  document.getElementById(inputId)?.click();
}

function previewImg(input, previewId, zoneId) {
  const file = input.files[0];
  if (!file) return;
  const zone = document.getElementById(zoneId);
  const reader = new FileReader();
  reader.onload = (e) => {
    zone.style.backgroundImage = `url('${e.target.result}')`;
    zone.style.backgroundSize = 'cover';
    zone.style.backgroundPosition = 'center';
    zone.classList.add('has-image');
    const placeholder = document.getElementById(previewId);
    if (placeholder) placeholder.style.opacity = '0';
  };
  reader.readAsDataURL(file);
}
