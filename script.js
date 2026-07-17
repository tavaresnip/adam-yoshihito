document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('inview');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .cloud-item').forEach(function (el) {
    io.observe(el);
  });
});
