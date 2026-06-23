(function () {
  'use strict';

  var SEGMENT_COUNT = 15;

  // Cursor avoidance config
  var AVOID_RADIUS   = 170;
  var FLEE_STRENGTH  = 72;
  var LERP_TOWARD    = 0.035;
  var LERP_RETURN    = 0.022;

  function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
  }

  function randomInt(min, max) {
    return Math.floor(randomBetween(min, max + 1));
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function buildFish() {
    var el = document.createElement('div');
    el.className = 'fish';

    var duration = randomInt(12000, 22000);
    var offset   = -randomInt(0, duration);
    var delay    = randomInt(25, 55);

    el.style.setProperty('--swimDuration', duration + 'ms');
    el.style.setProperty('--swimOffset',   offset   + 'ms');
    el.style.setProperty('--delayCount',   delay    + 'ms');

    for (var i = 0; i < SEGMENT_COUNT; i++) {
      var coil = document.createElement('div');
      coil.className = 'koiCoil';
      el.appendChild(coil);
    }

    document.body.appendChild(el);
    return el;
  }

  function trackDepth(fishEl, headEl) {
    function update() {
      var rect  = headEl.getBoundingClientRect();
      var headY = (rect.top + rect.height / 2) / window.innerHeight;

      var depth   = clamp((headY - 0.2) / 0.6, 0, 1);
      var blur    = (depth * depth * 1.8).toFixed(2);
      var opacity = (1 - depth * 0.28).toFixed(3);

      fishEl.style.setProperty('--depthBlur',    blur    + 'px');
      fishEl.style.setProperty('--depthOpacity', opacity);

      requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function startFishRipples(fishEl, headEl) {
    var $water   = $('.water');
    var minMs    = randomInt(250, 450);
    var maxMs    = randomInt(500, 900);

    function dropAndSchedule() {
      var waterRect = $water[0].getBoundingClientRect();
      var headRect  = headEl.getBoundingClientRect();
      var x = (headRect.left + headRect.width  / 2) - waterRect.left;
      var y = (headRect.top  + headRect.height / 2) - waterRect.top;

      if (x >= 0 && x <= waterRect.width && y >= 0 && y <= waterRect.height) {
        try { $water.ripples('drop', x, y, 8, 0.015); } catch (e) {}
      }
      setTimeout(dropAndSchedule, randomBetween(minMs, maxMs));
    }

    setTimeout(dropAndSchedule, randomBetween(0, maxMs));
  }

  function startBurstRipples(headEl) {
    var $water = $('.water');

    function burst() {
      var waterRect = $water[0].getBoundingClientRect();
      var headRect  = headEl.getBoundingClientRect();
      var cx = (headRect.left + headRect.width  / 2) - waterRect.left;
      var cy = (headRect.top  + headRect.height / 2) - waterRect.top;

      if (cx >= 0 && cx <= waterRect.width && cy >= 0 && cy <= waterRect.height) {
        var count = randomInt(3, 5);
        for (var i = 0; i < count; i++) {
          var angle  = randomBetween(0, Math.PI * 2);
          var spread = randomBetween(8, 32);
          try {
            $water.ripples('drop', cx + Math.cos(angle) * spread, cy + Math.sin(angle) * spread, 8, 0.015);
          } catch (e) {}
        }
      }

      setTimeout(burst, randomBetween(8000, 16000));
    }

    setTimeout(burst, randomBetween(4000, 9000));
  }

  function initCursorAvoidance(fishEls, headEls) {
    var mouse = { x: -9999, y: -9999 };

    document.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    var states = fishEls.map(function () {
      return { x: 0, y: 0, tx: 0, ty: 0 };
    });

    function tick() {
      for (var i = 0; i < fishEls.length; i++) {
        var fish  = fishEls[i];
        var head  = headEls[i];
        var state = states[i];

        var rect = head.getBoundingClientRect();
        var hx   = rect.left + rect.width  / 2;
        var hy   = rect.top  + rect.height / 2;

        var dx   = hx - mouse.x;
        var dy   = hy - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < AVOID_RADIUS && dist > 0.5) {
          var t        = 1 - dist / AVOID_RADIUS;
          var eased    = t * t * (3 - 2 * t);
          var strength = eased * FLEE_STRENGTH;
          state.tx = (dx / dist) * strength;
          state.ty = (dy / dist) * strength;
        } else {
          state.tx = 0;
          state.ty = 0;
        }

        var lerpSpeed = (state.tx !== 0 || state.ty !== 0) ? LERP_TOWARD : LERP_RETURN;
        state.x += (state.tx - state.x) * lerpSpeed;
        state.y += (state.ty - state.y) * lerpSpeed;

        fish.style.translate = state.x.toFixed(2) + 'px ' + state.y.toFixed(2) + 'px';
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  $(function () {
    var fish1 = buildFish();
    var fish2 = buildFish();

    var head1 = fish1.querySelector('.koiCoil:nth-of-type(15)');
    var head2 = fish2.querySelector('.koiCoil:nth-of-type(15)');

    trackDepth(fish1, head1);
    trackDepth(fish2, head2);

    startFishRipples(fish1, head1);
    startFishRipples(fish2, head2);

    startBurstRipples(head1);
    startBurstRipples(head2);

    initCursorAvoidance([fish1, fish2], [head1, head2]);
  });

}());
