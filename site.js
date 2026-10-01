/* 推しくらべ — legal pages: 見出しから目次を作る（本文には触れない） */
(function () {
  var toc = document.querySelector('.toc');
  var main = document.querySelector('main');
  if (!toc || !main) return;
  var heads = main.querySelectorAll('h2');
  if (!heads.length) return;
  var ol = document.createElement('ol');
  var links = [];
  heads.forEach(function (h, i) {
    if (!h.id) h.id = 's' + (i + 1);
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    ol.appendChild(li);
    links.push(a);
  });
  toc.appendChild(ol);
  var current = null, ticking = false;
  function update() {
    ticking = false;
    var line = window.innerHeight * 0.3, idx = -1;
    for (var i = 0; i < heads.length; i++) { if (heads[i].getBoundingClientRect().top <= line) idx = i; else break; }
    var next = idx >= 0 ? links[idx] : null;
    if (next === current) return;
    if (current) current.removeAttribute('aria-current');
    current = next;
    if (current) current.setAttribute('aria-current', 'true');
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
