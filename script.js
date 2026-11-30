// Daulix v5 — motion and interactions. See DESIGN.md.
(() => {
  const EMAIL = 'gurshaandaula810@gmail.com';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const live = document.createElement('span');
  live.className = 'visually-hidden';
  live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  const announce = (msg) => { live.textContent = ''; requestAnimationFrame(() => { live.textContent = msg; }); };

  /* ── Clock: the visitor's local time ── */
  const clocks = $$('[data-clock]');
  const tick = () => {
    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    clocks.forEach((c) => { c.textContent = t; });
  };
  tick();
  setInterval(tick, 15000);

  /* ── Fit wordmarks to the full width ── */
  const fit = (el, target) => {
    if (!el) return;
    el.style.fontSize = '100px';
    const w = el.scrollWidth;
    const avail = target.clientWidth - parseFloat(getComputedStyle(target).paddingLeft) - parseFloat(getComputedStyle(target).paddingRight);
    if (w > 0) el.style.fontSize = `${Math.floor((100 * avail) / w * 0.995)}px`;
  };
  const heroWord = $('#hero-word');
  const footerWord = $('#footer-word');
  const fitAll = () => {
    if (heroWord) { heroWord.style.display = 'inline-flex'; heroWord.style.width = 'auto'; fit(heroWord, heroWord.parentElement); heroWord.style.display = ''; heroWord.style.width = ''; }
    fit(footerWord, footerWord?.parentElement);
  };
  const refit = () => requestAnimationFrame(fitAll);
  document.fonts?.ready.then(refit);
  window.addEventListener('resize', refit);
  refit();

  /* ── Loader: letters assemble, counter runs, then wipes up ── */
  const finishLoader = () => {
    if (!root.classList.contains('is-loading') || root.classList.contains('is-done')) return;
    root.classList.add('is-done');
    try { sessionStorage.setItem('daulix-seen', '1'); } catch (e) {}
    setTimeout(() => { root.classList.remove('is-loading', 'is-done'); }, 850);
  };
  if (root.classList.contains('is-loading')) {
    const letters = $$('.loader-word span');
    const count = $('#loader-count');
    const start = performance.now();
    const DURATION = 1500;
    const step = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      count.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      letters.forEach((l, i) => { if (eased > (i + 1) / (letters.length + 1)) l.classList.add('on'); });
      if (p < 1) requestAnimationFrame(step); else setTimeout(finishLoader, 250);
    };
    requestAnimationFrame(step);
    ['click', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, finishLoader, { once: true, passive: true }));
    setTimeout(finishLoader, 4000); // never block longer than this
  }

  /* ── Header: mark the section in view ── */
  const navLinks = new Map($$('.h-nav a').map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = navLinks.get(e.target.id);
        if (!link) return;
        if (e.isIntersecting) { navLinks.forEach((l) => l.removeAttribute('aria-current')); link.setAttribute('aria-current', 'true'); }
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ── One-shot "in view" classes: pills open, arrow draws, numbers count, items rise ── */
  $$('.problem-list li, .num-list li, .card, .steps li, .statement-foot, .services-head > *').forEach((el, i, all) => {
    el.setAttribute('data-reveal', '');
    const siblings = [...el.parentElement.children];
    el.style.setProperty('--i', siblings.indexOf(el) % 6);
  });

  const countUp = (el) => {
    const target = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = target; return; }
    const from = 0;
    const start = performance.now();
    const run = (now) => {
      const p = Math.min(1, (now - start) / 900);
      el.textContent = Math.round(from - (from - target) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  };

  const inView = (el) => {
    el.classList.add('is-in');
    if (el.matches('.num')) countUp(el);
  };
  const watched = [...$$('[data-reveal]'), $('.statement'), $('.process'), ...$$('.num[data-count]')].filter(Boolean);
  if (reduceMotion || !('IntersectionObserver' in window)) {
    watched.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { inView(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    watched.forEach((el) => io.observe(el));
    document.addEventListener('focusin', (e) => {
      const el = e.target.closest('[data-reveal]');
      if (el) el.classList.add('is-in');
    });
    // Safety net
    window.addEventListener('load', () => setTimeout(() => {
      watched.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) inView(el); });
    }, 2500));
  }

  /* ── Hero letters: parallax at different speeds ── */
  if (!reduceMotion && heroWord) {
    const spans = $$('span', heroWord);
    const speeds = [0.18, 0.32, 0.12, 0.38, 0.22, 0.28];
    let ticking = false;
    const move = () => {
      const y = Math.min(window.scrollY, innerHeight * 1.2);
      spans.forEach((s, i) => { s.style.transform = `translate3d(0, ${-(y * speeds[i]).toFixed(1)}px, 0)`; });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  /* ── Signal field: generative lines drawn on canvas ── */
  const canvas = $('#field');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, running = false, t0 = performance.now();
    const LINES = 34;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const draw = (now) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const gap = h / (LINES + 1);
      const highlight = Math.floor(LINES * 0.62);
      for (let i = 1; i <= LINES; i++) {
        const base = i * gap;
        const amp = gap * (0.6 + 2.4 * Math.pow(Math.sin((i / LINES) * Math.PI), 2));
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const nx = x / w;
          const y = base
            + Math.sin(nx * 6.2 + t * 0.35 + i * 0.32) * amp * 0.5
            + Math.sin(nx * 15.7 - t * 0.6 + i * 0.11) * amp * 0.14
            + Math.exp(-Math.pow((nx - 0.68) * 5, 2)) * -amp * 1.4 * Math.sin(t * 0.4 + i * 0.2);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        if (i === highlight) { ctx.strokeStyle = 'rgba(61, 214, 140, .9)'; ctx.lineWidth = 1.6; }
        else { ctx.strokeStyle = `rgba(234, 230, 222, ${0.07 + 0.16 * Math.sin((i / LINES) * Math.PI)})`; ctx.lineWidth = 1; }
        ctx.stroke();
      }
    };
    const loop = (now) => { if (!running) return; draw(now); requestAnimationFrame(loop); };
    resize();
    window.addEventListener('resize', resize);
    if (!reduceMotion && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => {
        const was = running; running = e.isIntersecting;
        if (running && !was) requestAnimationFrame(loop);
      }).observe(canvas);
    }
  }

  /* ── Copy email: idle → copied (2s) → idle; failure → select + hint ── */
  const copyBtn = $('#copy-email');
  const copyError = $('#copy-error');
  const addressEl = $('#email-address');
  let copyTimer;
  copyBtn?.addEventListener('click', async () => {
    clearTimeout(copyTimer);
    copyError.hidden = true;
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.dataset.state = 'copied';
      announce('Email address copied');
      copyTimer = setTimeout(() => { copyBtn.dataset.state = 'idle'; }, 2000);
    } catch {
      copyBtn.dataset.state = 'idle';
      const range = document.createRange();
      range.selectNodeContents(addressEl);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      copyError.hidden = false;
    }
  });

  /* ── Project starter: chips → summary → prefilled email ── */
  const form = $('#starter');
  const summary = $('#starter-summary');
  const read = () => ({
    needs: $$('input[name="need"]:checked', form).map((i) => i.value),
    when: $('input[name="when"]:checked', form)?.value || '',
  });
  const renderSummary = () => {
    const { needs, when } = read();
    summary.replaceChildren();
    if (!needs.length && !when) { summary.textContent = "Nothing picked yet. That's fine: you can explain everything in the email."; return; }
    summary.append('Your email will mention ');
    const parts = [];
    if (needs.length) parts.push(needs.join(', '));
    if (when) parts.push(when.charAt(0).toLowerCase() + when.slice(1));
    parts.forEach((text, i) => {
      if (i) summary.append(' · ');
      const s = document.createElement('strong'); s.textContent = text; summary.append(s);
    });
    summary.append('.');
  };
  form.addEventListener('change', renderSummary);
  const whenInputs = $$('input[name="when"]', form);
  whenInputs.forEach((r) => r.addEventListener('click', () => {
    if (r.dataset.was === 'true') { r.checked = false; renderSummary(); }
    whenInputs.forEach((x) => { x.dataset.was = String(x.checked); });
  }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { needs, when } = read();
    const subject = needs.length ? `Project enquiry: ${needs.join(', ')}` : 'Project enquiry';
    const lines = ['Hi Daulix,', ''];
    if (needs.length) lines.push(`I'd like help with: ${needs.join(', ')}.`);
    if (when) lines.push(`Timeline: ${when}.`);
    if (needs.length || when) lines.push('');
    lines.push('A bit about my business and what I need:', '', '');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  });
})();
