/* Enoch SHA-256 verifier (/verify/).
   Runs entirely in the browser. Nothing entered here is sent anywhere.
   Uses Web Crypto (crypto.subtle), which needs a secure context (HTTPS).
   If it is unavailable, the page shows the equivalent shell command. */
(function () {
  var run = document.getElementById('verify-run');
  var input = document.getElementById('verify-input');
  var out = document.getElementById('verify-output');
  if (!run || !input || !out) return;
  var EXPECTED = '01ae732d5bf4476f8159d2a02e23c58a6f33044d0dae2d0bd8a605c057187284';
  run.addEventListener('click', function () {
    var text = input.value;
    if (!text) {
      out.textContent = 'Enter a record string first.';
      return;
    }
    if (!window.crypto || !window.crypto.subtle) {
      out.textContent = 'This browser cannot compute SHA-256 here (Web Crypto needs HTTPS). Use the terminal command on this page instead: printf followed by the record string, piped to sha256sum.';
      return;
    }
    var data = new TextEncoder().encode(text);
    window.crypto.subtle.digest('SHA-256', data).then(function (buf) {
      var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
      out.textContent = 'Digest: ' + hex + (hex === EXPECTED ? '  MATCH: this is the sample record from the site.' : '  No match with the sample digest. Check the record string.');
    }).catch(function () {
      out.textContent = 'The digest could not be computed in this browser. Use the terminal command on this page instead.';
    });
  });
})();
