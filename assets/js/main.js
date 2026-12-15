/* Denttil Clínica Odontológica — Interações e Animações (GSAP + ScrollTrigger local) */
(function () {
  'use strict';
  const WA_BASE = 'https://wa.me/5571993254785?text=';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const barra = document.querySelector('.progresso');
  const topo = document.getElementById('topo');
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (topo) topo.classList.toggle('is-scrolled', y > 12);
    if (barra) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  if (menuBtn && menu) {
    const closeMenu = () => { menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); };
    menuBtn.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  }

  // Seletor interativo
  const opts = document.querySelectorAll('.inter__item');
  const iTitle = document.getElementById('interTitle');
  const iTxt = document.getElementById('interTxt');
  const iCta = document.getElementById('interCta');
  if (opts.length && iTitle && iTxt && iCta) {
    opts.forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        opts.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        const area = btn.dataset.area || '';
        const txt = btn.dataset.txt || '';
        const label = btn.textContent.trim();
        iTitle.textContent = area;
        iTxt.textContent = txt;
        iCta.href = WA_BASE + encodeURIComponent('Olá! Vi a prévia do site da Denttil Clínica Odontológica. Gostaria de falar sobre: ' + label + '.');
      });
    });
  }

  // Formulário de convênios (quando presente)
  const convForm = document.getElementById('convForm');
  const convErro = document.getElementById('convErro');
  if (convForm) {
    convForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = (document.getElementById('cNome')?.value || '').trim();
      const plano = (document.getElementById('cPlano')?.value || '').trim();
      if (!plano) {
        if (convErro) convErro.hidden = false;
        document.getElementById('cPlano')?.focus();
        return;
      }
      if (convErro) convErro.hidden = true;
      const msg = (nome ? 'Olá, sou ' + nome + '! ' : 'Olá! ') + 'Gostaria de confirmar se a Denttil Clínica Odontológica atende o convênio ' + plano + '.';
      window.open(WA_BASE + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    });
  }

  // Animações GSAP + ScrollTrigger (respeitando prefers-reduced-motion)
  if (!reducedMotion && window.gsap) {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('[data-hero]', {
      y: 16, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity'
    });
    gsap.from('[data-hero-media]', {
      scale: 0.97, opacity: 0, duration: 0.7, delay: 0.12, ease: 'power2.out', clearProps: 'transform,opacity'
    });

    if (window.ScrollTrigger) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 20, opacity: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
      document.querySelectorAll('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 86%', once: true }
        });
      });
    }
  }
})();
