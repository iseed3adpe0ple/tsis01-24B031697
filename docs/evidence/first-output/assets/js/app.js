/* Personal website — vanilla JS, no dependencies.
 * Modules: I18n (language switching), Menu (mobile navigation),
 * ContactForm (validation + mailto), Reveal (scroll animations). */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var DEFAULT_LANG = 'en';
  var STORAGE_KEY = 'lang';
  var CONTACT_EMAIL = 'd_bedelov@kbtu.kz';
  // i18n files live next to index.html; absolute path so 404.html works at any URL depth.
  var I18N_BASE = '/i18n/';

  var cache = {};
  var current = { code: DEFAULT_LANG, dict: null };

  /* ---------- storage helpers (localStorage can throw in private mode) ---------- */
  function readStored() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function writeStored(code) {
    try { window.localStorage.setItem(STORAGE_KEY, code); } catch (e) { /* ignore */ }
  }

  /* ---------- I18n ---------- */
  function isSupported(code) { return SUPPORTED.indexOf(code) !== -1; }

  function pickLanguage() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (param && isSupported(param)) return param;
    var stored = readStored();
    if (stored && isSupported(stored)) return stored;
    var nav = (navigator.language || '').slice(0, 2).toLowerCase();
    if (isSupported(nav)) return nav;
    return DEFAULT_LANG;
  }

  function load(code) {
    if (cache[code]) return Promise.resolve(cache[code]);
    return fetch(I18N_BASE + code + '.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (dict) { cache[code] = dict; return dict; });
  }

  function t(key) {
    return (current.dict && current.dict[key]) || '';
  }

  function apply(code, dict) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.getAttribute('data-i18n')];
      if (typeof value === 'string') el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var value = dict[parts[1]];
        if (parts.length === 2 && typeof value === 'string') el.setAttribute(parts[0], value);
      });
    });
    document.documentElement.lang = code;
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === code));
    });
    // Re-translate any visible validation messages.
    document.querySelectorAll('.error[data-error-key]').forEach(function (el) {
      el.textContent = dict[el.getAttribute('data-error-key')] || '';
    });
  }

  function setLanguage(code, options) {
    if (!isSupported(code)) code = DEFAULT_LANG;
    var errorBox = document.querySelector('.lang-error');
    return load(code)
      .then(function (dict) {
        current = { code: code, dict: dict };
        apply(code, dict);
        if (errorBox) errorBox.hidden = true;
        if (!options || options.persist !== false) writeStored(code);
        var url = new URL(window.location.href);
        url.searchParams.set('lang', code);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      })
      .catch(function () {
        // Graceful failure: keep the English text built into the HTML.
        document.documentElement.lang = DEFAULT_LANG;
        if (errorBox) errorBox.hidden = false;
      });
  }

  function initLanguage() {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
        Menu.close();
      });
    });
    var code = pickLanguage();
    if (code !== DEFAULT_LANG || current.dict === null) setLanguage(code);
  }

  /* ---------- Menu ---------- */
  var Menu = {
    button: null,
    open: function () {
      document.body.classList.add('menu-open');
      Menu.button.setAttribute('aria-expanded', 'true');
    },
    close: function () {
      if (!Menu.button) return;
      document.body.classList.remove('menu-open');
      Menu.button.setAttribute('aria-expanded', 'false');
    },
    init: function () {
      Menu.button = document.querySelector('[data-testid="menu"]');
      if (!Menu.button) return;
      Menu.button.addEventListener('click', function () {
        if (Menu.button.getAttribute('aria-expanded') === 'true') Menu.close(); else Menu.open();
      });
      document.querySelectorAll('.nav-list a').forEach(function (a) {
        a.addEventListener('click', Menu.close);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { Menu.close(); }
      });
    }
  };

  /* ---------- Contact form ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showError(input, key) {
    var box = document.getElementById(input.id + '-error');
    if (key) {
      box.setAttribute('data-error-key', key);
      box.textContent = t(key) || key;
      input.setAttribute('aria-invalid', 'true');
    } else {
      box.removeAttribute('data-error-key');
      box.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  }

  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var email = form.elements.email;
      var message = form.elements.message;
      var firstInvalid = null;

      var checks = [
        [name, name.value.trim().length >= 1, 'form.errors.nameRequired'],
        [email, EMAIL_RE.test(email.value.trim()), 'form.errors.emailInvalid'],
        [message, message.value.trim().length >= 10, 'form.errors.messageShort']
      ];
      checks.forEach(function (c) {
        showError(c[0], c[1] ? null : c[2]);
        if (!c[1] && !firstInvalid) firstInvalid = c[0];
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var body = message.value.trim() + '\n\n— ' + name.value.trim() + ' <' + email.value.trim() + '>';
      var href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(t('form.subject') || 'Message from the personal website') +
        '&body=' + encodeURIComponent(body);
      form.querySelector('.form-status').textContent = t('form.opened');
      window.location.href = href;
    });
  }

  /* ---------- Reveal animation ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.add('js');
    Menu.init();
    initLanguage();
    initForm();
    initReveal();
  });
})();
