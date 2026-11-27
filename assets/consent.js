/* Enoch consent-first analytics (audit fix B4).
   Google Analytics (G-YP65H4WYTM) loads only after the visitor accepts.
   Choice is stored in localStorage as enoch-cookie-consent: granted or denied.
   No analytics request is made before consent. */
(function () {
  'use strict';
  var KEY = 'enoch-cookie-consent';
  var GA_ID = 'G-YP65H4WYTM';
  var loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  function loadGA() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  function showBanner() {
    var b = document.getElementById('consent-banner');
    if (b) b.hidden = false;
  }
  function hideBanner() {
    var b = document.getElementById('consent-banner');
    if (b) b.hidden = true;
  }
  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) {}
  }
  window.EnochConsent = {
    accept: function () { store('granted'); hideBanner(); loadGA(); },
    decline: function () { store('denied'); hideBanner(); },
    reset: function () {
      try { window.localStorage.removeItem(KEY); } catch (e) {}
      showBanner();
    }
  };
  function init() {
    var acceptBtn = document.getElementById('consent-accept');
    if (acceptBtn) acceptBtn.addEventListener('click', window.EnochConsent.accept);
    var declineBtn = document.getElementById('consent-decline');
    if (declineBtn) declineBtn.addEventListener('click', window.EnochConsent.decline);
    var choice = stored();
    if (choice === 'granted') { hideBanner(); loadGA(); return; }
    if (choice === 'denied') { hideBanner(); return; }
    showBanner();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
