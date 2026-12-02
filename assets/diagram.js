(function () {
  'use strict';

  /* =====================================================================
     SPEED CONFIG: seconds per traversal for EVERY moving interaction.
     Tune each independently to match real-world read/write frequency.
     Set any value to 0 to freeze that flow (static line, no particles).
     ===================================================================== */
  var SPEEDS = {
    // Sources <-> bridge modules (bidirectional). One speed per source.
    staff:            1.3,
    associates:       1.55,
    management:       2.1,
    stakeholders:     1.45,
    internalSystems:  0.85,
    externalSystems:  1.15,
    documentation:    1.8,
    devices:          0.7,
    // Core pipeline (left to right)
    bridgeToClass:    0.55,
    classToHedera:    0.45,
    hederaToAttest:   0.65,
    attestToPublic:   0.9,
    // Verify return path
    verifyQuery:      0.75,
    verifyReturn:     1.1,
    // Outbound APIs
    apiAudit:         1.0,
    apiQuery:         0.55,
    apiReports:       1.3,
    // Module library satellite pulse
    libraryPulse:     2.5
  };

  // Expose for console tuning: e.g. SPEEDS.devices = 0.8
  window.ENOCH_SPEEDS = SPEEDS;

  var NS = 'http://www.w3.org/2000/svg';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  var css = getComputedStyle(document.documentElement);
  function varColor(name, fallback) {
    var v = css.getPropertyValue(name).trim();
    return v || fallback;
  }
  var C = {
    ink:    varColor('--ink', '#121a1e'),
    muted:  varColor('--muted', '#52616a'),
    verify: varColor('--verify', '#17714f'),
    accent: varColor('--accent', '#2b6cb0')
  };

  var particles = [];

  function addParticle(layer, x1, y1, x2, y2, duration, color, r, reverse) {
    if (!layer || !duration || duration <= 0) return;
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', r || 4);
    c.setAttribute('fill', color);
    c.setAttribute('class', 'particle');
    layer.appendChild(c);
    particles.push({
      el: c, x1: x1, y1: y1, x2: x2, y2: y2,
      dur: duration * 1000,
      t: Math.random(),            // stagger start
      dir: reverse ? -1 : 1
    });
  }

  // --- Panel 1: sources, bridge modules, module library ---
  var layer1 = document.getElementById('particles-1');

  // Source node anchor points: [x1, yCenter] -> bridge hub [x2, y2]
  var SOURCES = [
    { key: 'staff',           x1: 240, y1: 148, x2: 340, y2: 400 },
    { key: 'associates',      x1: 240, y1: 236, x2: 340, y2: 420 },
    { key: 'management',      x1: 240, y1: 324, x2: 340, y2: 440 },
    { key: 'stakeholders',    x1: 240, y1: 412, x2: 340, y2: 460 },
    { key: 'internalSystems', x1: 240, y1: 500, x2: 340, y2: 480 },
    { key: 'externalSystems', x1: 240, y1: 588, x2: 340, y2: 500 },
    { key: 'documentation',   x1: 240, y1: 676, x2: 340, y2: 520 },
    { key: 'devices',         x1: 240, y1: 764, x2: 340, y2: 540 }
  ];

  // --- Sources: bidirectional (outbound fast-ish, inbound return) ---
  SOURCES.forEach(function (s) {
    var d = SPEEDS[s.key];
    // outbound: source -> bridge
    addParticle(layer1, s.x1, s.y1, s.x2, s.y2, d, C.ink, 4, false);
    addParticle(layer1, s.x1, s.y1, s.x2, s.y2, d * 1.35, C.ink, 3, false);
    // inbound: bridge -> source (receive path)
    addParticle(layer1, s.x2, s.y2, s.x1, s.y1, d * 1.6, C.muted, 3, false);
  });

  // --- Core pipeline, panel 1: bridges -> panel edge (continues in panel 2) ---
  addParticle(layer1, 560, 450, 700, 450, SPEEDS.bridgeToClass, C.ink, 4);

  // --- Module library pulse (satellite shimmer) ---
  // Represented as a slow particle along the library->bridge connector
  addParticle(layer1, 450, 230, 450, 330, SPEEDS.libraryPulse, C.muted, 3);

  // --- Panel 2: classification, private ledger, key custody, APIs ---
  var layer2 = document.getElementById('particles-2');

  // --- Core pipeline, panel 2: panel edge -> classification, then onward ---
  addParticle(layer2, 640, 450, 660, 450, SPEEDS.bridgeToClass, C.ink, 4);
  addParticle(layer2, 880, 450, 980, 450, SPEEDS.classToHedera, C.ink, 4);
  addParticle(layer2, 1240, 450, 1400, 450, SPEEDS.hederaToAttest, C.ink, 4);
  addParticle(layer2, 1240, 450, 1400, 450, SPEEDS.hederaToAttest * 1.4, C.ink, 3);

  // --- APIs ---
  addParticle(layer2, 1040, 600, 1040, 660, SPEEDS.apiAudit, C.muted, 3);
  addParticle(layer2, 1110, 600, 1180, 660, SPEEDS.apiQuery, C.muted, 3);
  addParticle(layer2, 1180, 600, 1320, 660, SPEEDS.apiReports, C.muted, 3);

  // --- Panel 3: attestation, public ledger, verifier ---
  var layer3 = document.getElementById('particles-3');

  // --- Core pipeline, panel 3: panel edge -> attestation, then to public ---
  addParticle(layer3, 1320, 450, 1340, 450, SPEEDS.hederaToAttest, C.ink, 4);
  addParticle(layer3, 1320, 450, 1340, 450, SPEEDS.hederaToAttest * 1.4, C.ink, 3);
  addParticle(layer3, 1560, 450, 1660, 450, SPEEDS.attestToPublic, C.verify, 5);
  addParticle(layer3, 1560, 450, 1660, 450, SPEEDS.attestToPublic * 1.5, C.verify, 3);

  // --- Verify path: ledger -> verifier (query), verifier -> ledger edge (return) ---
  addParticle(layer3, 1770, 540, 1770, 640, SPEEDS.verifyQuery, C.verify, 4);
  // return arc approximated as two segments
  addParticle(layer3, 1660, 705, 1560, 705, SPEEDS.verifyReturn, C.verify, 3);
  addParticle(layer3, 1560, 705, 1560, 480, SPEEDS.verifyReturn, C.verify, 3);

  var last = performance.now();
  function frame(now) {
    var dt = (now - last) / 1000;
    last = now;
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      // re-read speed live so console tuning takes effect
      p.t += (dt * 1000) / (p.dur) * p.dir;
      if (p.t > 1) p.t -= 1;
      if (p.t < 0) p.t += 1;
      var x = p.x1 + (p.x2 - p.x1) * p.t;
      var y = p.y1 + (p.y2 - p.y1) * p.t;
      p.el.setAttribute('cx', x.toFixed(1));
      p.el.setAttribute('cy', y.toFixed(1));
      // fade near endpoints for soft handoff
      var fade = Math.min(1, Math.min(p.t, 1 - p.t) * 6);
      p.el.setAttribute('opacity', Math.max(0.15, fade).toFixed(2));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
