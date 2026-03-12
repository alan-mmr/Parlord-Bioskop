/* =============================================================
   Parlord Bioskop — Main JavaScript
   Handles: navbar scroll, scroll animations, genre filter,
            schedule date picker, time slot selection, and
            smooth interactive behaviors.
   ============================================================= */

'use strict';

/* ------------------------------------------------------------------
   1. NAVBAR — Add .scrolled class on page scroll
   ------------------------------------------------------------------ */
const navbar = document.getElementById('parlordNavbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ------------------------------------------------------------------
   2. SCROLL ANIMATIONS — Reveal elements with .fade-in-up class
      Uses IntersectionObserver for performance
   ------------------------------------------------------------------ */
const fadeElements = document.querySelectorAll('.fade-in-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animations for sibling elements
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

fadeElements.forEach((el) => revealObserver.observe(el));

/* ------------------------------------------------------------------
   3. GENRE FILTER PILLS — Toggle active state
   ------------------------------------------------------------------ */
const genrePills = document.querySelectorAll('.genre-pill');

genrePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    genrePills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

/* ------------------------------------------------------------------
   4. SCHEDULE DATE SELECTOR — Toggle active date button
   ------------------------------------------------------------------ */
const dateBtns = document.querySelectorAll('.schedule-date-btn');

dateBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    dateBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ------------------------------------------------------------------
   5. TIME SLOT SELECTOR — Toggle active time slot per row
   ------------------------------------------------------------------ */
document.querySelectorAll('.schedule-row').forEach((row) => {
  const slots = row.querySelectorAll('.time-slot');
  slots.forEach((slot) => {
    slot.addEventListener('click', () => {
      slots.forEach((s) => s.classList.remove('active'));
      slot.classList.add('active');
    });
  });
});

/* ------------------------------------------------------------------
   6. HERO BACKGROUND — Slow parallax zoom on load
   ------------------------------------------------------------------ */
const heroBgImage = document.querySelector('.hero-bg-image');

if (heroBgImage) {
  // Trigger zoom animation after a short delay for visual effect
  setTimeout(() => {
    heroBgImage.style.transform = 'scale(1)';
  }, 200);
}

/* ------------------------------------------------------------------
   7. SMOOTH ACTIVE NAV LINK — Highlight based on scroll position
   ------------------------------------------------------------------ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link-custom[href^="#"]');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => navObserver.observe(section));

/* ------------------------------------------------------------------
   8. NEWSLETTER FORM — Client-side submission feedback
   ------------------------------------------------------------------ */
const ctaForm = document.getElementById('ctaNewsletterForm');
const ctaInput = document.getElementById('ctaEmailInput');
const ctaBtn = document.getElementById('ctaSubmitBtn');

if (ctaForm) {
  ctaBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = ctaInput.value.trim();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      ctaInput.style.borderColor = '#ff4444';
      ctaInput.placeholder = 'Masukkan email yang valid!';
      setTimeout(() => {
        ctaInput.style.borderColor = '';
        ctaInput.placeholder = 'Masukkan email kamu...';
      }, 2500);
      return;
    }

    // Success state
    ctaBtn.textContent = '✓ Terdaftar!';
    ctaBtn.style.background = '#22c55e';
    ctaInput.value = '';
    ctaInput.placeholder = 'Terima kasih sudah mendaftar!';

    setTimeout(() => {
      ctaBtn.textContent = 'Daftar Sekarang';
      ctaBtn.style.background = '';
      ctaInput.placeholder = 'Masukkan email kamu...';
    }, 3500);
  });
}

/* ------------------------------------------------------------------
   9. TICKER DUPLICATION — Ensure seamless loop by cloning items
   ------------------------------------------------------------------ */
const tickerTrack = document.querySelector('.ticker-track');

if (tickerTrack) {
  // Clone the ticker content for a seamless infinite scroll effect
  const clone = tickerTrack.cloneNode(true);
  tickerTrack.parentElement.appendChild(clone);
}

/* ------------------------------------------------------------------
   10. BOOK TICKET BUTTONS — Modal trigger with film name injection
   ------------------------------------------------------------------ */
const bookingModal = document.getElementById('bookingModal');
const bookingFilmName = document.getElementById('bookingFilmName');

if (bookingModal) {
  bookingModal.addEventListener('show.bs.modal', (event) => {
    const triggerBtn = event.relatedTarget;
    const filmTitle = triggerBtn?.getAttribute('data-film') || 'Film';
    bookingFilmName.textContent = filmTitle;
  });
}
