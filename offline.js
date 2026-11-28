'use strict';
/* Offline support: registers the service worker and lets the user download the scanner (OCR) for offline use. */
(() => {
  const OCR_CACHE = 'woordje-ocr-v1';
  const supported = 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1');
  if (!supported) return;
  const box = $('#offBox'), st = $('#offStatus'), btn = $('#offBtn');
  const langUrl = () => new URL('vendor/tesseract/lang/nld.traineddata.gz', location.href).href;
  async function ocrReady() { try { const c = await caches.open(OCR_CACHE); return !!(await c.match(langUrl())); } catch { return false; } }
  async function refresh() {
    box.hidden = false;
    const ready = await ocrReady();
    st.textContent = ready ? 'Works offline. Scanner downloaded.' : 'Works offline, except scanning.';
    btn.hidden = ready; btn.disabled = false; btn.textContent = 'Download scanner (11 MB)';
  }
  btn.onclick = async () => {
    const reg = await navigator.serviceWorker.ready; if (!reg.active) return;
    if (!navigator.onLine) { toast('Connect to the internet to download the scanner.'); return; }
    btn.disabled = true; btn.textContent = 'Downloading…';
    const ch = new MessageChannel();
    ch.port1.onmessage = (e) => {
      if (e.data.error) { toast('Download failed. Try again on a better connection.'); refresh(); }
      else if (e.data.ok) { toast('Scanner ready for offline use.'); refresh(); }
      else btn.textContent = 'Downloading ' + e.data.done + '/' + e.data.total + '…';
    };
    reg.active.postMessage({ type: 'cache-ocr' }, [ch.port2]);
  };
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(refresh).catch(() => {});
  window.addEventListener('online', refresh); window.addEventListener('offline', refresh);
})();
