/* Vitality Way — sdílený JavaScript */
(function () {
  'use strict';

  // Aktuální rok v patičce
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobilní navigace
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Odhalení prvků při scrollu
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Předvyplnění semináře z odkazu „Rezervovat" (?seminar=slug).
  // Hodnota se nastaví jen tehdy, když odpovídá existující volbě ve formuláři.
  var seminarSelect = document.getElementById('seminar');
  var rezervace = document.getElementById('rezervace');

  function pickSeminar(slug) {
    if (!seminarSelect || !slug) return false;
    var match = Array.prototype.some.call(seminarSelect.options, function (o) {
      return o.value === slug && !o.disabled;
    });
    if (match) seminarSelect.value = slug;
    return match;
  }

  function scrollToRezervace(instant) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rezervace.scrollIntoView({ behavior: instant || reduce ? 'auto' : 'smooth', block: 'start' });
  }

  if (seminarSelect && rezervace && 'URLSearchParams' in window) {
    pickSeminar(new URLSearchParams(window.location.search).get('seminar'));

    // „Rezervovat" na stejné stránce: bez přenačtení vybrat seminář a sjet k formuláři
    document.querySelectorAll('a[href^="?seminar="]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        var slug = new URLSearchParams(href.split('#')[0]).get('seminar');
        if (!pickSeminar(slug)) return;          // neznámý seminář → běžná navigace
        e.preventDefault();
        history.replaceState(null, '', href);
        scrollToRezervace();
        seminarSelect.focus({ preventScroll: true });
      });
    });

    // příchod z jiné stránky s #rezervace: pojistka, kdyby prohlížeč neodskočil sám
    if (window.location.hash === '#rezervace') {
      window.addEventListener('load', function () {
        requestAnimationFrame(function () {
          if (window.scrollY < 50) scrollToRezervace(true);
        });
      });
    }
  }

  // Rezervační formulář — odeslání objednávky se zatím neřeší (tlačítko nic nedělá).
  // Až se rozhodne, jak objednávky přijímat (e-mail / formulářová služba),
  // sem přijde odesílání.
  var orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  }
})();
