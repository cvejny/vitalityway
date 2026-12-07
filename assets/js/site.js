/* Vitality Way — sdílený JavaScript všech stránek.
   Každá část se spustí jen tam, kde má na stránce své prvky. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Rok v patičce ----
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Hlavička: po 80 px dostane pozadí a zmenší se ----
  var header = document.querySelector('.site-header');
  if (header) {
    var ticking = false;
    var update = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 80);
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // ---- Mobilní menu ----
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (header && toggle && menu) {
    var setOpen = function (open) {
      header.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---- Služby (salon): rozklikávací řádky s popisem, fotkami a cenou ----
  // V HTML jsou panely otevřené (funguje i bez JS), tady se při načtení zavřou.
  document.querySelectorAll('.svc__toggle').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var item = btn.closest('.svc');
    if (!panel) return;
    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (item) item.classList.toggle('is-open', open);
    };
    setOpen(false);
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
  });

  // ---- Otevírací doba (salon): zvýraznit dnešek a doplnit stav ----
  // Čas se bere v pražském pásmu, aby seděl i návštěvníkům odjinud.
  var table = document.querySelector('.hours');
  var statusEl = document.getElementById('hours-status');
  if (table && statusEl && window.Intl && Intl.DateTimeFormat) {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Prague', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      var dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      var nowMin = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
      var toMin = function (hhmm) { var p = hhmm.split(':'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); };

      var row = table.querySelector('tr[data-day="' + dayIndex + '"]');
      // víkend v tabulce není — stav pak nezobrazujeme, nic si nedomýšlíme
      if (row) {
        row.classList.add('is-today');
        row.setAttribute('aria-current', 'date');
        var open = row.getAttribute('data-open');
        var close = row.getAttribute('data-close');
        var text;
        var closed = false;
        if (!open || !close) {
          text = 'Dnes zavřeno';
          closed = true;
        } else if (nowMin < toMin(open)) {
          text = 'Dnes otevřeno ' + open + '–' + close;
        } else if (nowMin < toMin(close)) {
          text = 'Dnes otevřeno do ' + close;
        } else {
          text = 'Dnes už zavřeno';
          closed = true;
        }
        statusEl.textContent = text;
        statusEl.classList.toggle('is-closed', closed);
        statusEl.hidden = false;
      }
    } catch (err) { /* bez stavu se nic nerozbije */ }
  }

  // ---- Semináře: předvyplnění semináře z odkazu „Rezervovat" (?seminar=slug) ----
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
        rezervace.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        seminarSelect.focus({ preventScroll: true });
      });
    });

    // příchod z jiné stránky s #rezervace: pojistka, kdyby prohlížeč neodskočil sám
    if (window.location.hash === '#rezervace') {
      window.addEventListener('load', function () {
        setTimeout(function () {
          if (window.scrollY < 50) rezervace.scrollIntoView({ block: 'start' });
        }, 0);
      });
    }
  }

  // Rezervační formulář — odeslání se zatím neřeší (tlačítko nic nedělá).
  // Až se rozhodne, jak objednávky přijímat (e-mail / formulářová služba),
  // sem přijde odesílání.
  var orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  // ---- Nadpisy sekcí: jeden prvek na sekci, jednorázově ----
  var titles = document.querySelectorAll('.js-reveal');
  if (!reduceMotion && 'IntersectionObserver' in window && titles.length) {
    root.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    titles.forEach(function (t) { io.observe(t); });
  }
})();
