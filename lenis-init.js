/**
 * Плавный скролл Lenis для статических страниц портфолио.
 * Перед этим файлом подключите: lenis.min.js с CDN.
 */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* Скроллителлинг: scroll-snap + Lenis конфликтуют — страница без Lenis */
  if (location.pathname.indexOf('23-scrollytelling.html') !== -1) return;
  if (typeof Lenis === 'undefined') return;

  var lenis = new Lenis({
    duration: 1.4,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    smoothWheel: true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.5,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
})();
