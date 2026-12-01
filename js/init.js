// Executa antes da pintura: marca o JS ativo e aplica o tema salvo (sem piscar)
document.documentElement.classList.add('js');
try {
  var t = localStorage.getItem('alphanutri_theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) {}
