// Mobile menu: the button shows and hides the navigation panel.
// Without JS the panel is always visible (see .js rules in style.css).
(function () {
  var button = document.querySelector('.menu-button');
  var panel = document.getElementById('site-nav');
  if (!button || !panel) return;

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();
