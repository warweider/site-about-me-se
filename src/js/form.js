// Contact form: checks the fields in the browser and, if they are valid,
// opens a draft in the visitor's email app (mailto). Nothing is sent to a
// server. Error texts come from data-* attributes in the current language.
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var status = form.querySelector('.form-status');

  function message(key) {
    return form.getAttribute('data-err-' + key) || '';
  }

  function check(name, value) {
    if (name === 'name') {
      if (!value) return message('name-required');
      if (value.length < 2 || value.length > 80) return message('name-length');
    }
    if (name === 'email') {
      if (!value) return message('email-required');
      if (!EMAIL_RE.test(value)) return message('email-invalid');
    }
    if (name === 'message') {
      if (!value) return message('message-required');
      if (value.length < 10 || value.length > 2000) return message('message-length');
    }
    return '';
  }

  function show(field, error) {
    var box = document.getElementById(field.id + '-error');
    // textContent, never innerHTML: input is not treated as HTML.
    box.textContent = error;
    if (error) {
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = '';
    var fields = ['name', 'email', 'message'].map(function (n) {
      return form.elements[n];
    });
    var firstInvalid = null;

    fields.forEach(function (field) {
      var error = check(field.name, field.value.trim());
      show(field, error);
      if (error && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var text = form.elements.message.value.trim();
    var subject = form.getAttribute('data-subject') + ': ' + name;
    var body = text + '\n\n' + name + ' <' + email + '>';
    var url = 'mailto:' + form.getAttribute('data-to') +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    status.textContent = form.getAttribute('data-success');
    window.location.href = url;
  });

  fields = null;
  form.addEventListener('input', function (event) {
    if (event.target.getAttribute('aria-invalid') === 'true') {
      show(event.target, check(event.target.name, event.target.value.trim()));
    }
  });
})();
