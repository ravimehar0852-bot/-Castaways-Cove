/* =============================================
   Castaways Cove — script.js
   Handles: SPA navigation, tabs, gallery filter,
   mobile menu, scroll reveal, contact form
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVIGATION ──────────────────────────────
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  function showPage(targetId) {
    pages.forEach(p => p.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));

    const targetPage = document.getElementById(targetId);
    if (targetPage) {
      targetPage.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      triggerReveal();
    }

    navLinks.forEach(l => {
      const href = l.getAttribute('href');
      if (href === `#${targetId}`) l.classList.add('active');
    });

    navLinksContainer.classList.remove('open');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.slice(1);
        showPage(targetId);
      }
    });
  });

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    navLinksContainer.classList.toggle('open');
  });

  // ── MENU TABS ────────────────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById(`tab-${tab}`);
      if (target) {
        target.classList.add('active');
        target.style.animation = 'none';
        requestAnimationFrame(() => {
          target.style.animation = 'fadeUp 0.4s ease';
        });
      }
    });
  });

  // ── GALLERY FILTER ───────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.g-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeUp 0.4s ease';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ── SCROLL REVEAL ────────────────────────────
  function triggerReveal() {
    setTimeout(() => {
      const reveals = document.querySelectorAll('.page.active .reveal');
      reveals.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('visible');
        }, i * 120);
      });
    }, 100);
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  // ── CONTACT FORM ─────────────────────────────
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        contactForm.querySelectorAll('input, select, textarea').forEach(el => el.value = '');
        btn.textContent = 'Send Message 🌺';
        btn.disabled = false;
        formSuccess.style.display = 'block';
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
      }, 1200);
    });
  }

  // ── INIT ─────────────────────────────────────
  showPage('home');

  // Stagger cards on load
  setTimeout(() => {
    document.querySelectorAll('.card').forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.1}s`;
      card.classList.add('visible');
    });
  }, 400);

});
