/* "On this page" list beside articles and project pages, built from the headings. */
(function () {
  var box = document.querySelector('.toc');
  var heads = [].slice.call(document.querySelectorAll('.prose h2[id]'));
  if (!box || heads.length < 3) return;
  var nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'On this page');
  nav.innerHTML = '<b>On this page</b>';
  var links = heads.map(function (h) {
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    nav.appendChild(a);
    return a;
  });
  box.appendChild(nav);
  function mark() {
    var now = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) now = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === now); });
  }
  addEventListener('scroll', mark, { passive: true });
  mark();
})();
