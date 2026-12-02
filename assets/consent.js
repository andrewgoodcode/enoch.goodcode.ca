/* Enoch consent-first analytics (audit fix B4).
   Google Analytics (G-YP65H4WYTM) loads only after the visitor accepts.
   Choice and date are stored in localStorage (enoch-cookie-consent and
   enoch-consent-date). A choice expires after 12 months, by calendar date,
   and the banner shows again. No analytics request is made before consent. */
(function () {
  'use strict';
  var KEY = 'enoch-cookie-consent';
  var DATE_KEY = 'enoch-consent-date';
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
  function storedChoice() {
    try {
      var value = window.localStorage.getItem(KEY);
      if (!value) return null;
      var date = window.localStorage.getItem(DATE_KEY);
      if (!date) {
        /* Choice stored before dates were recorded: stamp today, keep it. */
        window.localStorage.setItem(DATE_KEY, new Date().toISOString().slice(0, 10));
        return value;
      }
      var stored = Date.parse(date);
      if (isNaN(stored) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        window.localStorage.removeItem(KEY);
        window.localStorage.removeItem(DATE_KEY);
        return null;
      }
      /* 12 months, by calendar date: a choice dated 12 months ago today is
         still valid through today; one dated earlier has expired. */
      var cutoff = new Date();
      cutoff.setFullYear(cutoff.getFullYear() - 1);
      if (date < cutoff.toISOString().slice(0, 10)) {
        window.localStorage.removeItem(KEY);
        window.localStorage.removeItem(DATE_KEY);
        return null;
      }
      return value;
    } catch (e) { return null; }
  }
  function storeChoice(value) {
    try {
      window.localStorage.setItem(KEY, value);
      window.localStorage.setItem(DATE_KEY, new Date().toISOString().slice(0, 10));
    } catch (e) { /* storage unavailable, choice lasts for this visit only */ }
  }
  window.EnochConsent = {
    accept: function () { storeChoice('granted'); hideBanner(); loadGA(); },
    decline: function () { storeChoice('denied'); hideBanner(); },
    reset: function () {
      try { window.localStorage.removeItem(KEY); window.localStorage.removeItem(DATE_KEY); } catch (e) {}
      showBanner();
    }
  };
  function init() {
    var acceptBtn = document.getElementById('consent-accept');
    if (acceptBtn) acceptBtn.addEventListener('click', window.EnochConsent.accept);
    var declineBtn = document.getElementById('consent-decline');
    if (declineBtn) declineBtn.addEventListener('click', window.EnochConsent.decline);
    var choice = storedChoice();
    if (choice === 'granted') { hideBanner(); loadGA(); return; }
    if (choice === 'denied') { hideBanner(); return; }
    showBanner();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
