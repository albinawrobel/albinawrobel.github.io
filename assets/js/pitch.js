/* The "Pitch me a problem" form.
   If a form link is set in _config.yml (pitch_form), answers are sent there and
   the page shows a thank-you. If not, it opens an email with the answers filled in. */
(function () {
  var form = document.getElementById('pitch-form');
  if (!form) return;
  var status = document.getElementById('pitch-status');
  var thanks = document.getElementById('pitch-thanks');
  var btn = document.getElementById('pitch-send');
  var endpoint = form.getAttribute('data-endpoint') || '';
  var to = form.getAttribute('data-email') || '';

  function labelFor(el) {
    var l = form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace('(optional)', '').trim() : el.name;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    if (!endpoint) {
      var lines = [];
      form.querySelectorAll('input[type=text],input[type=email],select,textarea').forEach(function (el) {
        if (el.name === '_gotcha' || !el.value) return;
        lines.push(labelFor(el) + '\n' + el.value + '\n');
      });
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('A problem for you to solve') +
        '&body=' + encodeURIComponent(lines.join('\n'));
      status.textContent = 'Your email app should open with your answers filled in. Press send there to finish.';
      return;
    }

    btn.disabled = true;
    status.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error('bad response');
        form.hidden = true;
        thanks.hidden = false;
        thanks.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.gtag) gtag('event', 'pitch_submit', { page_path: location.pathname, transport_type: 'beacon' });
        if (window.clarity) clarity('event', 'pitch_submit');
      })
      .catch(function () {
        btn.disabled = false;
        status.textContent = 'Something went wrong and your pitch was not sent. Please try again, or email ' + to + '.';
      });
  });
})();
