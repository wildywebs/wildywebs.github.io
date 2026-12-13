/* Intro de portada: bandas de ondas que suben, el sello cae como un tampón y vuela al logo. */
(function () {
  var raiz = document.documentElement;
  var intro = document.getElementById('intro');
  if (!intro || !raiz.classList.contains('con-intro')) return;
  clearTimeout(window.__introSeguro);

  var bandas = [].slice.call(intro.querySelectorAll('.banda'));
  var sello = intro.querySelector('.intro-sello');
  var anillo = intro.querySelector('.intro-anillo');
  var logo = document.querySelector('.cabecera .marca img');
  var acabado = false, anims = [];

  function anima(el, kf, op) { var a = el.animate(kf, op); anims.push(a); return a; }

  function fin() {
    if (acabado) return;
    acabado = true;
    anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    raiz.classList.remove('con-intro');
    intro.remove();
    document.removeEventListener('keydown', fin);
  }
  intro.addEventListener('click', fin);
  document.addEventListener('keydown', fin);

  var subir = 'cubic-bezier(.7,0,.2,1)';
  // 1. Las bandas suben una tras otra
  bandas.forEach(function (b, i) {
    anima(b, [{ transform: 'translateY(calc(100% + 80px))' }, { transform: 'translateY(0)' }],
      { duration: 650, delay: i * 170, easing: subir, fill: 'both' });
  });
  var tSello = bandas.length * 170 + 380;

  // 2. El sello cae y estampa
  anima(sello, [
    { transform: 'translate(-50%,-50%) scale(3.2) rotate(-120deg)', opacity: 0 },
    { transform: 'translate(-50%,-50%) scale(.92) rotate(4deg)', opacity: 1, offset: .8 },
    { transform: 'translate(-50%,-50%) scale(1) rotate(0)', opacity: 1 }
  ], { duration: 420, delay: tSello, easing: 'cubic-bezier(.55,0,.9,.4)', fill: 'both' });
  anima(anillo, [
    { transform: 'translate(-50%,-50%) scale(.7)', opacity: 1 },
    { transform: 'translate(-50%,-50%) scale(2.4)', opacity: 0 }
  ], { duration: 700, delay: tSello + 330, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
  anima(intro, [
    { transform: 'translate(0,0)' }, { transform: 'translate(-7px,5px)' }, { transform: 'translate(6px,-4px)' },
    { transform: 'translate(-3px,2px)' }, { transform: 'translate(0,0)' }
  ], { duration: 220, delay: tSello + 330 });

  // 3. Salida: el sello vuela al logo y las bandas se van hacia arriba
  var tSalida = tSello + 1050;
  setTimeout(function () {
    if (acabado) return;
    if (logo) {
      var r = logo.getBoundingClientRect(), s = sello.getBoundingClientRect();
      var dx = r.left + r.width / 2 - (s.left + s.width / 2);
      var dy = r.top + r.height / 2 - (s.top + s.height / 2);
      var k = r.width / s.width;
      anima(sello, [
        { transform: 'translate(-50%,-50%) scale(1) rotate(0)' },
        { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(' + k + ') rotate(360deg)' }
      ], { duration: 700, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' });
    }
    bandas.slice().reverse().forEach(function (b, i) {
      anima(b, [{ transform: 'translateY(0)' }, { transform: 'translateY(calc(-100% - 80px))' }],
        { duration: 620, delay: i * 120, easing: subir, fill: 'both' });
    });
    setTimeout(fin, 120 * (bandas.length - 1) + 720);
  }, tSalida);
})();
