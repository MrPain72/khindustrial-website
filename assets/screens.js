(() => {
  const box = document.querySelector('#zoom');
  const fi = document.documentElement.lang === 'fi';
  const compact = matchMedia('(max-width: 800px)');
  const groups = ['kirja', 'haku', 'ruoka', 'hoito'].map(id => {
    const section = document.getElementById(id);
    const pictures = [...section.querySelectorAll('.screen')];
    const slots = pictures.map(pic => {
      const slot = document.createTextNode('');
      pic.before(slot);
      return slot;
    });
    const gallery = document.createElement('div');
    gallery.className = 'topic-gallery';
    gallery.setAttribute('role','group');
    gallery.setAttribute('aria-label',section.querySelector('h2').textContent);
    const controls = document.createElement('div');
    const count = document.createElement('span');
    count.setAttribute('aria-live','polite');
    let index = 0;
    function show(i) {
      index = (i + pictures.length) % pictures.length;
      count.textContent = (fi ? 'Kuva ' : 'Image ') + (index + 1) + ' / ' + pictures.length;
      pictures.forEach((pic,k) => pic.hidden = k !== index);
    }
    function step(label,delta) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = () => show(index + delta);
      return button;
    }
    controls.append(step(fi?'‹ Edellinen':'‹ Previous',-1),count,step(fi?'Seuraava ›':'Next ›',1));
    gallery.append(controls);
    return () => {
      if (compact.matches) {
        if (id === 'kirja') section.querySelector('.topic').before(gallery);
        else section.querySelector('.wrap').append(gallery);
        gallery.append(...pictures);
        show(index);
      } else {
        pictures.forEach((pic,k) => { pic.hidden = false; slots[k].after(pic); });
        gallery.remove();
      }
    };
  });
  const arrange = () => groups.forEach(update => update());
  arrange();
  compact.addEventListener('change',arrange);
  if (!box?.showModal) return;
  const image = box.querySelector('img');
  const scale = box.querySelector('.scale');
  const minus = box.querySelector('.minus');
  const pan = box.querySelector('.pan');
  document.querySelectorAll('.screen a').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      image.src = link.href;
      image.setAttribute('alt',link.querySelector('img').alt);
      pan.tabIndex = 0;
      pan.setAttribute('role','region');
      pan.setAttribute('aria-label',image.alt);
      box.querySelector('strong').textContent = link.nextElementSibling.querySelector('small').textContent;
      image.style.width = '';
      minus.disabled = true;
      scale.disabled = false;
      box.showModal();
      pan.scrollTo(0,0);
    });
  });
  async function resize(factor) {
    try { await image.decode(); } catch { return; }
    if (!box.open) return;
    const fit = Math.min(document.documentElement.clientWidth * .94,1300);
    const max = Math.max(image.naturalWidth * 1.5, fit * 2);
    const old = image.getBoundingClientRect().width;
    const width = Math.min(max,Math.max(fit,old * factor));
    const x = (pan.scrollLeft + pan.clientWidth / 2) / old;
    const y = (pan.scrollTop + pan.clientHeight / 2) / image.clientHeight;
    image.style.width = width <= fit ? '' : width + 'px';
    pan.scrollTo(x * image.clientWidth - pan.clientWidth / 2,y * image.clientHeight - pan.clientHeight / 2);
    minus.disabled = width <= fit + 1;
    scale.disabled = width >= max - 1;
  }
  scale.onclick = () => resize(2);
  minus.onclick = () => resize(.5);
  image.onclick = () => resize(scale.disabled ? .01 : 2);
  window.addEventListener('resize', () => {
    if (box.open) { image.style.width = ''; minus.disabled = true; scale.disabled = false; }
  });
  box.querySelector('.close').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
})();