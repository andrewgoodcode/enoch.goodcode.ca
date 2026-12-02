/* Enoch shared scripts. Extracted from the two pages (audit fix B22).
   Year, SHA-256 verifier (home only, guarded), scroll-linked word reveal,
   mobile hamburger menu, diagram zoom controls, cookie settings. */

      (function () {
        var year = document.getElementById("year");
        if (year) year.textContent = String(new Date().getFullYear());

        var ANCHORED = "01ae732d5bf4476f8159d2a02e23c58a6f33044d0dae2d0bd8a605c057187284";
        var btn = document.getElementById("verify-btn");
        var input = document.getElementById("record-input");
        var out = document.getElementById("verify-out");
        var status = document.getElementById("verify-status");

        function chunk(hex) {
          var parts = [];
          for (var i = 0; i < hex.length; i += 8) parts.push(hex.slice(i, i + 8));
          return parts.join('<span class="sep"> </span>');
        }

        function run() {
          var text = input.value;
          if (!window.crypto || !crypto.subtle) {
            status.textContent = "SHA-256 is unavailable in this browser context.";
            status.className = "verify-status bad";
            return;
          }
          var data = new TextEncoder().encode(text);
          crypto.subtle.digest("SHA-256", data).then(function (buf) {
            var bytes = new Uint8Array(buf);
            var hex = "";
            for (var i = 0; i < bytes.length; i++) {
              hex += ("0" + bytes[i].toString(16)).slice(-2);
            }
            out.innerHTML = chunk(hex);
            if (hex === ANCHORED) {
              status.textContent = "MATCH · byte-identical to the anchored digest";
              status.className = "verify-status ok";
            } else {
              status.textContent = "NO MATCH · this input differs from the anchored record";
              status.className = "verify-status bad";
            }
          });
        }

        if (btn && input && out && status) {
          btn.addEventListener("click", run);
          run();
        }
      })();
    

      (function () {
        'use strict';
        /* Design polish: scroll-linked word reveal (item 2). No-op under
           reduced motion or without IntersectionObserver; the paragraph
           stays fully visible in every fallback case. */
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;
        if (!('IntersectionObserver' in window)) return;
        var targets = document.querySelectorAll('[data-word-reveal]');
        if (!targets.length) return;
        function split(el) {
          var words = el.textContent.trim().split(/\s+/);
          el.textContent = '';
          words.forEach(function (w) {
            var s = document.createElement('span');
            s.className = 'w';
            s.textContent = w;
            el.appendChild(s);
            el.appendChild(document.createTextNode(' '));
          });
          return el.querySelectorAll('.w');
        }
        targets.forEach(function (el) {
          el.classList.add('word-reveal');
          var spans = split(el);
          var n = spans.length;
          var done = false;
          var listening = false;
          function update() {
            if (done) return;
            var r = el.getBoundingClientRect();
            var vh = window.innerHeight || document.documentElement.clientHeight;
            /* progress 0 when the block first enters view, 1 when its top
               reaches 35% of the viewport height */
            var p = (vh - r.top) / (vh - vh * 0.35);
            p = Math.max(0, Math.min(1, p));
            for (var i = 0; i < n; i++) {
              var wp = Math.max(0, Math.min(1, p * n - i));
              spans[i].style.opacity = (0.45 + 0.55 * wp).toFixed(2);
            }
            if (p >= 1) {
              done = true;
              window.removeEventListener('scroll', onScroll, { passive: true });
            }
          }
          function onScroll() { requestAnimationFrame(update); }
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                update();
                if (!listening) {
                  listening = true;
                  window.addEventListener('scroll', onScroll, { passive: true });
                }
              }
            });
          }, { threshold: 0.15 });
          io.observe(el);
          update();
        });
      })();


(function () {
  'use strict';
  /* Round 2: mobile hamburger menu. */
  var burger = document.querySelector('.nav-burger');
  var menu = document.getElementById('nav-menu');
  if (!burger || !menu) return;
  function setOpen(open) {
    document.body.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () {
    setOpen(!document.body.classList.contains('nav-open'));
  });
  menu.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (a) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) setOpen(false);
  });
})();

(function () {
  'use strict';
  /* Diagram zoom slider: diagrams default to 100% of their parent; the slider enlarges. */
  document.querySelectorAll('.diagram-zoom-slider').forEach(function (slider) {
    slider.addEventListener('input', function () {
      var wrap = document.getElementById(slider.getAttribute('data-target'));
      if (!wrap) return;
      wrap.style.setProperty('--diagram-zoom', slider.value / 100);
      var value = slider.closest('.diagram-tools').querySelector('.diagram-zoom-value');
      if (value) value.textContent = slider.value + '%';
    });
  });
  /* Audit fix B4: reopen the consent banner from the footer link. */
  var settings = document.getElementById('cookie-settings');
  if (settings) {
    settings.addEventListener('click', function () {
      if (window.EnochConsent) window.EnochConsent.reset();
    });
  }
})();

(function () {
  'use strict';
  /* Audit fix B20: the mobile menu is rendered from the desktop nav links,
     so the two lists cannot drift apart. */
  var links = document.querySelector('.nav-links');
  var menu = document.getElementById('nav-menu');
  if (!links || !menu) return;
  Array.prototype.forEach.call(links.children, function (child) {
    if (child.tagName === 'SPAN') return;
    menu.appendChild(child.cloneNode(true));
  });
})();
