(() => {
  const jump = document.querySelector('.tj-jump');
  const toggle = jump.querySelector('button');
  const index = document.getElementById('trail-index');
  const compact = matchMedia('(max-width: 800px)');
  function expand(open) {
    toggle.hidden = !compact.matches;
    index.hidden = compact.matches && !open;
    toggle.setAttribute('aria-expanded', String(!index.hidden));
  }
  expand(false);
  compact.addEventListener('change', () => expand(false));
  toggle.addEventListener('click', () => expand(index.hidden));
  jump.addEventListener('keydown', event => {
    if (compact.matches && event.key === 'Escape') {
      expand(false);
      toggle.focus();
    }
  });
  index.addEventListener('click', event => {
    if (event.target.closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey) expand(false);
  });

  const header = document.querySelector('.site-header');
  function offset() {
    document.documentElement.style.setProperty('--trail-offset', (header.offsetHeight + 14) + 'px');
  }
  offset();
  new ResizeObserver(offset).observe(header);
})();
