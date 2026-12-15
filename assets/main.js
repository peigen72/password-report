(function () {
  'use strict';

  var root = document.documentElement;
  var COPY = {
    zh: {
      title: '3226 万亿倍的时间差｜数学职业小组课题研究',
      description: '六位纯数字与十二位混合密码，在 ZipCrypto 纯枚举下相差多少倍？一份图文式安全计算报告。'
    },
    en: {
      title: 'A 3.226 quadrillion-fold time gap | Mathematics Group research project',
      description: 'Six digits against twelve mixed characters: how large is the pure ZipCrypto enumeration gap? A visual security maths report.'
    }
  };
  var STORAGE_KEY = 'math-report-lang';

  function normalise(lang) {
    return lang === 'en' ? 'en' : 'zh';
  }

  function applyLanguage(lang, persist) {
    lang = normalise(lang);
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';

    document.title = COPY[lang].title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', COPY[lang].description);

    document.querySelectorAll('[data-set-lang]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-set-lang') === lang));
    });

    document.querySelectorAll('[data-aria-zh]').forEach(function (el) {
      var label = el.getAttribute('data-aria-' + lang);
      if (label) el.setAttribute('aria-label', label);
    });

    document.querySelectorAll('img[data-alt-' + lang + ']').forEach(function (img) {
      img.alt = img.getAttribute('data-alt-' + lang);
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    }
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      applyLanguage(button.getAttribute('data-set-lang'), true);
    });
  });

  applyLanguage(root.dataset.lang, false);

  /* ------------------------------------------------------------------
     Candidate streams. Decorative only: they visualise the two search
     orders that the report describes.
     ------------------------------------------------------------------ */
  function makeMixedCandidates(count) {
    var alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var digits = '0123456789';
    var letters = 'abcdefghijklmnopqrstuvwxyz';
    var seed = 20261214;
    var out = [];

    function next() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    for (var i = 0; i < count; i++) {
      var s = '';
      for (var j = 0; j < 12; j++) {
        s += alphabet.charAt(Math.floor(next() * alphabet.length));
      }
      if (!/[0-9]/.test(s)) s = s.slice(0, 11) + digits.charAt(i % digits.length);
      if (!/[a-z]/.test(s)) s = s.slice(0, 11) + letters.charAt(i % letters.length);
      out.push(s);
    }
    return out;
  }

  var tickerSets = {
    digits: Array.from({ length: 26 }, function (_, i) {
      return String(i).padStart(6, '0');
    }),
    mixed: makeMixedCandidates(26)
  };

  document.querySelectorAll('[data-ticker]').forEach(function (track) {
    var items = tickerSets[track.getAttribute('data-ticker')];
    if (!items) return;

    var group = document.createElement('div');
    group.className = 'ticker__group';
    items.forEach(function (item) {
      var span = document.createElement('span');
      span.textContent = item;
      group.appendChild(span);
    });

    var clone = group.cloneNode(true);
    track.appendChild(group);
    track.appendChild(clone);
  });

  /* ------------------------------------------------------------------
     Section entrances. Content is always visible in the HTML; only
     motion-allowed browsers opt into the starting state.
     ------------------------------------------------------------------ */
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!revealTargets.length) return;

  root.classList.add('reveal-ready');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add('is-in');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px 8% 0px', threshold: 0.05 });

  revealTargets.forEach(function (el) {
    observer.observe(el);
  });
})();
