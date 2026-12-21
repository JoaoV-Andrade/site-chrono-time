(function () {
  // Delegated listener so any WhatsApp group link (current or future) fires a Lead event.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="chat.whatsapp.com"]');
    if (!link) return;
    if (window.fbq) {
      window.fbq('track', 'Lead', { content_name: 'Grupo WhatsApp Chrono' });
    }
  });
})();
