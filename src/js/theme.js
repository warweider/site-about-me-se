// Theme: applies the saved theme as early as possible (this file is loaded
// in <head>) and handles the toggle button. Without a saved choice the
// system setting (prefers-color-scheme) is used.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  function getSaved() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Private mode: the theme still changes, it is just not remembered.
    }
  }

  function current() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  var saved = getSaved();
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    button.setAttribute('aria-pressed', String(current() === 'dark'));
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      save(next);
      button.setAttribute('aria-pressed', String(next === 'dark'));
    });
  });
})();
