// Executa antes da pintura: JS ativo, tema salvo e tela de abertura (só na 1ª visita)
var root = document.documentElement;
root.classList.add('js');
try {
  var t = localStorage.getItem('alphanutri_theme');
  if (t === 'light' || t === 'dark') root.dataset.theme = t;
  var seen = localStorage.getItem('alphanutri_visited');
  var force = /[?&]splash\b/.test(location.search);       // use ?splash para rever a abertura
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ((!seen || force) && !calm) {
    root.classList.add('has-splash');
    setTimeout(function () { root.classList.remove('has-splash'); }, 4500); // trava de segurança
  }
} catch (e) {}
