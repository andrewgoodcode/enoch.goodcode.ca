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
