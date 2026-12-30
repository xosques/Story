(()=>{
  const root=document.documentElement,menu=document.getElementById('menu'),nav=document.getElementById('nav'),themeButton=document.getElementById('themeToggle'),meta=document.querySelector('meta[name="theme-color"]');
  const siteBase='/Story/';let saved='light';
  try{saved=localStorage.getItem('epistehubris-theme')||'light'}catch(error){}
  if(saved==='dark')root.dataset.theme='dark';
  const paintTheme=()=>{if(!themeButton)return;const dark=root.dataset.theme==='dark';themeButton.textContent=dark?'☀':'☾';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeButton.title=dark?'Switch to light mode':'Switch to dark mode';themeButton.setAttribute('aria-pressed',String(dark));if(meta)meta.content=dark?'#171918':'#f5f1e8'};
  const setMenuOpen=open=>{nav?.classList.toggle('open',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'Close navigation':'Open navigation')};
  const closeMenu=()=>setMenuOpen(false);
  const syncNavigation=()=>{if(!nav)return;const current=new URL(location.href);nav.querySelectorAll('a').forEach(link=>{const active=new URL(link.href,location.href).pathname===current.pathname;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')})};
  paintTheme();syncNavigation();
  themeButton?.addEventListener('click',()=>{const dark=root.dataset.theme!=='dark';if(dark)root.dataset.theme='dark';else delete root.dataset.theme;try{localStorage.setItem('epistehubris-theme',dark?'dark':'light')}catch(error){}paintTheme()});
  menu?.addEventListener('click',()=>setMenuOpen(!nav?.classList.contains('open')));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu?.focus()}});
  document.addEventListener('click',event=>{if(nav?.classList.contains('open')&&!nav.contains(event.target)&&!menu?.contains(event.target))closeMenu()});
  const isLocalPage=link=>{if(!link||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return false;const url=new URL(link.href,location.href);return url.origin===location.origin&&url.pathname.startsWith(siteBase)&&/\.html$/.test(url.pathname)&&!url.hash};
  let navigating=false;
  const renderPage=async(url,{push=true,restore=false}={})=>{
    if(navigating)return;navigating=true;document.documentElement.setAttribute('aria-busy','true');closeMenu();
    try{
      const response=await fetch(url.href,{headers:{'X-Requested-With':'EPISTEHUBRIS-Navigation'}});if(!response.ok)throw new Error('Page request failed');
      const nextDoc=new DOMParser().parseFromString(await response.text(),'text/html'),nextMain=nextDoc.querySelector('main#main-content'),nextFooter=nextDoc.querySelector('footer'),currentMain=document.querySelector('main#main-content'),currentFooter=document.querySelector('footer');
      if(!nextMain||!currentMain)throw new Error('Page content is missing');
      const swap=()=>{
        const importedMain=document.importNode(nextMain,true);importedMain.classList.add('page-transition');currentMain.replaceWith(importedMain);
        if(nextFooter&&currentFooter)currentFooter.replaceWith(document.importNode(nextFooter,true));
        document.title=nextDoc.title||document.title;
        const nextDescription=nextDoc.querySelector('meta[name="description"]');let description=document.querySelector('meta[name="description"]');
        if(nextDescription){if(!description){description=document.createElement('meta');description.name='description';document.head.append(description)}description.content=nextDescription.content}
        if(push)history.pushState({epistehubris:true},'',url.href);syncNavigation();importedMain.classList.add('is-ready');
        const focusTarget=importedMain.querySelector('.page-heading h1,.chapter-reading-heading h1')||importedMain;
        if(focusTarget===importedMain)importedMain.setAttribute('tabindex','-1');else focusTarget.setAttribute('tabindex','-1');
        focusTarget.focus({preventScroll:true});if(!restore)window.scrollTo({top:0,behavior:'auto'});
      };
      if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)await document.startViewTransition(swap).finished;else swap();
    }catch(error){if(push)location.assign(url.href);else location.reload()}
    finally{document.documentElement.removeAttribute('aria-busy');navigating=false}
  };
  document.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const link=event.target.closest('a[href]');if(!isLocalPage(link))return;const url=new URL(link.href,location.href);if(url.href===location.href)return;event.preventDefault();renderPage(url);
  });
  window.addEventListener('popstate',()=>renderPage(new URL(location.href),{push:false,restore:true}));
})();