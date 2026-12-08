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
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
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
