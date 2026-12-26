(() => {
  const C = window.DRTK; const root = document.documentElement; let saved = null; try { saved = localStorage.getItem('lang'); } catch { /* sin guardar */ }
  function set(l) {
    root.lang = l;
    document.querySelectorAll('[data-fr]').forEach((e) => { e.dataset.es ??= e.innerHTML; e.innerHTML = l === 'fr' ? e.dataset.fr : e.dataset.es; });
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = l === 'fr' ? root.dataset.titleFr : root.dataset.titleEs;
    document.querySelectorAll('[data-dl]').forEach((a) => { const x = C[a.dataset.dl]; a.href = x.url; a.querySelector('small').textContent = `${l === 'fr' ? 'Version' : 'Versión'} ${x.version} · ${x.size}`; });
  }
  root.dataset.titleEs ??= document.title;
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => { set(b.dataset.lang); try { localStorage.setItem('lang', b.dataset.lang); } catch { /* sin guardar */ } }));
  document.querySelectorAll('[data-kofi]').forEach((a) => { a.href = C.kofi; });
  const v = document.querySelector('#video button');
  if (v) v.addEventListener('click', () => {
    const f = document.createElement('iframe'); f.title = 'DR ToolKit'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.allowFullscreen = true;
    f.src = `https://www.youtube-nocookie.com/embed/${C.video}?autoplay=1&rel=0&hl=${root.lang}`; v.replaceWith(f); f.focus();
  });
  set(saved === 'fr' || saved === 'es' ? saved : (navigator.language || 'es').toLowerCase().startsWith('fr') ? 'fr' : 'es');
})();
