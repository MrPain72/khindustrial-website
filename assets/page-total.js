(async () => {
  const output = document.querySelector('[data-visits] output');
  if (!output) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch('/_kh/total.json', {
      credentials:'omit', referrerPolicy:'no-referrer', redirect:'error', signal:controller.signal
    });
    if (!response.ok) throw Error();
    const {count} = await response.json();
    if (!Number.isSafeInteger(count) || count < 0) throw Error();
    output.textContent = count.toLocaleString(document.documentElement.lang === 'fi' ? 'fi-FI' : 'en-GB');
    output.hidden = false;
  } catch {
    output.parentElement.hidden = true;
  } finally { clearTimeout(timer); }
})();
