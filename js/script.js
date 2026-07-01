(function () {
  // ── Page Transitions: fade in on load, fade out before internal nav ──
  // Self-contained, no dependencies, respects reduced-motion.
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    var overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay';
    document.documentElement.appendChild(overlay);

    // Fade the overlay out once the page is ready to be seen.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.add('fade-out');
      });
    });

    // Intercept clicks on internal links (same-site .html pages) to fade
    // out smoothly before navigating, instead of an abrupt hard cut.
    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a');
      if (!link) return;

      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return; // anchors: no transition
      if (link.target === '_blank' || link.hasAttribute('download')) return;
      if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || href.indexOf('http') === 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // user wants new tab — don't intercept

      e.preventDefault();
      overlay.classList.remove('fade-out');
      overlay.classList.add('fade-in');
      setTimeout(function () {
        window.location.href = href;
      }, 280);
    });
  }

  // ── Active Nav Link ──
  var currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (
      currentPath.endsWith(href) ||
      (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('/index.html') || currentPath.endsWith('/')))
    ) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });

  // ── Mobile Menu with ARIA ──
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('closeBtn');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      mobileMenu.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    }
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── Scroll Reveal with IntersectionObserver ──
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function () { entry.target.classList.add('visible'); }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // ── Navbar Shrink on Scroll (+ light-mode while over the HAX light hero) ──
  var navbar = document.getElementById('navbar');
  var haxHero = document.getElementById('hax-hero');
  if (navbar) {
    function syncNavbarState() {
      if (window.pageYOffset > 60) {
        navbar.classList.add('scrolled');
        navbar.classList.remove('on-light');
      } else {
        navbar.classList.remove('scrolled');
        if (haxHero) navbar.classList.add('on-light');
      }
    }
    if (haxHero) navbar.classList.add('on-light');
    window.addEventListener('scroll', syncNavbarState);
  }

  // ── Mouse Parallax on Glass Cards ──
  var cards = document.querySelectorAll('.work-card, .svc-card');
  if (cards.length && window.innerWidth > 768) {
    document.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 12;
      var y = (e.clientY / window.innerHeight - 0.5) * 8;
      cards.forEach(function (card, i) {
        var depth = 1 + (i % 3) * 0.3;
        card.style.transform = 'translate3d(' + (x * 0.08 * depth) + 'px, ' + (y * 0.06 * depth) + 'px, 0)';
      });
    });
  }

  // ── Certificate Lightbox ──
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.cert-card[data-src]').forEach(function (card) {
      card.addEventListener('click', function () {
        var src = card.getAttribute('data-src');
        var img = card.querySelector('.cert-card-img img');
        if (!src || !img || img.naturalWidth === 0) return;
        lightboxImg.setAttribute('src', src);
        lightbox.removeAttribute('hidden');
        requestAnimationFrame(function () { lightbox.classList.add('open'); });
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(function () { lightbox.setAttribute('hidden', ''); }, 300);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  // ── Performance: debounce resize ──
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      // noop - just prevents excessive recalc
    }, 250);
  });

})();
