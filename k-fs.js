// Full-screen button for the games: a small round button in the corner that fills the whole screen.
(function () {
  const can = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  if (!can) return;
  const b = document.createElement('button');
  b.type = 'button'; b.setAttribute('aria-label', 'Full screen');
  b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9999;width:46px;height:46px;border-radius:50%;border:0;background:rgba(29,33,51,.72);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.3)';
  const draw = () => { const on = !!(document.fullscreenElement || document.webkitFullscreenElement);
    b.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${on ? '<path d="M9 3v6H3M21 9h-6V3M3 15h6v6M15 21v-6h6"/>' : '<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>'}</svg>`; };
  b.onclick = () => { const d = document, el = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    else { const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); if (r && r.catch) r.catch(() => {}); } };
  document.addEventListener('fullscreenchange', () => { draw(); window.dispatchEvent(new Event('resize')); });
  document.addEventListener('webkitfullscreenchange', () => { draw(); window.dispatchEvent(new Event('resize')); });
  draw(); (document.body ? Promise.resolve() : new Promise(r => addEventListener('DOMContentLoaded', r))).then(() => document.body.appendChild(b));
})();
