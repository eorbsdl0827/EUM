/* 이음 웹사이트 안 프로토타입: 화면 크기 맞추기, 바깥 페이지에서 화면 바꾸기, 교감 모드에서 말 걸기, 밤 화면 따라가기 */
{
  const root = document.documentElement;
  const isApp = root.classList.contains('embed-app');
  const W = isApp ? 402 : 1024, H = isApp ? 874 : 600;
  /* the home screen fills its bezel edge to edge (cover); the phone keeps its whole screen in view (contain) */
  const fit = () => root.style.setProperty('--fit', (isApp ? Math.min : Math.max)(innerWidth / W, innerHeight / H).toFixed(4));
  addEventListener('resize', fit);
  fit();
  /* tell the page which screen is showing, so its buttons can follow taps made inside the screen */
  /* (the prototype moves with history.replaceState, which fires no event, so the hash is read on a slow beat) */
  let at = null;
  setInterval(() => {
    const h = decodeURIComponent(location.hash).slice(1);
    if (h !== at && parent !== window) { at = h; parent.postMessage({ ieumAt: h }, '*'); }
  }, 400);
  let typeT = 0;
  addEventListener('message', (e) => {
    const d = e.data || {};
    /* evening: the page's dark mode turns on the screen's own night look */
    if (d.ieumTheme === 'dark' || d.ieumTheme === 'light') {
      const t = document.getElementById('darkTog'), dark = d.ieumTheme === 'dark';
      if (t && t.checked !== dark) { t.checked = dark; t.dispatchEvent(new Event('change')); }
      return;
    }
    /* 교감 모드: the prototype's own talk box sits outside the screen, so the page types into it from its buttons */
    const box = document.querySelector('.talkbox');
    if (box && typeof d.ieumSay === 'string' && d.ieumSay.trim()) {
      const inp = box.querySelector('input'), s = d.ieumSay.trim().slice(0, 60);
      clearInterval(typeT); clearTimeout(typeT);
      let n = 0;
      typeT = setInterval(() => {
        inp.value = s.slice(0, ++n); inp.dispatchEvent(new Event('input'));
        if (n >= s.length) { clearInterval(typeT); typeT = setTimeout(() => box.dispatchEvent(new Event('submit', { cancelable: true })), 450); }
      }, 90);
      return;
    }
    if (box && d.ieumRest) { const r = box.querySelector('.rest'); if (r) r.click(); return; }
    const id = d.ieumGo;
    if (typeof id !== 'string' || !/^[A-Z]-\d{2}/.test(id)) return;
    const b = document.createElement('button');
    b.hidden = true; b.dataset.go = id;
    document.body.appendChild(b); b.click(); b.remove();
    setTimeout(() => {
      if (decodeURIComponent(location.hash).slice(1).split(':')[0] !== id.split(':')[0]) {
        location.replace(location.pathname + '#' + encodeURIComponent(id));
        location.reload();
      }
    }, 80);
  });
}
