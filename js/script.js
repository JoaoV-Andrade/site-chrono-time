(function () {
  // Slow, continuous sweep of the logo's tiny clock hands — purely decorative.
  var hourHand = document.querySelector('.hand-hour');
  var minuteHand = document.querySelector('.hand-minute');
  if (hourHand && minuteHand && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var start = performance.now();
    requestAnimationFrame(function spin(now) {
      var elapsed = (now - start) / 1000;
      hourHand.style.transform = 'rotate(' + (elapsed * 2) + 'deg)';
      minuteHand.style.transform = 'rotate(' + (-elapsed * 3.5) + 'deg)';
      requestAnimationFrame(spin);
    });
  }

  // Delegated listener so any WhatsApp group link (current or future) fires a Lead event.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="chat.whatsapp.com"]');
    if (!link) return;
    if (window.fbq) {
      window.fbq('track', 'Lead', { content_name: 'Grupo WhatsApp Chrono' });
    }
  });
})();
