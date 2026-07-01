(function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initCoin() {
    var canvas = document.getElementById('hax-hero-coin');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, rect.width) * dpr;
      canvas.height = Math.max(320, rect.height) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function ellipsePath(ctx, x, y, rx, ry) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    }

    function drawCoinText(ctx, label, r, squeeze) {
      if (squeeze < 0.30) return;

      ctx.save();
      ctx.scale(squeeze, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '900 ' + Math.floor(r * (label === 'VEDA' ? 0.34 : 0.43)) + 'px "Inter", "Segoe UI", sans-serif';
      ctx.letterSpacing = Math.floor(r * 0.032) + 'px';

      var grad = ctx.createLinearGradient(-r * .65, -r * .35, r * .65, r * .42);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(.18, '#cccccc');
      grad.addColorStop(.42, '#f0f0f0');
      grad.addColorStop(.68, '#999999');
      grad.addColorStop(1, '#ffffff');

      ctx.lineWidth = Math.max(5, r * 0.045);
      ctx.strokeStyle = 'rgba(0,0,0,.9)';
      ctx.shadowColor = 'rgba(255,255,255,.15)';
      ctx.shadowBlur = 9;
      ctx.shadowOffsetX = -2;
      ctx.shadowOffsetY = -2;
      ctx.strokeText(label, 0, 3);

      ctx.shadowColor = 'rgba(0,0,0,.72)';
      ctx.shadowBlur = 13;
      ctx.shadowOffsetX = 3;
      ctx.shadowOffsetY = 5;
      ctx.fillStyle = grad;
      ctx.fillText(label, 0, 2);

      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineWidth = Math.max(1, r * 0.011);
      ctx.strokeStyle = 'rgba(0,0,0,.82)';
      ctx.strokeText(label, 0, 2);

      ctx.strokeStyle = 'rgba(0,0,0,.85)';
      ctx.lineWidth = Math.max(1.4, r * 0.012);
      ctx.beginPath();
      ctx.moveTo(-r * .46, -r * .34);
      ctx.lineTo(-r * .18, -r * .39);
      ctx.lineTo(0, -r * .31);
      ctx.lineTo(r * .18, -r * .39);
      ctx.lineTo(r * .46, -r * .34);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * .34, r * .35);
      ctx.lineTo(r * .34, r * .35);
      ctx.stroke();
      ctx.restore();
    }

    var flipStart = 0;
    var flipDuration = 1200;
    var pauseDuration = 2000;
    var totalCycle = (flipDuration + pauseDuration) * 2;

    function draw(t) {
      var w = canvas.clientWidth || 520;
      var h = canvas.clientHeight || 520;
      ctx.clearRect(0, 0, w, h);

      var cx = w / 2;
      var cy = h / 2;

      var r = Math.min(w, h) * 0.30;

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

      var c = Math.cos(angle);
      var s = Math.sin(angle);
      var visible = Math.abs(c);
      var side = r * 0.25;
      var rx = Math.max(r * visible, side * 0.58);
      var ry = r * 0.92;
      var label = angle > Math.PI * 0.5 ? 'HAX' : 'VEDA';
      var faceScale = rx / r;

      var floatY = Math.sin(t * 0.0006) * 10 + Math.sin(t * 0.0012) * 4;

      ctx.save();
      ctx.translate(cx + s * side * .35, cy + r * 1.08 + floatY * 0.15);
      ctx.scale(1, 0.24);
      ellipsePath(ctx, 0, 0, r * (0.72 + visible * 0.55), r * .32);
      ctx.fillStyle = 'rgba(0,0,0,0.12)';
      ctx.filter = 'blur(13px)';
      ctx.fill();
      ctx.restore();
      ctx.filter = 'none';

      ctx.save();
      ctx.translate(cx, cy + floatY);

      var wallOffset = s * side;
      for (var i = 18; i >= -18; i--) {
        var p = i / 18;
        var x = wallOffset * p;
        ellipsePath(ctx, x, 0, rx + Math.abs(s) * side * .20, ry);
        var sideGrad = ctx.createLinearGradient(-rx - side, -ry, rx + side, ry);
        sideGrad.addColorStop(0, '#000000');
        sideGrad.addColorStop(.22, '#1a1a1a');
        sideGrad.addColorStop(.48, '#0d0d0d');
        sideGrad.addColorStop(.74, '#555555');
        sideGrad.addColorStop(1, '#000000');
        ctx.fillStyle = sideGrad;
        ctx.globalAlpha = 0.20;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (Math.abs(s) > 0.18) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,.30)';
        ctx.lineWidth = Math.max(1, r * .006);
        for (var y = -ry * .86; y <= ry * .86; y += r * .095) {
          ctx.beginPath();
          ctx.moveTo(-rx - Math.abs(s) * side * .34, y);
          ctx.lineTo(rx + Math.abs(s) * side * .34, y + s * 3);
          ctx.stroke();
        }
        ctx.restore();
      }

      var face = ctx.createRadialGradient(-rx * .38, -ry * .50, r * .06, 0, 0, Math.max(rx, ry) * 1.05);
      face.addColorStop(0, '#3a3a3a');
      face.addColorStop(.30, '#1a1a1a');
      face.addColorStop(.70, '#0a0a0a');
      face.addColorStop(1, '#000000');
      ellipsePath(ctx, 0, 0, rx, ry);
      ctx.fillStyle = face;
      ctx.fill();

      ctx.lineWidth = Math.max(9, r * .065);
      ctx.strokeStyle = '#000000';
      ctx.stroke();
      ctx.lineWidth = Math.max(3, r * .024);
      ctx.strokeStyle = 'rgba(255,255,255,.70)';
      ctx.stroke();
      ellipsePath(ctx, 0, 0, rx * .78, ry * .78);
      ctx.lineWidth = Math.max(1.3, r * .012);
      ctx.strokeStyle = 'rgba(255,255,255,.25)';
      ctx.stroke();

      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,.35)';
      ctx.lineWidth = Math.max(1, r * .007);
      for (var k = 0; k < 48; k++) {
        var a = (Math.PI * 2 / 48) * k;
        var innerX = Math.cos(a) * rx * .87;
        var innerY = Math.sin(a) * ry * .87;
        var outerX = Math.cos(a) * rx * .94;
        var outerY = Math.sin(a) * ry * .94;
        ctx.beginPath();
        ctx.moveTo(innerX, innerY);
        ctx.lineTo(outerX, outerY);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ellipsePath(ctx, 0, 0, rx * .94, ry * .94);
      ctx.clip();
      var shine = ctx.createLinearGradient(-rx, -ry, rx, ry);
      shine.addColorStop(0, 'rgba(255,255,255,.15)');
      shine.addColorStop(.42, 'rgba(255,255,255,.02)');
      shine.addColorStop(.58, 'rgba(255,255,255,.08)');
      shine.addColorStop(1, 'rgba(0,0,0,.15)');
      ctx.fillStyle = shine;
      ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
      ctx.restore();

      drawCoinText(ctx, label, r, Math.max(0.38, faceScale));
      ctx.restore();
    }

    resize();
    window.addEventListener('resize', resize);
    if (prefersReducedMotion) {
      draw(0);
      return;
    }
    function loop(ts) {
      draw(ts);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCoin);
  else initCoin();
})();
