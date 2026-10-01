// Mobile menu toggle
(function () {
  var header = document.getElementById('header');
  var burger = document.querySelector('.burger');
  if (!header || !burger) return;

  function setOpen(open) {
    header.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  burger.addEventListener('click', function () {
    setOpen(!header.classList.contains('is-open'));
  });

  // Close the menu after a navigation link is tapped
  header.querySelectorAll('.mobile-menu a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('is-open')) setOpen(false);
  });

  // Only one FAQ open at a time (matches the original accordion behaviour)
  var items = document.querySelectorAll('.accordion details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
