// Verani — Film Grain
// Single fixed canvas, redraws noise at ~8fps.
// Add <script src="grain.js"></script> on every page.

(function () {
  var GRAIN_OPACITY = 0.032;
  var GRAIN_FPS     = 8;
  var GRAIN_DENSITY = 0.55;

  var canvas = document.createElement('canvas');
  var ctx    = canvas.getContext('2d');

  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:499;pointer-events:none;opacity:' + GRAIN_OPACITY + ';mix-blend-mode:screen;will-change:transform;';

  document.body.appendChild(canvas);

  var W, H;
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function drawGrain() {
    var imageData = ctx.createImageData(W, H);
    var data = imageData.data;
    for (var i = 0, total = W * H; i < total; i++) {
      if (Math.random() > GRAIN_DENSITY) continue;
      var v = (Math.random() * 180 + 60) | 0;
      var idx = i * 4;
      data[idx] = data[idx+1] = data[idx+2] = v;
      data[idx+3] = 255;
    }
    ctx.putImageData(imageData, 0, 0);
  }

  var interval = 1000 / GRAIN_FPS, last = 0;
  function loop(ts) {
    if (ts - last >= interval) { last = ts; drawGrain(); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
