/* Personal website — vanilla JS, no dependencies.
 * Modules: I18n (language switching), Menu (mobile navigation),
 * ContactForm (validation + mailto), Reveal (scroll animations). */
(function () {
  'use strict';

  var CONFIG = {
    languages: ['kk', 'ru', 'en'],
    defaultLanguage: 'en',            // the language built into the HTML
    storageKey: 'lang',
    i18nPath: '/i18n/',               // absolute, so 404.html works at any URL depth
    contactEmail: 'd_bedelov@kbtu.kz',
    minMessageLength: 10
  };

  /* ---------- small helpers ---------- */
  var storage = {
    // localStorage can throw (private mode, disabled storage) — never let it break the page.
    get: function () { try { return window.localStorage.getItem(CONFIG.storageKey); } catch (e) { return null; } },
    set: function (value) { try { window.localStorage.setItem(CONFIG.storageKey, value); } catch (e) { /* ignore */ } }
  };

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  /* ---------- I18n ---------- */
  var I18n = {
    cache: {},
    code: CONFIG.defaultLanguage,
    dict: {},

    isSupported: function (code) { return CONFIG.languages.indexOf(code) !== -1; },

    /** ?lang= parameter > saved choice > browser language > default. */
    pick: function () {
      var candidates = [
        new URLSearchParams(window.location.search).get('lang'),
        storage.get(),
        (navigator.language || '').slice(0, 2).toLowerCase()
      ];
      for (var i = 0; i < candidates.length; i++) {
        if (candidates[i] && I18n.isSupported(candidates[i])) return candidates[i];
      }
      return CONFIG.defaultLanguage;
    },

    load: function (code) {
      if (I18n.cache[code]) return Promise.resolve(I18n.cache[code]);
      return fetch(CONFIG.i18nPath + code + '.json', { cache: 'no-cache' })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (dict) { I18n.cache[code] = dict; return dict; });
    },

    t: function (key, fallback) {
      var value = I18n.dict[key];
      return typeof value === 'string' ? value : (fallback || '');
    },

    apply: function () {
      each('[data-i18n]', function (el) {
        var value = I18n.dict[el.getAttribute('data-i18n')];
        if (typeof value === 'string') el.textContent = value;
      });
      each('[data-i18n-attr]', function (el) {
        el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
          var parts = pair.split(':');
          var value = I18n.dict[parts[1]];
          if (parts.length === 2 && typeof value === 'string') el.setAttribute(parts[0], value);
        });
      });
      document.documentElement.lang = I18n.code;
      each('[data-lang]', function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === I18n.code));
      });
      ContactForm.retranslateErrors();
    },

    /** remember=true only for an explicit choice by the visitor. */
    set: function (code, remember) {
      if (!I18n.isSupported(code)) code = CONFIG.defaultLanguage;
      var notice = document.querySelector('.lang-error');
      return I18n.load(code)
        .then(function (dict) {
          I18n.code = code;
          I18n.dict = dict;
          I18n.apply();
          if (notice) notice.hidden = true;
          if (remember) {
            storage.set(code);
            var url = new URL(window.location.href);
            url.searchParams.set('lang', code);
            window.history.replaceState(null, '', url.pathname + url.search + url.hash);
          }
        })
        .catch(function () {
          // Graceful failure: keep the English text that is built into the HTML.
          document.documentElement.lang = CONFIG.defaultLanguage;
          if (notice) notice.hidden = false;
        });
    },

    init: function () {
      each('[data-lang]', function (btn) {
        btn.addEventListener('click', function () {
          I18n.set(btn.getAttribute('data-lang'), true);
          Menu.close();
        });
      });
      // Always load the dictionary (also for English) so form messages come from JSON.
      I18n.set(I18n.pick(), false);
    }
  };

  /* ---------- Menu ---------- */
  var Menu = {
    button: null,
    setOpen: function (open) {
      if (!Menu.button) return;
      document.body.classList.toggle('menu-open', open);
      Menu.button.setAttribute('aria-expanded', String(open));
    },
    close: function () { Menu.setOpen(false); },
    init: function () {
      Menu.button = document.querySelector('[data-testid="menu"]');
      if (!Menu.button) return;
      Menu.button.addEventListener('click', function () {
        Menu.setOpen(Menu.button.getAttribute('aria-expanded') !== 'true');
      });
      each('.nav-list a', function (a) { a.addEventListener('click', Menu.close); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') Menu.close();
      });
    }
  };

  /* ---------- Contact form ---------- */
  var ContactForm = {
    EMAIL_RE: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

    showError: function (input, key) {
      var box = document.getElementById(input.id + '-error');
      if (key) {
        box.setAttribute('data-error-key', key);
        box.textContent = I18n.t(key, key);
        input.setAttribute('aria-invalid', 'true');
      } else {
        box.removeAttribute('data-error-key');
        box.textContent = '';
        input.removeAttribute('aria-invalid');
      }
    },

    retranslateErrors: function () {
      each('.error[data-error-key]', function (el) {
        el.textContent = I18n.t(el.getAttribute('data-error-key'));
      });
    },

    /** Returns the first invalid field or null. */
    validate: function (f) {
      var rules = [
        [f.elements.name, f.elements.name.value.trim().length >= 1, 'form.errors.nameRequired'],
        [f.elements.email, ContactForm.EMAIL_RE.test(f.elements.email.value.trim()), 'form.errors.emailInvalid'],
        [f.elements.message, f.elements.message.value.trim().length >= CONFIG.minMessageLength, 'form.errors.messageShort']
      ];
      var firstInvalid = null;
      rules.forEach(function (r) {
        ContactForm.showError(r[0], r[1] ? null : r[2]);
        if (!r[1] && !firstInvalid) firstInvalid = r[0];
      });
      return firstInvalid;
    },

    mailtoHref: function (f) {
      var body = f.elements.message.value.trim() + '\n\n— ' +
        f.elements.name.value.trim() + ' <' + f.elements.email.value.trim() + '>';
      return 'mailto:' + CONFIG.contactEmail +
        '?subject=' + encodeURIComponent(I18n.t('form.subject', 'Message from the personal website')) +
        '&body=' + encodeURIComponent(body);
    },

    init: function () {
      var form = document.getElementById('contact-form');
      if (!form) return;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invalid = ContactForm.validate(form);
        if (invalid) { invalid.focus(); return; }
        form.querySelector('.form-status').textContent = I18n.t('form.opened');
        window.location.href = ContactForm.mailtoHref(form);
      });
    }
  };

  /* ---------- Reveal animation ---------- */
  var Reveal = {
    init: function () {
      var items = document.querySelectorAll('.reveal');
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !('IntersectionObserver' in window)) {
        each('.reveal', function (el) { el.classList.add('visible'); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12 });
      Array.prototype.forEach.call(items, function (el) { io.observe(el); });
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.classList.add('js');
    Menu.init();
    I18n.init();
    ContactForm.init();
    Reveal.init();
  });
})();
