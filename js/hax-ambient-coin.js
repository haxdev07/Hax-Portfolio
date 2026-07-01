(function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isSmallScreen = window.innerWidth < 768;

  function initAmbientCoin() {
    var canvas = document.getElementById('hax-ambient-coin');
    if (!canvas || isSmallScreen) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(260, rect.width) * dpr;
      canvas.height = Math.max(260, rect.height) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    var flipStart = 0;
    var flipDuration = 1200;
    var pauseDuration = 2200;
    var totalCycle = (flipDuration + pauseDuration) * 2;

    function draw(t) {
      var w = canvas.clientWidth || 380;
      var h = canvas.clientHeight || 380;
      ctx.clearRect(0, 0, w, h);
      var cx = w / 2;
      var cy = h / 2;

      var r = Math.min(w, h) * 0.31;

      var elapsed = t - flipStart;
      var phase = elapsed % totalCycle;

      var angle = 0;
      if (!prefersReducedMotion) {
        if (phase < flipDuration) {
          var p = phase / flipDuration;
          var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          angle = eased * Math.PI;
        } else if (phase < flipDuration + pauseDuration) {
          angle = Math.PI;
        } else if (phase < flipDuration * 2 + pauseDuration) {
          var p = (phase - flipDuration - pauseDuration) / flipDuration;
          var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          angle = Math.PI - eased * Math.PI;
        } else {
          angle = 0;
        }
      }
      var raw = Math.cos(angle);
      var faceWidth = Math.max(0.08, Math.abs(raw));
      var faceSign = raw >= 0 ? 1 : -1;

      var floatY = Math.sin(t * 0.0005) * 8 + Math.sin(t * 0.001) * 3;

      ctx.save();
      ctx.translate(cx, cy + floatY);
      ctx.scale(faceWidth, 1);

      for (var i = 14; i >= 0; i--) {
        var offset = (i - 7) * (r * .20 / 14) * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(offset, i * 0.08, r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 ? '#000000' : '#1a1a1a';
        ctx.fill();
      }

      var grd = ctx.createRadialGradient(-r * .35, -r * .45, r * .1, 0, 0, r * 1.15);
      grd.addColorStop(0, '#2a2a2a');
      grd.addColorStop(.5, '#0d0d0d');
      grd.addColorStop(1, '#000000');
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.lineWidth = Math.max(5, r * .052);
      ctx.strokeStyle = '#000000';
      ctx.stroke();
      ctx.lineWidth = Math.max(1.5, r * .016);
      ctx.strokeStyle = 'rgba(255,255,255,.50)';
      ctx.stroke();

      if (faceWidth > .23) {
        ctx.save();
        ctx.scale(faceSign, 1);
        ctx.font = '900 ' + Math.floor(r * .40) + 'px "Inter", "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        var letter = ctx.createLinearGradient(-r * .7, -r * .35, r * .7, r * .45);
        letter.addColorStop(0, '#ffffff');
        letter.addColorStop(.45, '#cccccc');
        letter.addColorStop(1, '#ffffff');
        ctx.fillStyle = letter;
        ctx.shadowColor = 'rgba(0,0,0,.6)';
        ctx.shadowBlur = 8;
        ctx.fillText(angle > Math.PI * 0.5 ? 'HAX' : 'VEDA', 0, 4);
        ctx.restore();
      }
      ctx.restore();
    }

    resize();
    window.addEventListener('resize', resize);
    if (prefersReducedMotion) {
      draw(0);
      return;
    }
    function loop(ts) { draw(ts); requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAmbientCoin);
  else initAmbientCoin();
})();
