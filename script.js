/* =====================================================
   ANI VAKNIN · interactivity
   - Scroll progress
   - Reveal-on-scroll
   - Sticky nav state
   - Mobile drawer
   - 3D tilt on hero card stack
   - FAQ accordion (single-open)
   - Smooth in-page scrolling
   - Footer year
   - Respects prefers-reduced-motion
   ===================================================== */

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Scroll progress + nav state ---------- */
  const nav = $('#nav');
  const progressBar = $('.scroll-progress span');

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (scrolled / max) * 100 : 0;
        if (progressBar) progressBar.style.width = pct + '%';
        if (nav) nav.classList.toggle('is-scrolled', scrolled > 8);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll (Intersection Observer) ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Mobile menu ---------- */
  const toggle = $('.nav__toggle');
  const drawer = $('#mobile-menu');
  if (toggle && drawer) {
    const close = () => {
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    const open = () => {
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      drawer.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };
    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.contains('is-open');
      isOpen ? close() : open();
    });
    // Close on link click
    $$('a', drawer).forEach(a => a.addEventListener('click', close));
    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900) close();
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#' || id === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        return;
      }
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const navH = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
        window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });

  /* ---------- 3D tilt on card-stack ---------- */
  const tiltEl = $('[data-tilt]');
  if (tiltEl && !reduced && window.matchMedia('(hover: hover)').matches) {
    const stack = tiltEl;
    let raf = null;
    const handleMove = (e) => {
      const r = stack.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        stack.style.transform = `rotateY(${x * -10}deg) rotateX(${y * 10}deg)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      stack.style.transform = '';
    };
    const wrapper = stack.parentElement;
    wrapper.addEventListener('mousemove', handleMove);
    wrapper.addEventListener('mouseleave', reset);
  }

  /* ---------- FAQ: single-open behavior ---------- */
  const faqs = $$('.faq__item');
  faqs.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqs.forEach(other => {
          if (other !== item && other.open) other.open = false;
        });
      }
    });
  });

  /* ---------- Subtle parallax on hero blobs ---------- */
  if (!reduced) {
    const blobs = $$('.hero__blob');
    if (blobs.length) {
      window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y > window.innerHeight) return;
        blobs.forEach((b, i) => {
          const factor = i % 2 === 0 ? 0.15 : -0.1;
          b.style.translate = `0 ${y * factor}px`;
        });
      }, { passive: true });
    }
  }

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['#about', '#services', '#process', '#results', '#faq', '#contact']
    .map(id => document.querySelector(id))
    .filter(Boolean);
  const navLinks = $$('.nav__menu a');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const setActive = (id) => {
      navLinks.forEach(l => {
        const isMatch = l.getAttribute('href') === id;
        l.style.color = isMatch ? 'var(--wine)' : '';
      });
    };
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive('#' + entry.target.id);
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(s => navIO.observe(s));
  }

})();
