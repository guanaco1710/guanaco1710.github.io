(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  var btn = document.getElementById('lang');
  var nodes = document.querySelectorAll('[data-es][data-en]');

  function apply(lang) {
    nodes.forEach(function (el) {
      el.innerHTML = el.getAttribute('data-' + lang);
    });
    document.documentElement.lang = lang;
    btn.textContent = lang === 'es' ? 'EN' : 'ES';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var initial = saved || ((navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (initial !== 'es') apply(initial);

  btn.addEventListener('click', function () {
    apply(document.documentElement.lang === 'es' ? 'en' : 'es');
  });
})();
