(function () {
  var W = 960, H = 720, wide = window.matchMedia('(min-width: 800px)').matches;
  var sheet = wide ? 'paper.css?v=3' : 'paper-mobile.css?v=2';
  var frames = [];
  function room() { var bar = document.querySelector('.bar'); return bar ? bar.getBoundingClientRect().height : 0; }
  function fit() {
    var barH = room();
    frames.forEach(function (f) {
      if (!wide) return;
      var availW = f.host.parentElement.clientWidth - 48;
      var availH = window.innerHeight - barH - 40;
      var s = Math.max(0.5, Math.min(availW / W, availH / H));
      f.host.style.width = (W * s) + 'px';
      f.host.style.height = (H * s) + 'px';
      f.body.style.transform = 'scale(' + s + ')';
    });
    document.querySelectorAll('section.project').forEach(function (sec) { sec.style.scrollMarginTop = barH + 'px'; });
  }
  document.querySelectorAll('section.project > .page').forEach(function (page) {
    var host = document.createElement('div');
    host.className = 'ppage';
    page.parentNode.insertBefore(host, page);
    var root = host.attachShadow({ mode: 'open' });
    var link = document.createElement('link'); link.rel = 'stylesheet'; link.href = sheet;
    var body = document.createElement('div'); body.className = 'pbody';
    if (wide) { body.style.transformOrigin = '0 0'; host.style.overflow = 'hidden'; }
    var sec = document.createElement('section'); sec.className = 'project';
    body.style.visibility = 'hidden'; link.onload = function () { body.style.visibility = ''; };
    sec.appendChild(page); body.appendChild(sec); root.appendChild(link); root.appendChild(body);
    frames.push({ host: host, body: body });
  });
  document.documentElement.classList.add(wide ? 'paged' : 'flowed');
  fit();
  window.addEventListener('resize', fit);
  if (location.hash) { var t = document.querySelector(location.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 300); }
})();
