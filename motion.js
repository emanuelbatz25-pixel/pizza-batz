/**
 * Pizza Batz — Artisan Motion Engine (60 FPS GPU)
 * - Pre-rendered offscreen ember sprites (0 shadowBlur) with true cancelAnimationFrame
 * - rAF-throttled warm cursor spotlight on fine pointers
 * - GSAP matchMedia choreography with reduced-motion respect
 */
(() => {
  'use strict';

  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isExplicitReduced = () => document.documentElement.dataset.motion === 'reduced';

  // =========================================================================
  // 1. Warm Scroll Progress Bar
  // =========================================================================
  const progressBar = document.querySelector('.pizza-scroll-progress');
  let progressTicking = false;
  const syncProgress = () => {
    progressTicking = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (progressBar) progressBar.style.setProperty('--pizza-progress', ratio.toFixed(4));
  };
  window.addEventListener('scroll', () => {
    if (!progressTicking) {
      progressTicking = true;
      requestAnimationFrame(syncProgress);
    }
  }, { passive: true });
  syncProgress();

  // =========================================================================
  // 2. Stone-Oven Rising Embers Canvas (Pre-rendered sprites, 0 shadowBlur)
  // =========================================================================
  const canvas = document.getElementById('ember-canvas');
  const hero = document.querySelector('.hero');

  if (canvas && hero) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let embers = [];
    let isHeroVisible = true;
    let rafId = null;

    // Pre-render 2 offscreen 24x24 radial-gradient ember sprites once (0 shadowBlur cost)
    const createEmberSprite = (rgb) => {
      const off = document.createElement('canvas');
      off.width = 24;
      off.height = 24;
      const octx = off.getContext('2d');
      const grad = octx.createRadialGradient(12, 12, 1, 12, 12, 11);
      grad.addColorStop(0, `rgba(255, 245, 220, 1)`);
      grad.addColorStop(0.32, `rgba(${rgb}, 0.92)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, 24, 24);
      return off;
    };

    const sprites = [
      createEmberSprite('255, 190, 85'),
      createEmberSprite('255, 116, 67')
    ];

    const createEmber = (randomY = false) => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + Math.random() * 40,
      size: Math.random() * 9 + 5,
      vy: -(Math.random() * 0.62 + 0.25),
      vx: (Math.random() - 0.5) * 0.32,
      wobble: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.55 + 0.32,
      sprite: sprites[Math.random() > 0.42 ? 0 : 1]
    });

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 18 : 34;
      embers = Array.from({ length: count }, () => createEmber(true));
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tickEmbers = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.wobble += 0.024;
        e.y += e.vy;
        e.x += e.vx + Math.sin(e.wobble) * 0.24;

        const lifeRatio = Math.max(0, Math.min(1, e.y / h));
        ctx.globalAlpha = Math.sin(lifeRatio * Math.PI) * e.alpha;
        const half = e.size * 0.5;
        ctx.drawImage(e.sprite, e.x - half, e.y - half, e.size, e.size);

        if (e.y < -16 || e.x < -20 || e.x > w + 20) {
          embers[i] = createEmber(false);
        }
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tickEmbers);
    };

    const syncLoopState = () => {
      const shouldRun = isHeroVisible && !document.hidden && !isExplicitReduced();
      if (shouldRun && rafId === null) {
        rafId = requestAnimationFrame(tickEmbers);
      } else if (!shouldRun) {
        stopLoop();
        if (isExplicitReduced()) {
          ctx.clearRect(0, 0, w, h);
        }
      }
    };

    resize();
    new ResizeObserver(resize).observe(hero);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
        syncLoopState();
      }).observe(hero);
    }

    document.addEventListener('visibilitychange', syncLoopState);
    syncLoopState();
  }

  // =========================================================================
  // 3. rAF-Throttled Warm Cursor Spotlight (Fine pointers only)
  // =========================================================================
  if (hasFinePointer) {
    let pendingEvent = null;
    let pointerRaf = null;

    const flushSpotlight = () => {
      pointerRaf = null;
      if (!pendingEvent) return;
      const e = pendingEvent;
      pendingEvent = null;
      const card = e.target.closest?.('.benefit-card, .menu-card, .location-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', (e) => {
      pendingEvent = e;
      if (pointerRaf === null) {
        pointerRaf = requestAnimationFrame(flushSpotlight);
      }
    }, { passive: true });
  }

  // =========================================================================
  // 4. GSAP + ScrollTrigger Choreography (matchMedia & reduced-motion safe)
  // =========================================================================
  const initGsap = () => {
    if (typeof window.gsap === 'undefined' || isExplicitReduced()) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // Hero entrance timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform' } });
    tl.from('.hero-badge', { y: 16, opacity: 0, duration: 0.5 })
      .from('.hero-title', { y: 24, opacity: 0, duration: 0.68 }, '-=0.3')
      .from('.hero-subtitle', { y: 18, opacity: 0, duration: 0.56 }, '-=0.4')
      .from('.hero-ctas .btn', { y: 16, opacity: 0, stagger: 0.09, duration: 0.48 }, '-=0.32')
      .from('.hero-meta-item', { y: 16, opacity: 0, stagger: 0.08, duration: 0.46 }, '-=0.26');

    if (!window.ScrollTrigger) return;

    gsap.from('.benefit-card', {
      y: 28,
      scale: 0.97,
      opacity: 0,
      stagger: 0.1,
      duration: 0.62,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.benefits-grid', start: 'top 88%', once: true }
    });

    gsap.from('#menu .section-eyebrow, #menu .section-title, #menu .section-lead, #menu .tablist', {
      y: 20,
      opacity: 0,
      stagger: 0.08,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '#menu', start: 'top 86%', once: true }
    });

    gsap.from('#pizzas-grid .menu-card', {
      y: 26,
      opacity: 0,
      stagger: 0.05,
      duration: 0.52,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '#pizzas-grid', start: 'top 88%', once: true }
    });

    gsap.from('.cross-sell-banner', {
      y: 18,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.cross-sell-banner', start: 'top 90%', once: true }
    });

    // Animate cards on tab switch & cooking mode switch + refresh ScrollTrigger
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPanel = btn.dataset.tab === 'empanadas' ? '#empanadas-grid' : '#pizzas-grid';
        requestAnimationFrame(() => {
          gsap.fromTo(
            `${targetPanel} .menu-card`,
            { y: 18, scale: 0.98, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              stagger: 0.05,
              duration: 0.4,
              ease: 'power2.out',
              clearProps: 'transform',
              overwrite: true
            }
          );
          setTimeout(() => window.ScrollTrigger && window.ScrollTrigger.refresh(), 120);
        });
      });
    });

    document.querySelectorAll('.cooking-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        requestAnimationFrame(() => {
          gsap.fromTo(
            '#empanadas-grid .menu-card',
            { y: 10, opacity: 0.45 },
            { y: 0, opacity: 1, stagger: 0.05, duration: 0.3, ease: 'power2.out', clearProps: 'transform', overwrite: true }
          );
        });
      });
    });

    gsap.from('#como-pedir .section-eyebrow, #como-pedir .section-title, #como-pedir .section-lead', {
      y: 18,
      opacity: 0,
      stagger: 0.08,
      duration: 0.52,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '#como-pedir', start: 'top 86%', once: true }
    });

    gsap.from('.step-item', {
      x: -24,
      opacity: 0,
      stagger: 0.12,
      duration: 0.6,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.steps-list', start: 'top 86%', once: true }
    });

    gsap.from('.oven-frame', {
      y: 26,
      scale: 0.96,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.how-visual', start: 'top 86%', once: true }
    });

    gsap.from('#ubicacion .section-eyebrow, #ubicacion .section-title, #ubicacion .section-lead', {
      y: 18,
      opacity: 0,
      stagger: 0.08,
      duration: 0.52,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '#ubicacion', start: 'top 86%', once: true }
    });

    gsap.from('.location-card, .map-card', {
      y: 26,
      opacity: 0,
      stagger: 0.12,
      duration: 0.66,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: '.location-grid', start: 'top 86%', once: true }
    });

    if (window.innerWidth >= 900) {
      gsap.to('.oven-frame', {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: '#como-pedir',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }
  };

  initGsap();

  // =========================================================================
  // 5. Universal Sliding GPU Pills (.tablist, .cooking-selector, .mixta-half-tabs, .segmented-control)
  // =========================================================================
  const attachSlidingPill = (containerSelector, activeAttr) => {
    const containers = document.querySelectorAll(containerSelector);
    containers.forEach((container) => {
      const pill = document.createElement('span');
      pill.className = 'sliding-pill';
      pill.setAttribute('aria-hidden', 'true');
      container.prepend(pill);

      const sync = () => {
        const activeBtn = container.querySelector(`button[${activeAttr}="true"]`);
        if (!activeBtn || activeBtn.offsetWidth === 0) return;
        container.classList.add('has-sliding-pill');
        pill.style.inlineSize = `${activeBtn.offsetWidth}px`;
        pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
      };

      container.addEventListener('click', () => requestAnimationFrame(sync));
      const obs = new MutationObserver(() => requestAnimationFrame(sync));
      obs.observe(container, { attributes: true, subtree: true, attributeFilter: [activeAttr] });
      if ('ResizeObserver' in window) {
        new ResizeObserver(() => requestAnimationFrame(sync)).observe(container);
      }
      requestAnimationFrame(sync);
    });
  };

  attachSlidingPill('.tablist', 'aria-selected');
  attachSlidingPill('.cooking-selector', 'aria-checked');
  attachSlidingPill('.mixta-half-tabs', 'aria-selected');
  attachSlidingPill('.segmented-control', 'aria-checked');

  // =========================================================================
  // 6. Desktop ScrollSpy + Circular Scroll-to-Top Ring
  // =========================================================================
  const navLinks = [...document.querySelectorAll('.main-nav .nav-link[href^="#"]')];
  const spyTargets = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  if (spyTargets.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        spyTargets.forEach(({ link, el }) => {
          link.classList.toggle('is-active', el.id === best.target.id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );
    spyTargets.forEach(({ el }) => spy.observe(el));
  }

  const scrollTopBtn = document.getElementById('pizza-scroll-top');
  const scrollRingFill = document.getElementById('pizza-scroll-ring-fill');
  if (scrollTopBtn) {
    const CIRC = 2 * Math.PI * 20;
    let tick = false;
    const syncScrollTop = () => {
      tick = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      const show = window.scrollY >= 400;
      scrollTopBtn.classList.toggle('is-visible', show);
      scrollTopBtn.setAttribute('aria-hidden', show ? 'false' : 'true');
      scrollTopBtn.tabIndex = show ? 0 : -1;
      if (scrollRingFill) {
        scrollRingFill.style.strokeDashoffset = String((CIRC * (1 - ratio)).toFixed(2));
      }
    };
    window.addEventListener('scroll', () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(syncScrollTop);
      }
    }, { passive: true });
    syncScrollTop();
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: isExplicitReduced() ? 'auto' : 'smooth' });
    });
  }
})();
