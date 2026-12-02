// Language: remembers the language the visitor chose. On the entry page
// (script tag with data-entry) it opens the saved language right away.
(function () {
  var LANGS = ['kk', 'ru', 'en'];

  function getSaved() {
    try {
      return localStorage.getItem('lang');
    } catch (e) {
      return null;
    }
  }

  var script = document.currentScript;
  if (script && script.hasAttribute('data-entry')) {
    var saved = getSaved();
    if (LANGS.indexOf(saved) !== -1) {
      window.location.replace(saved + '/index.html');
      return;
    }
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-lang-link]');
    if (!link) return;
    var lang = link.getAttribute('data-lang-link');
    if (LANGS.indexOf(lang) === -1) return;
    try {
      localStorage.setItem('lang', lang);
    } catch (e) {
      // Not saved in private mode; the link still works.
    }
  });
})();
