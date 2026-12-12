(()=>{
  const menu=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.primary-nav');
  if(menu&&nav){
    menu.addEventListener('click',()=>{
      const open=menu.getAttribute('aria-expanded')!=='true';
      menu.setAttribute('aria-expanded',String(open));
      nav.classList.toggle('is-open',open);
    });
    nav.addEventListener('click',e=>{
      if(e.target.closest('a')){
        menu.setAttribute('aria-expanded','false');
        nav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'){
        menu.setAttribute('aria-expanded','false');
        nav.classList.remove('is-open');
        menu.focus();
      }
    });
  }

  const year=document.getElementById('year');
  if(year) year.textContent=new Date().getFullYear();

  // Progressive enhancement: content remains visible if observers are unavailable.
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduceMotion && 'IntersectionObserver' in window){
    document.documentElement.classList.add('js-motion');
    const revealGroups=[
      '.about-section > *',
      '.capability-card',
      '.lab-card',
      '.creative-card',
      '.credential-heading',
      '.credential-card',
      '.contact-poster > *'
    ];
    revealGroups.forEach(selector=>{
      document.querySelectorAll(selector).forEach((element,index)=>{
        element.setAttribute('data-reveal','');
        element.style.setProperty('--reveal-delay',Math.min(index%4,3)*100+'ms');
      });
    });
    const observer=new IntersectionObserver((entries,instance)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    },{threshold:.14,rootMargin:'0px 0px -45px 0px'});
    document.querySelectorAll('[data-reveal]').forEach(element=>observer.observe(element));
  }
})();