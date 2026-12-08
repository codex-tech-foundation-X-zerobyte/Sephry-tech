/* Sephry Tech Corp v2 — dark mode, mobile nav, product carousel, contact form.
   Plain JS, no dependencies. */
(function () {
  'use strict';

  /* ---------- Dark mode ---------- */
  var themeToggle = document.getElementById('themeToggle');
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    if (themeToggle) {
      var dark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  if (themeToggle) {
    // Sync the button with the theme the inline head script already applied.
    applyTheme(currentTheme());
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('sephry-theme', next); } catch (e) { /* storage unavailable */ }
      applyTheme(next);
    });
  }

  /* ---------- Mobile nav ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var siteNav = document.getElementById('siteNav');

  function setMenu(open) {
    siteNav.classList.toggle('open', open);
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      setMenu(!siteNav.classList.contains('open'));
    });
    siteNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
  }

  /* ---------- Product carousel ---------- */
  var carousel = document.getElementById('productCarousel');
  if (carousel) {
    var viewport = document.getElementById('carouselViewport');
    var track = document.getElementById('carouselTrack');
    var slides = track.children;
    var total = slides.length;
    var dotsWrap = document.getElementById('carouselDots');
    var prevBtn = document.getElementById('carouselPrev');
    var nextBtn = document.getElementById('carouselNext');
    var pauseBtn = document.getElementById('carouselPause');
    var counter = document.getElementById('carouselCounter');
    var progressFill = document.getElementById('carouselProgressFill');
    var index = 0;
    var timer = null;
    var playing = true;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var AUTOPLAY_MS = 5600;
    var SWIPE_PX = 44;

    // Build dots
    var dots = [];
    for (var i = 0; i < total; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Show product ' + (i + 1) + ' of ' + total);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      (function (n) {
        dot.addEventListener('click', function () { goTo(n); restart(); });
      })(i);
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }

    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function fitHeight() {
      // The viewport animates its height to the active slide.
      viewport.style.height = slides[index].offsetHeight + 'px';
    }

    function render() {
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      for (var j = 0; j < total; j++) {
        dots[j].setAttribute('aria-selected', j === index ? 'true' : 'false');
        slides[j].setAttribute('aria-hidden', j === index ? 'false' : 'true');
      }
      if (counter) counter.textContent = pad(index + 1) + ' / ' + pad(total);
      if (progressFill) progressFill.style.width = ((index + 1) / total * 100) + '%';
      fitHeight();
    }

    function goTo(n) {
      index = ((n % total) + total) % total;
      render();
    }

    function start() {
      if (reduced || !playing) return;
      stop();
      timer = window.setInterval(function () { goTo(index + 1); }, AUTOPLAY_MS);
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }
    function restart() { if (playing) start(); }
    function setPlaying(value) {
      playing = value;
      if (pauseBtn) {
        // Round icon button, as in the design: pause bars / play triangle.
        pauseBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
        pauseBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay');
      }
      if (playing) { start(); } else { stop(); }
    }

    prevBtn.addEventListener('click', function () { goTo(index - 1); restart(); });
    nextBtn.addEventListener('click', function () { goTo(index + 1); restart(); });
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () { setPlaying(!playing); });
    }

    // NOTE: only the pause button (or prefers-reduced-motion) stops autoplay.
    // A tap, hover or focus must NOT stall it.

    // Keyboard navigation.
    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { goTo(index - 1); restart(); }
      if (e.key === 'ArrowRight') { goTo(index + 1); restart(); }
    });

    // Swipe support.
    var touchX = null;
    track.addEventListener('touchstart', function (e) {
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > SWIPE_PX) {
        goTo(index + (dx < 0 ? 1 : -1));
        restart();
      }
      touchX = null;
    }, { passive: true });

    // Re-fit the viewport when the layout changes or assets arrive.
    window.addEventListener('resize', fitHeight);
    window.addEventListener('load', fitHeight);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitHeight(); });
    }

    render();
    start();
  }

  /* ---------- Contact form: build a mailto link ----------
     The form sends to codextech71@gmail.com (Samuel's decision);
     the displayed address on the page stays okpalachimaobi55@gmail.com. */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements['name'].value.trim();
      var email = form.elements['email'].value.trim();
      var message = form.elements['message'].value.trim();
      var subject = encodeURIComponent('Website enquiry from ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      );
      window.location.href = 'mailto:codextech71@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
})();
