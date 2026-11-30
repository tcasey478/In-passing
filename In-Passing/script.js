(() => {
  const encounters = [
    'dickinson-slant.html','dickinson-editions.html','dickinson-paint.html',
    'dickinson-variants.html','keats-ode.html','kafka-text.html',
    'kafka-nabokov.html','kafka-cover.html','kafka-lecture.html','rilke-panther.html',
    'jardin-des-plantes.html', 'keats-vase.html', 'dickinson-spring.html',
    'atkins-cyanotype.html', 'rousseau-surprised.html', 'blake-tyger.html',
    'rilke-carousel.html', 'keats-nightingale.html',
    'awakenings-panther.html', 'another-woman.html',
    'rilke-apollo.html', 'rilke-apollo-endings.html', 'intentional-fallacy.html',
    'prufrock.html', 'donne-song.html', 'nabokov-butterflies.html',
    'merian-metamorphosis.html', 'dickinson-envelope.html', 'keats-manuscript.html',
    'muybridge-cat.html', 'holbein-ambassadors.html', 'blake-lamb.html', 'talbot-lace.html'
  ];
  document.querySelectorAll('[data-random]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const current = location.pathname.split('/').pop() || 'index.html';
      const candidates = encounters.filter(filename => filename !== current);
      if (!candidates.length) return;
      location.href = candidates[Math.floor(Math.random()*candidates.length)];
    });
  });
  document.querySelectorAll('[data-dialog-open]').forEach(button => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.dialogOpen);
      if (dialog?.showModal) dialog.showModal();
    });
  });
  document.querySelectorAll('[data-dialog-close]').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog')?.close());
  });
  document.querySelectorAll('dialog.image-dialog').forEach(dialog => {
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  });
  document.querySelectorAll('[data-language-button]').forEach(button => {
    button.addEventListener('click', () => {
      const language = button.dataset.languageButton;
      document.querySelectorAll('[data-language-panel]').forEach(panel => {
        panel.hidden = panel.dataset.languagePanel !== language;
      });
      document.querySelectorAll('[data-language-button]').forEach(control => {
        control.setAttribute('aria-pressed', String(control === button));
      });
    });
  });
  if (location.hash === '#translation') {
    document.querySelector('[data-language-button="en"]')?.click();
  }
  window.addEventListener('hashchange', () => {
    if (location.hash === '#translation') document.querySelector('[data-language-button="en"]')?.click();
  });

})();

(() => {
  let current=1;
  const img=document.getElementById('motion-selected');
  const status=document.getElementById('frame-selection');
  const buttons=[...document.querySelectorAll('[data-motion-frame]')];
  function show(n){
    if(!img) return;
    current=((n-1+24)%24)+1;
    img.src=`https://commons.wikimedia.org/wiki/Special:FilePath/Cat_galloping_(rbm-QP301M8-1887-720a~${current}).jpg?width=957`;
    img.alt=`Original photograph ${current} of 24 from Muybridge’s 1887 cat-running sequence; digitization by USC Digital Library`;
    if(status) status.textContent=`Frame ${String(current).padStart(2,'0')} / 24`;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.motionFrame)===current)));
  }
  buttons.forEach(button => button.addEventListener('click',()=>show(Number(button.dataset.motionFrame))));
  document.getElementById('motion-prev')?.addEventListener('click',()=>show(current-1));
  document.getElementById('motion-next')?.addEventListener('click',()=>show(current+1));
  img?.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();show(current+(event.key==='ArrowRight'?1:-1));
    }
  });
})();
document.querySelectorAll('img[data-image-fallback="envelope"]').forEach(img=>{
  img.addEventListener('error',()=>{
    img.style.display='none';
    const p=document.createElement('p');p.className='archive-image-fallback';
    p.textContent='The collection image is unavailable in this browser. The reading text remains below.';
    img.insertAdjacentElement('afterend',p);
  },{once:true});
});
