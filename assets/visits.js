(() => {
  'use strict';
  // Public GoatCounter site code, never an API key.
  const site = 'khindustrial';
  const root = document.querySelector('[data-visits]');
  if (!root) return;
  const fi = document.documentElement.lang === 'fi';
  const label = (a,b) => fi ? a : b;
  const total = root.querySelector('output');
  const status = root.querySelector('[data-status]');
  const read = root.querySelector('[data-read]');
  const allow = root.querySelector('[data-allow]');
  const stop = root.querySelector('[data-stop]');
  const path = location.pathname.replace(/index\.html$/, '');
  const live = location.origin === 'https://khindustrial.com' &&
    window.top === window && !navigator.webdriver &&
    /^\/(en\/)?(kh-tassunjaljet\/|kh-disc-golf\/(privacy\/|updates\/)?|)$/.test(path) &&
    document.querySelector('link[rel=canonical]')?.href === location.origin + path &&
    !new URLSearchParams(location.search).has('kh-test');
  if (!live || !/^[a-z0-9][a-z0-9-]{0,61}$/.test(site)) {
    status.textContent = label('Mittaus ei ole käytössä.', 'Measurement is off.');
    return;
  }
  const base = 'https://' + site + '.goatcounter.com';
  const key = 'kh-analytics-v1';
  const blocked = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  const opts = {credentials:'omit', referrerPolicy:'no-referrer', redirect:'error', cache:'no-store'};
  let sent = false;
  let controller;
  function consent() {
    try { return !blocked && sessionStorage.getItem(key) === 'yes'; }
    catch { return false; }
  }
  async function display() {
    if (read.disabled) return;
    read.disabled = true;
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 6000);
    try {
      const response = await fetch(base + '/counter/TOTAL.json', {...opts,signal:abort.signal});
      if (!response.ok) throw Error();
      const {count} = await response.json();
      if (typeof count !== 'string' || !/^(?:\d+|\d{1,3}(?:[,\.\s]\d{3})+)$/.test(count)) throw Error();
      const value = Number(count.replace(/\D/g,''));
      if (!Number.isSafeInteger(value)) throw Error();
      total.textContent = value.toLocaleString(fi?'fi-FI':'en-GB');
      read.hidden = true;
    } catch {
      total.textContent = label('Ei saatavilla', 'Unavailable');
    } finally {
      clearTimeout(timer);
      read.disabled = false;
    }
  }
  function source() {
    try {
      const host = new URL(document.referrer).hostname.replace(/^www\./,'');
      if (['google.fi','google.com','bing.com','duckduckgo.com','youtube.com','facebook.com','instagram.com','linkedin.com','chatgpt.com'].includes(host)) return 'https://' + host;
    } catch {}
    return '';
  }
  function measure() {
    if (sent || !consent() || document.visibilityState !== 'visible' || document.prerendering) return;
    sent = true;
    const url = new URL(base + '/count');
    url.searchParams.set('p', path);
    const ref = source();
    if (ref) url.searchParams.set('r', ref);
    controller = new AbortController();
    fetch(url, {...opts,mode:'cors',signal:controller.signal}).catch(() => {});
    display();
  }
  function refresh() {
    const active = consent();
    allow.hidden = active || blocked;
    stop.hidden = !active;
    status.textContent = active ? label('Mittaus sallittu tässä välilehdessä.', 'Enabled in this tab.') :
      label('Mittaus pois käytöstä.', 'Measurement off.');
    if (active) measure();
  }
  read.hidden = false;
  read.onclick = display;
  allow.onclick = () => {
    try { sessionStorage.setItem(key,'yes'); } catch {}
    refresh();
    if (consent()) stop.focus();
    else status.textContent = label('Lupaa ei voitu tallentaa. Mittaus on pois käytöstä.', 'Permission could not be saved. Measurement is off.');
  };
  stop.onclick = () => {
    controller?.abort();
    try { sessionStorage.removeItem(key); } catch {}
    refresh();
    allow.focus();
  };
  document.addEventListener('visibilitychange',measure);
  window.addEventListener('pageshow',refresh);
  refresh();
})();