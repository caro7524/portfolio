/* ==========================================================
   Portfolio interactivity: vanilla JavaScript, no libraries
   1. Mobile menu   2. Smooth scroll   3. Theme toggle (saved)
   4. Project filter   5. Scroll spy / reveal / progress / back-to-top
   6. Typing effect   7. Footer year
   ========================================================== */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- safe localStorage helpers ---------- */
  function store(key, value) {
    try { if (value === undefined) return localStorage.getItem(key); localStorage.setItem(key, value); } catch (e) {}
    return null;
  }

  /* ---------- 1. Mobile navigation menu ---------- */
  var nav = document.getElementById('nav');
  var menuToggle = document.getElementById('menuToggle');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }
  menuToggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuToggle.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 900) setMenu(false); });

  /* ---------- 2. Smooth scrolling for in-page links ---------- */
  var header = document.querySelector('.site-header');
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - header.offsetHeight + 1;
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.pushState) history.pushState(null, '', id);
      setMenu(false);
    });
  });

  /* ---------- 3. Light / dark theme toggle ---------- */
  var themeToggle = document.getElementById('themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
  }
  var saved = store('theme');
  applyTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeToggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store('theme', next);
  });

  /* ---------- 4. Project filter ---------- */
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.project');
  var emptyMsg = document.getElementById('emptyMsg');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.dataset.filter;
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var shown = 0;
      cards.forEach(function (card) {
        var match = cat === 'all' || card.dataset.category === cat;
        if (match) shown++;
        if (match) {
          card.classList.remove('hidden');
          requestAnimationFrame(function () { card.classList.remove('is-hiding'); });
        } else {
          card.classList.add('is-hiding');
          setTimeout(function () { if (card.classList.contains('is-hiding')) card.classList.add('hidden'); }, reduceMotion ? 0 : 200);
        }
      });
      emptyMsg.classList.toggle('hidden', shown !== 0);
    });
  });

  /* ---------- 5a. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 5b. Scroll spy (highlight current nav link) ---------- */
  var navLinks = document.querySelectorAll('.nav a');
  var sections = Array.prototype.map.call(navLinks, function (a) { return document.querySelector(a.getAttribute('href')); });

  /* ---------- 5c. Progress bar + back-to-top ---------- */
  var progress = document.getElementById('progress');
  var toTop = document.getElementById('toTop');
  toTop.hidden = false;
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  var ticking = false;
  function onScroll() {
    var y = window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    toTop.classList.toggle('show', y > 500);

    var line = y + header.offsetHeight + window.innerHeight * 0.3;
    var current = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= line) current = i; });
    navLinks.forEach(function (a, i) {
      var on = i === current;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- 6. Typing effect for the hero title ---------- */
  var typed = document.getElementById('typed');
  if (typed && !reduceMotion) {
    var words = typed.dataset.words.split('|');
    var w = 0, c = 0, deleting = false;
    (function tick() {
      var word = words[w];
      c += deleting ? -1 : 1;
      typed.textContent = word.slice(0, c);
      var delay = deleting ? 45 : 90;
      if (!deleting && c === word.length) { deleting = true; delay = 1500; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- 7. Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
