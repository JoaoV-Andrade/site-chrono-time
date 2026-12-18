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

  // Log WhatsApp CTA clicks to the console so it's easy to wire up
  // a pixel/analytics event here later without touching the markup.
  document.querySelectorAll('[data-whatsapp-cta]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.fbq) {
        window.fbq('track', 'Lead');
      }
      console.log('WhatsApp CTA clicked');
    });
  });
})();
