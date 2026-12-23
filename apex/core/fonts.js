(function() {
 const FONTS = [
  { href: '/apex/vendor/fonts/atkinson.woff2' },
  { href: '/apex/vendor/fonts/atkinson-italic.woff2' },
  { href: '/apex/vendor/fonts/bricolage.woff2' },
  { href: '/apex/vendor/fonts/audiowide.woff2' },
 ];
 
 const html = FONTS
  .map(({ href }) =>
   `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`
  )
  .join('');
 
 document.head.insertAdjacentHTML('beforeend', html);
})();
