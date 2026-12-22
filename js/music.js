(function () {
  var KEY = 'bgm-state';
  var saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch (e) {}

  var a = document.createElement('audio');
  a.src = 'assets/nastelbom-ambient-cinematic-650925.mp3';
  a.loop = true;
  a.preload = 'auto';
  a.volume = 0.9;

  var b = document.createElement('button');
  b.type = 'button';
  b.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:50;background:none;border:1px solid currentColor;border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer;color:inherit';

  document.body.appendChild(a);
  document.body.appendChild(b);

  var wanted = !!saved.on;

  function label() { b.textContent = a.paused ? 'sound on' : 'sound off'; }
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ on: wanted, t: a.currentTime })); } catch (e) {}
  }
  function tryPlay() { a.play().catch(function () {}); }

  if (saved.t) {
    a.addEventListener('loadedmetadata', function () { a.currentTime = saved.t; }, { once: true });
  }

  a.addEventListener('play', label);
  a.addEventListener('pause', label);
  a.addEventListener('timeupdate', save);
  window.addEventListener('pagehide', save);

  b.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  b.addEventListener('click', function () {
    if (a.paused) { wanted = true; tryPlay(); } else { wanted = false; a.pause(); }
    save();
  });

  label();

  if (wanted) {
    tryPlay();
    document.addEventListener('pointerdown', function () {
      if (wanted && a.paused) tryPlay();
    }, { once: true });
  }
})();
