/* =============================================
   SPORTZ — script.js
   ============================================= */

(function () {
  'use strict';

  /* ---- 1. STICKY NAV SHADOW ---- */
  const navbar = document.getElementById('navbar');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ---- 2. MOBILE BURGER MENU ---- */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
    // Animate burger → X
    burger.classList.toggle('active', isOpen);
  });

  // Close menu on nav link click
  navLinks.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      burger.classList.remove('active');
    });
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      burger.classList.remove('active');
    }
  });


  /* ---- 3. SMOOTH SCROLLING (for anchor links) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  /* ---- 4. ACTIVE NAV LINK on scroll ---- */
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav__link');
  const navH     = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;

  function setActiveNav() {
    let current = '';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - navH - 40) {
        current = section.id;
      }
    });
    navItems.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current || (current === '' && href === '#'));
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();


  /* ---- 5. SCROLL REVEAL via IntersectionObserver ---- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger children of grids
          const el = entry.target;
          el.classList.add('visible');

          // If this reveal element contains cards, stagger them
          const cards = el.querySelectorAll(
            '.sport-card, .guide-card, .why-card, .player-card, .feature-item'
          );
          cards.forEach(function (card, i) {
            card.style.transitionDelay = (i * 60) + 'ms';
          });

          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ---- 6. COUNTDOWN TIMER ---- */
  // Target: ICC Men's Cricket World Cup 2024 (next edition)
  const targetDate = new Date('2027-02-01T00:00:00').getTime();

  const cdDays = document.getElementById('cd-days');
  const cdHrs  = document.getElementById('cd-hrs');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown() {
    const now  = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHrs.textContent  = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = pad(days);
    cdHrs.textContent  = pad(hrs);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ---- 7. NEWSLETTER SUBSCRIBE (UX feedback) ---- */
  const newsletterBtn = document.querySelector('.footer__newsletter-btn');
  const newsletterInput = document.querySelector('.footer__newsletter-input');

  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', function () {
      const email = newsletterInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newsletterInput.style.borderColor = '#e74c3c';
        newsletterInput.focus();
        return;
      }
      newsletterInput.style.borderColor = 'var(--green)';
      newsletterBtn.textContent = 'Subscribed ✓';
      newsletterBtn.style.background = 'var(--green-dark)';
      newsletterBtn.disabled = true;
      newsletterInput.value = '';
    });

    newsletterInput.addEventListener('input', function () {
      newsletterInput.style.borderColor = '';
    });
  }


  /* ---- 8. SPORT CARD / GUIDE CARD ripple on click ---- */
  document.querySelectorAll('.sport-card, .guide-card, .why-card, .player-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      // Prevent default only on the card container (not its child links)
      if (e.target.tagName === 'A') return;
      const rect   = card.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top  = (e.clientY - rect.top) + 'px';
      card.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });


  /* ---- 9. HERO STAT NUMBER COUNTER ---- */
  const stats = [
    { el: document.querySelector('.hero__stat:nth-child(1) strong'), target: 500, suffix: '+' },
    { el: document.querySelector('.hero__stat:nth-child(2) strong'), target: 25,  suffix: '+' },
    { el: document.querySelector('.hero__stat:nth-child(3) strong'), target: 10,  suffix: 'K+' },
  ];

  let countersRun = false;

  function runCounters() {
    if (countersRun) return;
    countersRun = true;
    stats.forEach(function (stat) {
      if (!stat.el) return;
      let current = 0;
      const step  = Math.ceil(stat.target / 40);
      const timer = setInterval(function () {
        current += step;
        if (current >= stat.target) {
          current = stat.target;
          clearInterval(timer);
        }
        stat.el.textContent = current + stat.suffix;
      }, 30);
    });
  }

  // Trigger counters when hero stats come into view
  const statsEl = document.querySelector('.hero__stats');
  if (statsEl) {
    const statsObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          runCounters();
          statsObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    statsObserver.observe(statsEl);
  }

})();
