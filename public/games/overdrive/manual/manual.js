// Manual de Overdrive: índice que sigue la lectura, menú del índice en el teléfono y visor de capturas.
(function () {
  'use strict';
  var toc = document.querySelector('.toc');
  var btn = document.querySelector('.toc-btn');
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));

  // Índice en el teléfono: se abre con el botón y se cierra al elegir una sección.
  if (btn && toc) {
    btn.addEventListener('click', function () {
      var open = toc.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        toc.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Resalta en el índice la sección que se está leyendo.
  if ('IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('on'); });
        var a = byId[e.target.id];
        if (a) a.classList.add('on');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { obs.observe(s); });
  }

  // Visor: toca una captura para verla en grande; toca otra vez (o Esc) para cerrarla.
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  var big = document.createElement('img');
  big.alt = '';
  box.appendChild(big);
  document.body.appendChild(box);
  function close() { box.classList.remove('open'); big.removeAttribute('src'); }
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.querySelectorAll('.phone img').forEach(function (img) {
    img.setAttribute('tabindex', '0');
    function open() { big.src = img.currentSrc || img.src; big.alt = img.alt; box.classList.add('open'); }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(); });
  });
})();
