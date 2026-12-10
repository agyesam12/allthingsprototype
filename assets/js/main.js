/* =========================================================
   ALL THINGS YOU — Template scripts
   No dependencies. Progressive enhancement: the page works without JS.
   ========================================================= */

(() => {
  'use strict';

  // ---- Business config (edit here) ----
  const CONFIG = {
    whatsappNumber: '233550298191', // international format, no "+" or leading 0
    businessName: 'ALL THINGS YOU',
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky header state ---------- */
  const header = document.querySelector('[data-header]');
  // Header is transparent over the banner until it sticks (after the top bar scrolls away)
  const topbar = document.querySelector('.topbar');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > (topbar?.offsetHeight || 0) + 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('main-nav');
  const toggleLabel = toggle?.querySelector('.visually-hidden');

  const setNav = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    header?.classList.toggle('is-menu-open', open);
    if (toggleLabel) toggleLabel.textContent = open ? 'Close menu' : 'Open menu';
  };

  toggle?.addEventListener('click', () => {
    setNav(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setNav(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
      setNav(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!nav?.classList.contains('is-open')) return;
    if (!nav.contains(e.target) && !toggle.contains(e.target)) setNav(false);
  });

  // Reset menu state when resizing up to desktop
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (mq) => {
    if (mq.matches) setNav(false);
  });

  /* ---------- Background sliders (home hero + page banners) ----------
     Markup: [data-slider] > [data-slide]*, optional [data-slider-dot], [data-slider-prev],
     [data-slider-next], [data-slider-toggle]. Interval from data-interval (ms).
     Accessibility: pause button (WCAG 2.2.2), pauses on hover/focus, keyboard arrows,
     hidden slides are inert, no autoplay when the user prefers reduced motion. */
  const initSlider = (root) => {
    const slides = [...root.querySelectorAll('[data-slide]')];
    if (slides.length < 2) return;

    const dots = [...root.querySelectorAll('[data-slider-dot]')];
    const track = root.querySelector('[data-slider-track]');
    const toggleBtn = root.querySelector('[data-slider-toggle]');
    const interval = Number(root.dataset.interval) || 6000;
    root.style.setProperty('--interval', `${interval}ms`);

    let current = 0;
    let timer = null;
    let playing = !prefersReducedMotion;   // user's choice (pause button)
    let held = false;                       // temporary hold (hover / focus / hidden tab)

    const show = (index, fromUser = false) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        if (slide.matches('[role="group"]')) {
          slide.toggleAttribute('inert', !active);
          slide.setAttribute('aria-hidden', String(!active));
        }
      });
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.remove('is-active');
        if (active) {
          void dot.offsetWidth;            // restart the progress-bar animation
          dot.classList.add('is-active');
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
      // Announce slide changes only when the user caused them
      if (track && track.hasAttribute('aria-live')) track.setAttribute('aria-live', fromUser ? 'polite' : 'off');
      if (fromUser) restart();
    };

    const stop = () => { clearInterval(timer); timer = null; };
    const restart = () => {
      stop();
      if (playing && !held) timer = setInterval(() => show(current + 1), interval);
    };

    const setPlaying = (value) => {
      playing = value;
      root.classList.toggle('is-paused', !playing);
      if (toggleBtn) toggleBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      if (playing) show(current); // restart progress bar from zero
      restart();
    };

    const setHeld = (value) => {
      held = value;
      root.classList.toggle('is-held', held);
      restart();
    };

    root.querySelector('[data-slider-prev]')?.addEventListener('click', () => show(current - 1, true));
    root.querySelector('[data-slider-next]')?.addEventListener('click', () => show(current + 1, true));
    dots.forEach((dot) => dot.addEventListener('click', () => show(Number(dot.dataset.sliderDot), true)));
    toggleBtn?.addEventListener('click', () => setPlaying(!playing));

    // Hold while the pointer or keyboard focus is inside (only for interactive sliders)
    if (dots.length) {
      root.addEventListener('mouseenter', () => setHeld(true));
      root.addEventListener('mouseleave', () => setHeld(false));
      root.addEventListener('focusin', () => setHeld(true));
      root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) setHeld(false); });

      root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') show(current - 1, true);
        if (e.key === 'ArrowRight') show(current + 1, true);
      });

      // Swipe on touch screens
      let startX = null;
      root.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
      root.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1), true);
        startX = null;
      });
    }

    // Don't advance in a background tab or when the slider is off-screen
    document.addEventListener('visibilitychange', () => setHeld(document.hidden));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => setHeld(!entry.isIntersecting)).observe(root);
    }

    setPlaying(playing);
  };

  document.querySelectorAll('[data-slider]').forEach(initSlider);

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    // Stagger siblings within the same list
    revealEls.forEach((el) => {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 80}ms`);
    });
    const revealer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Request form ---------- */
  const form = document.getElementById('request-form');
  const categorySelect = document.getElementById('f-category');
  const status = document.querySelector('[data-form-status]');

  // Links like contact.html?category=beauty pre-select the matching category
  if (categorySelect) {
    const wanted = new URLSearchParams(window.location.search).get('category');
    const option = [...categorySelect.options].find((o) => o.value && o.value === wanted);
    if (option) categorySelect.value = option.value;
  }

  const validators = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    phone: (v) => {
      const digits = v.replace(/\D/g, '');
      if (!digits) return 'Please enter a phone number so we can reach you.';
      if (digits.length < 9 || digits.length > 15) return 'Please check the number. For example: 024 123 4567.';
      return '';
    },
    category: (v) => (v ? '' : 'Please choose a category, or pick "Other".'),
    details: (v) => (v.trim().length >= 5 ? '' : 'Please tell us a little about the item you want.'),
    link: (v) => {
      if (!v.trim()) return '';
      try { new URL(v.trim()); return ''; } catch { return 'This link doesn’t look right. It should start with https://'; }
    },
  };

  const showError = (field, message) => {
    const errorEl = document.getElementById(`${field.id}-err`);
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    if (errorEl) errorEl.textContent = message;
  };

  const validateField = (field) => {
    const rule = validators[field.name];
    if (!rule) return true;
    const message = rule(field.value);
    showError(field, message);
    return !message;
  };

  if (form) {
    // Validate on blur; re-validate live once a field has an error
    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('blur', () => { if (field.value) validateField(field); });
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = '';
      status.classList.remove('is-error');

      const fields = [...form.querySelectorAll('input, select, textarea')].filter((f) => validators[f.name]);
      const invalid = fields.filter((f) => !validateField(f));

      if (invalid.length) {
        status.textContent = invalid.length === 1
          ? 'Please fix the highlighted field.'
          : `Please fix the ${invalid.length} highlighted fields.`;
        status.classList.add('is-error');
        invalid[0].focus();
        return;
      }

      const data = new FormData(form);
      const lines = [
        `Hello ${CONFIG.businessName}, I'd like to make a request.`,
        '',
        `*Name:* ${data.get('name').trim()}`,
        `*Phone:* ${data.get('phone').trim()}`,
        `*Category:* ${categorySelect.selectedOptions[0].text}`,
        `*Item(s):* ${data.get('details').trim()}`,
      ];
      if (data.get('link')?.trim()) lines.push(`*Link:* ${data.get('link').trim()}`);
      if (data.get('budget')?.trim()) lines.push(`*Budget:* ${data.get('budget').trim()}`);
      if (data.get('location')?.trim()) lines.push(`*Location:* ${data.get('location').trim()}`);
      lines.push(`*Receive by:* ${data.get('receive')}`);

      const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url; // popup blocked: open in same tab

      status.textContent = 'WhatsApp is opening with your request. Press send there, and attach any photos.';
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
