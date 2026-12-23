/* Google Analytics for every page. Put your Measurement ID here; nothing loads until it's set. */
(function () {
  var ID = 'G-XXXXXXXXXX';
  window.track = function (name, params) { if (window.gtag) window.gtag('event', name, params || {}); };
  if (!/^G-[A-Z0-9]{4,}$/.test(ID) || ID === 'G-XXXXXXXXXX' || location.protocol === 'file:') return;
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
})();
