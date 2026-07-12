/**
 * ============================================================
 *  MASFULCROIA — RENDERER
 *  Lee CONTENT (content.js) y construye toda la página.
 *  No tocar este archivo para cambiar textos o datos.
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Helpers ──────────────────────────────────────────────
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  };
  const scrollTo = id => document.getElementById(id)
    ?.scrollIntoView({ behavior: 'smooth' });

  // ── LOGO ─────────────────────────────────────────────────
  // El SVG del logo viene directo de CONTENT.brand.logo_nav / logo_footer.
  // Para cambiar el logo, editá esas claves en content.js.

  // ── NAV ──────────────────────────────────────────────────
  function renderNav() {
    const nav = document.querySelector('nav');

    const logoWrap = el('a', 'logo-link');
    logoWrap.href = '#hero';
    logoWrap.innerHTML = CONTENT.brand.logo_nav;

    const links = el('div', 'nav-links');
    CONTENT.nav.links.forEach(({ label, href }) => {
      const a = el('a', '', label);
      a.href = href;
      links.appendChild(a);
    });

    const cta = el('button', 'btn-nav', CONTENT.nav.cta);
    cta.addEventListener('click', () => scrollTo('contacto'));
    links.appendChild(cta);

    nav.appendChild(logoWrap);
    nav.appendChild(links);
  }

  // ── HERO ─────────────────────────────────────────────────
  function renderHero() {
    const h = CONTENT.hero;
    const section = document.getElementById('hero');

    const canvas = el('canvas');
    canvas.id = 'neural';
    section.appendChild(canvas);

    // Grid de dos columnas
    const inner = el('div', 'hero-inner');

    // — Columna izquierda: texto —
    const content = el('div', 'hero-content');

    const badge = el('div', 'hero-badge', h.badge);
    content.appendChild(badge);

    const title = el('h1');
    const lines = h.headline;
    title.innerHTML =
      `${lines[0]}<br>` +
      `<span class="line-cyan">${lines[1]}</span><br>` +
      `<span class="line-violet">${lines[2]}</span>`;
    content.appendChild(title);
    content.appendChild(el('p', 'hero-sub', h.subheading));

    const ctas = el('div', 'hero-ctas');
    const btnP = el('button', 'btn-primary', h.cta_primary);
    btnP.addEventListener('click', () => scrollTo('servicios'));
    const btnS = el('button', 'btn-secondary', h.cta_secondary);
    btnS.addEventListener('click', () => scrollTo('contacto'));
    ctas.appendChild(btnP);
    ctas.appendChild(btnS);
    content.appendChild(ctas);
    inner.appendChild(content);

    // — Columna derecha: neurona SVG grande animada —
    const visual = el('div', 'hero-visual');
    visual.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-hidden="true">
      <!-- Anillos exteriores -->
      <circle cx="100" cy="100" r="90" fill="none" stroke="#6C3EFF" stroke-width="0.5" opacity="0.1"/>
      <circle cx="100" cy="100" r="70" fill="none" stroke="#6C3EFF" stroke-width="0.5" opacity="0.15"/>
      <circle cx="100" cy="100" r="48" fill="none" stroke="#6C3EFF" stroke-width="0.8" opacity="0.2"/>

      <!-- Conexiones terciarias -->
      <line x1="100" y1="10"  x2="155" y2="30"  stroke="#00E5C3" stroke-width="0.6" opacity="0.3"/>
      <line x1="190" y1="100" x2="170" y2="155" stroke="#6C3EFF" stroke-width="0.6" opacity="0.25"/>
      <line x1="55"  y1="185" x2="20"  y2="155" stroke="#00E5C3" stroke-width="0.6" opacity="0.2"/>
      <line x1="10"  y1="65"  x2="30"  y2="20"  stroke="#6C3EFF" stroke-width="0.6" opacity="0.2"/>

      <!-- Dendritas principales -->
      <line x1="100" y1="70"  x2="100" y2="22"  stroke="#6C3EFF" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
      <line x1="120" y1="82"  x2="160" y2="55"  stroke="#00E5C3" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
      <line x1="128" y1="110" x2="172" y2="138" stroke="#6C3EFF" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>
      <line x1="100" y1="130" x2="100" y2="178" stroke="#00E5C3" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
      <line x1="78"  y1="115" x2="42"  y2="142" stroke="#6C3EFF" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
      <line x1="72"  y1="85"  x2="35"  y2="60"  stroke="#00E5C3" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>

      <!-- Nodos terciarios -->
      <circle cx="155" cy="28"  r="5" fill="#00E5C3" opacity="0.4"/>
      <circle cx="172" cy="158" r="5" fill="#6C3EFF" opacity="0.35"/>
      <circle cx="20"  cy="155" r="4" fill="#00E5C3" opacity="0.3"/>
      <circle cx="28"  cy="18"  r="4" fill="#6C3EFF" opacity="0.3"/>

      <!-- Nodos satélite -->
      <circle cx="100" cy="20"  r="9"  fill="#6C3EFF" opacity="0.75"/>
      <circle cx="163" cy="55"  r="8"  fill="#00E5C3" opacity="0.9"/>
      <circle cx="172" cy="140" r="8"  fill="#6C3EFF" opacity="0.65"/>
      <circle cx="100" cy="180" r="9"  fill="#00E5C3" opacity="0.85"/>
      <circle cx="40"  cy="143" r="7"  fill="#6C3EFF" opacity="0.6"/>
      <circle cx="34"  cy="58"  r="7"  fill="#00E5C3" opacity="0.7"/>

      <!-- Nodo central con glow -->
      <circle cx="100" cy="100" r="22" fill="rgba(108,62,255,0.15)"/>
      <circle cx="100" cy="100" r="16" fill="#6C3EFF" opacity="0.9"/>
      <circle cx="100" cy="100" r="10" fill="#8B5FFF"/>
    </svg>`;
    inner.appendChild(visual);

    section.appendChild(inner);

    // Stats debajo del grid
    const stats = el('div', 'hero-stats');
    h.stats.forEach(({ number, label }) => {
      const wrap = el('div');
      const match = number.match(/^(\d+)([%x+]?)$/i);
      const numEl = el('div', 'stat-num');
      if (match) {
        numEl.innerHTML = `${match[1]}<span class="cyan">${match[2]}</span>`;
      } else {
        numEl.textContent = number;
      }
      wrap.appendChild(numEl);
      wrap.appendChild(el('div', 'stat-label', label));
      stats.appendChild(wrap);
    });
    section.appendChild(stats);

    initNeuralCanvas(canvas);
  }

  // ── NEURAL CANVAS ────────────────────────────────────────
  function initNeuralCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    let nodes = [];

    function resize() {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
      nodes.push({
        x: Math.random() * 1400,
        y: Math.random() * 800,
        vx: (Math.random() - .5) * 0.3,
        vy: (Math.random() - .5) * 0.3,
        r: Math.random() * 2 + 1,
      });
    }

    (function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(108,62,255,0.6)';
        ctx.fill();
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d  = Math.sqrt(dx*dx + dy*dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,229,195,${(1 - d/130) * 0.4})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    })();
  }

  // ── SERVICIOS ────────────────────────────────────────────
  function renderServices() {
    const s = CONTENT.services;
    const section = document.getElementById('servicios');
    section.appendChild(el('div', 'section-label', s.label));
    section.appendChild(el('h2', 'section-title', s.title.replace('\n', '<br>')));
    section.appendChild(el('p', 'section-sub', s.subtitle));

    // Separar por grupo
    const groups = { formacion: [], servicios: [] };
    s.items.forEach(item => {
      const g = item.group || 'servicios';
      if (!groups[g]) groups[g] = [];
      groups[g].push(item);
    });

    const groupMeta = {
      formacion: '🎓 Formación',
      servicios:  '🔧 Servicios para empresas',
    };

    Object.keys(groups).forEach(groupKey => {
      if (!groups[groupKey].length) return;

      const label = el('div', `services-group-label ${groupKey}`, groupMeta[groupKey]);
      section.appendChild(label);

      const grid = el('div', 'services-grid');
      groups[groupKey].forEach(({ icon, title, description, tag }) => {
        const card = el('div', 'service-card');
        card.appendChild(el('div', 'service-icon', icon));
        card.appendChild(el('h3', '', title));
        card.appendChild(el('p', '', description));
        card.appendChild(el('span', 'service-tag', tag));
        grid.appendChild(card);
      });
      section.appendChild(grid);
    });
  }

  // ── CASOS DE USO ─────────────────────────────────────────
  function renderUseCases() {
    const u = CONTENT.usecases;
    const section = document.getElementById('casos');
    section.appendChild(el('div', 'section-label', u.label));
    section.appendChild(el('h2', 'section-title', u.title.replace('\n', '<br>')));

    const grid = el('div', 'casos-grid');

    // Featured
    const featured = el('div', 'caso-card featured');
    featured.appendChild(el('div', 'caso-icon', '★'));
    const featContent = el('div');
    featContent.appendChild(el('h3', '', u.featured.title));
    featContent.appendChild(el('p', '', u.featured.description));
    featured.appendChild(featContent);
    grid.appendChild(featured);

    // Items con icono
    u.items.forEach(({ icon, title, description }) => {
      const card = el('div', 'caso-card');
      card.appendChild(el('div', 'caso-icon', icon || '●'));
      const inner = el('div');
      inner.appendChild(el('h3', '', title));
      inner.appendChild(el('p', '', description));
      card.appendChild(inner);
      grid.appendChild(card);
    });
    section.appendChild(grid);
  }

  // ── PRECIOS ──────────────────────────────────────────────
  function renderPricing() {
    const p = CONTENT.pricing;
    const section = document.getElementById('precios');
    section.appendChild(el('div', 'section-label', p.label));
    section.appendChild(el('h2', 'section-title', p.title.replace('\n', '<br>')));

    const grid = el('div', 'prices-grid');
    p.plans.forEach(({ name, price, period, features, cta, popular }) => {
      const card = el('div', popular ? 'price-card popular' : 'price-card');
      card.appendChild(el('div', 'price-name', name));

      const isCustom = isNaN(parseFloat(price.replace(/[^0-9.]/g, '')));
      const amtEl = el('div', isCustom ? 'price-amount custom' : 'price-amount', price);
      card.appendChild(amtEl);
      card.appendChild(el('div', 'price-period', period));

      const ul = el('ul', 'price-features');
      features.forEach(f => ul.appendChild(el('li', '', f)));
      card.appendChild(ul);

      const btn = el('button', popular ? 'btn-plan popular-cta' : 'btn-plan', cta);
      btn.addEventListener('click', () => scrollTo('contacto'));
      card.appendChild(btn);
      grid.appendChild(card);
    });
    section.appendChild(grid);
  }

  // ── SOBRE NOSOTROS ───────────────────────────────────────
  function renderAbout() {
    const a = CONTENT.about;
    const section = document.getElementById('nosotros');

    const inner = el('div', 'about-inner');

    // Visual animado
    const visual = el('div', 'about-visual');
    const orbit  = el('div', 'orbit');
    orbit.appendChild(el('div', 'orbit-dot'));
    const orbit2 = el('div', 'orbit2');
    orbit2.appendChild(el('div', 'orbit-dot2'));
    visual.appendChild(orbit);
    visual.appendChild(orbit2);
    visual.appendChild(el('div', 'core'));
    inner.appendChild(visual);

    // Texto
    const text = el('div', 'about-text');
    text.appendChild(el('div', 'section-label', a.label));
    text.appendChild(el('h2', 'section-title', a.title.replace('\n', '<br>')));
    a.paragraphs.forEach(p => text.appendChild(el('p', '', p)));

    const values = el('div', 'values');
    a.values.forEach(v => {
      const row = el('div', 'value-row');
      row.appendChild(el('span', 'value-dot'));
      row.appendChild(document.createTextNode(v));
      values.appendChild(row);
    });
    text.appendChild(values);
    inner.appendChild(text);
    section.appendChild(inner);
  }

  // ── TESTIMONIOS ──────────────────────────────────────────
  function renderTestimonials() {
    const t = CONTENT.testimonials;
    const section = document.getElementById('testimonios');
    section.appendChild(el('div', 'section-label', t.label));
    section.appendChild(el('h2', 'section-title', t.title.replace('\n', '<br>')));

    const avatarColors = ['av-violet', 'av-cyan', 'av-violet'];
    const grid = el('div', 'testimonios-grid');
    t.items.forEach(({ stars, quote, name, role, initials }, i) => {
      const card = el('div', 'testimonial');
      card.appendChild(el('div', 'stars', '★'.repeat(stars)));
      card.appendChild(el('blockquote', '', `"${quote}"`));

      const author = el('div', 'testi-author');
      const avatar = el('div', `testi-avatar ${avatarColors[i % avatarColors.length]}`, initials);
      author.appendChild(avatar);
      const info = el('div');
      info.appendChild(el('div', 'testi-name', name));
      info.appendChild(el('div', 'testi-role', role));
      author.appendChild(info);
      card.appendChild(author);
      grid.appendChild(card);
    });
    section.appendChild(grid);
  }

  // ── CONTACTO ─────────────────────────────────────────────
  function renderContact() {
    const c = CONTENT.contact;
    const section = document.getElementById('contacto');
    const inner = el('div', 'contact-inner');

    inner.appendChild(el('div', 'section-label', c.label));
    inner.appendChild(el('h2', 'section-title', c.title));
    inner.appendChild(el('p', 'section-sub', c.subtitle));

    const form = el('form', 'contact-form');

    // Fila nombre + email
    const row = el('div', 'form-row');
    ['name', 'email'].forEach(key => {
      const f = c.fields[key];
      const group = el('div', 'form-group');
      const label = el('label', '', f.label);
      label.setAttribute('for', `f-${key}`);
      const input = el('input');
      input.id = `f-${key}`;
      input.name = key;
      input.type = key === 'email' ? 'email' : 'text';
      input.placeholder = f.placeholder;
      group.appendChild(label);
      group.appendChild(input);
      row.appendChild(group);
    });
    form.appendChild(row);

    // Empresa
    const companyF = c.fields.company;
    const companyG = el('div', 'form-group');
    const companyL = el('label', '', companyF.label);
    companyL.setAttribute('for', 'f-company');
    const companyI = el('input');
    companyI.id = 'f-company';
    companyI.name = 'company';
    companyI.placeholder = companyF.placeholder;
    companyG.appendChild(companyL);
    companyG.appendChild(companyI);
    form.appendChild(companyG);

    // Select de interés
    const intF = c.fields.interest;
    const intG = el('div', 'form-group');
    const intL = el('label', '', intF.label);
    intL.setAttribute('for', 'f-interest');
    const select = el('select');
    select.id = 'f-interest';
    select.name = 'interest';
    const optDefault = el('option', '', 'Seleccioná una opción');
    optDefault.value = '';
    select.appendChild(optDefault);
    intF.options.forEach(opt => {
      const o = el('option', '', opt);
      o.value = opt;
      select.appendChild(o);
    });
    intG.appendChild(intL);
    intG.appendChild(select);
    form.appendChild(intG);

    // Mensaje
    const msgF = c.fields.message;
    const msgG = el('div', 'form-group');
    const msgL = el('label', '', msgF.label);
    msgL.setAttribute('for', 'f-message');
    const textarea = el('textarea');
    textarea.id = 'f-message';
    textarea.name = 'message';
    textarea.placeholder = msgF.placeholder;
    msgG.appendChild(msgL);
    msgG.appendChild(textarea);
    form.appendChild(msgG);

    // Botón
    const submit = el('button', 'btn-submit', c.cta);
    submit.type = 'submit';
    form.appendChild(submit);

    const originalCta = submit.textContent;

    form.addEventListener('submit', async e => {
      e.preventDefault();
      submit.disabled = true;
      submit.textContent = c.sending_message;

      const data = Object.fromEntries(new FormData(form).entries());

      try {
        const res = await fetch(c.webhook_url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        let body = null;
        try { body = await res.json(); } catch (_) { /* el webhook no devolvió JSON */ }
        const ok = res.ok && (!body || body.ok !== false);

        if (!ok) {
          const errMsg = body && typeof body.errors === 'string' && body.errors.trim() ? body.errors : null;
          throw new Error(errMsg || `HTTP ${res.status}`);
        }

        const successMsg = body && typeof body.message === 'string' && body.message.trim() ? body.message : null;
        submit.textContent = successMsg || c.success_message;
        submit.style.background = 'rgba(0,229,195,0.2)';
        submit.style.color = '#00E5C3';
        submit.style.border = '1px solid rgba(0,229,195,0.4)';
        form.reset();
        setTimeout(() => { submit.textContent = originalCta; submit.style.cssText = ''; submit.disabled = false; }, 3000);
      } catch (err) {
        console.error('Error enviando el formulario de contacto:', err);
        submit.textContent = err.message && !/^HTTP \d+$/.test(err.message) ? err.message : c.error_message;
        submit.style.background = 'rgba(255,80,80,0.15)';
        submit.style.color = '#ff5050';
        submit.style.border = '1px solid rgba(255,80,80,0.4)';
        submit.disabled = false;
        setTimeout(() => { submit.textContent = originalCta; submit.style.cssText = ''; }, 3000);
      }
    });

    inner.appendChild(form);
    section.appendChild(inner);
  }

  // ── FOOTER ───────────────────────────────────────────────
  function renderFooter() {
    const footer = document.querySelector('footer');
    const logoWrap = el('a', 'logo-link');
    logoWrap.href = '#hero';
    logoWrap.innerHTML = CONTENT.brand.logo_footer;
    footer.appendChild(logoWrap);
    footer.appendChild(el('p', '', CONTENT.footer.copy));
  }

  // ── INIT ─────────────────────────────────────────────────
  renderNav();
  renderHero();
  renderServices();
  renderUseCases();
  if (CONTENT.pricing)      renderPricing();
  renderAbout();
  if (CONTENT.testimonials) renderTestimonials();
  renderContact();
  renderFooter();

});
