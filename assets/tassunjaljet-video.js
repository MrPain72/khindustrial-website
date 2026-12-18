document.querySelectorAll('[data-tj-video]').forEach((container) => {
  const button = container.querySelector('[data-load-video]');
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = container.dataset.title || 'KH Tassunjäljet video';
    frame.src = 'https://www.youtube-nocookie.com/embed/Fi9HPnxJFLY';
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    container.replaceChildren(frame);
    frame.focus();
  }, { once: true });
});
