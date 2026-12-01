/* Autolavaggio Rapido Gallaratese — script condiviso da tutte le pagine */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: sfondo quando si scrolla ---------- */
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Menu mobile e sottomenu Servizi ---------- */
  var hamburger = document.getElementById('hamburger');
  var nav = document.querySelector('.main-nav');
  var submenuParent = document.querySelector('.has-submenu');
  var submenuToggle = document.querySelector('.submenu-toggle');

  function setMenu(open) {
    if (!nav || !hamburger) return;
    nav.classList.toggle('active', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  function setSubmenu(open) {
    if (!submenuParent || !submenuToggle) return;
    submenuParent.classList.toggle('open', open);
    submenuToggle.setAttribute('aria-expanded', String(open));
  }

  if (hamburger && nav) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!nav.classList.contains('active'));
    });

    // click sullo sfondo del menu mobile: chiude
    nav.addEventListener('click', function (e) {
      if (e.target === nav) setMenu(false);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
        setSubmenu(false);
      });
    });
  }

  if (submenuToggle) {
    submenuToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setSubmenu(!submenuParent.classList.contains('open'));
    });
  }

  document.addEventListener('click', function (e) {
    if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      setMenu(false);
    }
    if (submenuParent && !submenuParent.contains(e.target)) {
      setSubmenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setMenu(false);
      setSubmenu(false);
    }
  });

  /* ---------- Comparsa degli elementi allo scroll ---------- */
  // Ritardo progressivo per i figli dei contenitori con data-stagger="100"
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    var step = Number(group.getAttribute('data-stagger')) || 100;
    Array.prototype.forEach.call(group.children, function (el, i) {
      if (el.classList.contains('reveal') && !el.style.getPropertyValue('--delay')) {
        el.style.setProperty('--delay', i * step + 'ms');
      }
    });
  });

  // A fine animazione si toglie la classe, così gli effetti hover delle card
  // tornano a usare le loro transizioni (senza ritardi).
  function finishReveal(el) {
    el.classList.remove('reveal', 'visible');
    el.style.removeProperty('--delay');
  }

  var revealEls = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(finishReveal);
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        revealObserver.unobserve(el);
        el.classList.add('visible');
        var delay = parseFloat(el.style.getPropertyValue('--delay')) || 0;
        setTimeout(function () { finishReveal(el); }, delay + 1000);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Contatori numerici ---------- */
  var counters = document.querySelectorAll('[data-count]');

  function animateCount(el) {
    var target = Number(el.getAttribute('data-count'));
    var duration = 1600;
    var start = null;

    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        animateCount(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach(function (el) {
      el.textContent = '0';
      countObserver.observe(el);
    });
  }

  /* ---------- Anno corrente nel footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
