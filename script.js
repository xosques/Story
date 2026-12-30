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
        renderSyncedStories();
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
  const storyDataUrl = 'data/stories.json';
  let storyPayload = null;
  const loadStories = async () => {
    if (storyPayload) return storyPayload;
    try {
      const response = await fetch(storyDataUrl, { cache: 'no-store' });
      if (!response.ok) return { stories: [] };
      storyPayload = await response.json();
      return storyPayload;
    } catch (error) { return { stories: [] }; }
  };
  const safeText = value => String(value || '');
  const storyHref = slug => 'story.html?story=' + encodeURIComponent(slug);
  const chapterHref = (slug, chapter) => 'chapter.html?story=' + encodeURIComponent(slug) + '&chapter=' + encodeURIComponent(chapter);
  const renderSyncedStories = async () => {
    const list = document.querySelector('[data-docs-story-list]');
    const storyView = document.querySelector('[data-docs-story-view]');
    const chapterView = document.querySelector('[data-docs-chapter-view]');
    if (!list && !storyView && !chapterView) return;
    const payload = await loadStories();
    const stories = Array.isArray(payload.stories) ? payload.stories : [];
    if (list) {
      const existing = new Set(Array.from(list.querySelectorAll('a')).map(a => a.dataset.storySlug).filter(Boolean));
      stories.forEach(story => {
        if (existing.has(story.slug)) return;
        const link = document.createElement('a'); link.className = 'archive-item'; link.href = storyHref(story.slug); link.dataset.storySlug = story.slug;
        const img = document.createElement('img'); img.src = story.cover; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        const copy = document.createElement('div'); const eyebrow = document.createElement('span'); eyebrow.className = 'eyebrow'; eyebrow.textContent = 'FROM THE NOTEBOOK';
        const heading = document.createElement('h2'); heading.textContent = story.title;
        const desc = document.createElement('p'); desc.textContent = story.description;
        copy.append(eyebrow, heading, desc);
        const arrow = document.createElement('span'); arrow.className = 'arrow'; arrow.textContent = '↗';
        link.append(img, copy, arrow); list.append(link);
      });      const search = document.querySelector('[data-docs-story-search]');
      if (search && !search.dataset.bound) {
        search.dataset.bound = 'true';
        search.addEventListener('input', () => {
          const term = search.value.trim().toLocaleLowerCase();
          list.querySelectorAll('.archive-item').forEach(card => {
            card.hidden = !card.querySelector('h2')?.textContent.toLocaleLowerCase().includes(term);
          });
        });
      }
      if (search) search.dispatchEvent(new Event('input'));
    }
    const params = new URLSearchParams(location.search);
    const slug = params.get('story');
    const story = stories.find(item => item.slug === slug);
    if (storyView) {
      if (!story) { storyView.innerHTML = '<a class="text-link" href="stories.html">← Back to stories</a><div class="page-heading"><h1>Story not found</h1><p>This story may not be published yet.</p></div>'; return; }
      document.title = story.title + ' — EPISTEHUBRIS';
      const back = document.createElement('a'); back.className = 'text-link'; back.href = 'stories.html'; back.textContent = '← Back to stories';
      const heading = document.createElement('div'); heading.className = 'page-heading';
      const eyebrow = document.createElement('span'); eyebrow.className = 'eyebrow'; eyebrow.textContent = 'FROM THE NOTEBOOK · ' + story.chapters.length + (story.chapters.length === 1 ? ' CHAPTER' : ' CHAPTERS');
      const h1 = document.createElement('h1'); h1.textContent = story.title;
      const desc = document.createElement('p'); desc.textContent = story.description;
      heading.append(eyebrow, h1, desc);
      const cover = document.createElement('img'); cover.className = 'story-cover'; cover.src = story.cover; cover.alt = story.title; cover.fetchPriority = 'high';
      const section = document.createElement('section'); section.className = 'chapter-list';
      const top = document.createElement('div'); top.className = 'chapter-list-heading';
      const topCopy = document.createElement('div'); const label = document.createElement('span'); label.className = 'eyebrow'; label.textContent = 'THE STORY';
      const title = document.createElement('h2'); title.textContent = 'Chapters'; topCopy.append(label, title);
      const count = document.createElement('span'); count.className = 'chapter-count'; count.textContent = story.chapters.length + (story.chapters.length === 1 ? ' chapter' : ' chapters'); top.append(topCopy, count); section.append(top);
      story.chapters.forEach((chapter, index) => {
        const row = document.createElement('a'); row.className = 'chapter-row'; row.href = chapterHref(story.slug, chapter.id);
        const number = document.createElement('span'); number.className = 'chapter-number'; number.textContent = String(index + 1).padStart(2, '0');
        const info = document.createElement('span'); info.className = 'chapter-info'; const strong = document.createElement('strong'); strong.textContent = chapter.title;
        const small = document.createElement('small'); small.textContent = chapter.plainText ? chapter.plainText.slice(0, 150) : '';
        info.append(strong, small); const arrow = document.createElement('span'); arrow.className = 'chapter-arrow'; arrow.textContent = '↗'; row.append(number, info, arrow); section.append(row);
      });
      storyView.replaceChildren(back, heading, cover, section);
    }
    if (chapterView) {
      const chapterId = params.get('chapter'); const index = story ? story.chapters.findIndex(item => item.id === chapterId) : -1;
      if (!story || index < 0) { chapterView.innerHTML = '<a class="text-link" href="stories.html">← Back to stories</a><div class="page-heading"><h1>Chapter not found</h1><p>This chapter may have been removed or is not published yet.</p></div>'; return; }
      const chapter = story.chapters[index]; document.title = chapter.title + ' — ' + story.title;
      const back = document.createElement('a'); back.className = 'text-link'; back.href = storyHref(story.slug); back.textContent = '← All chapters';
      const heading = document.createElement('div'); heading.className = 'chapter-reading-heading';
      const eyebrow = document.createElement('span'); eyebrow.className = 'eyebrow'; eyebrow.textContent = story.title;
      const h1 = document.createElement('h1'); h1.textContent = chapter.title; heading.append(eyebrow, h1);
      const body = document.createElement('div'); body.className = 'story-body'; body.innerHTML = chapter.html || '';
      const nav = document.createElement('nav'); nav.className = 'chapter-navigation'; nav.setAttribute('aria-label', 'Chapter navigation');
      const prev = document.createElement('a'); prev.className = 'chapter-nav-link'; prev.href = index ? chapterHref(story.slug, story.chapters[index - 1].id) : storyHref(story.slug);
      const prevLabel = document.createElement('small'); prevLabel.textContent = index ? 'PREVIOUS CHAPTER' : 'STORY CONTENTS';
      const prevTitle = document.createElement('strong'); prevTitle.textContent = index ? '← ' + story.chapters[index - 1].title : '← All chapters'; prev.append(prevLabel, prevTitle);
      const next = document.createElement('a'); next.className = 'chapter-nav-link next'; next.href = index < story.chapters.length - 1 ? chapterHref(story.slug, story.chapters[index + 1].id) : storyHref(story.slug);
      const nextLabel = document.createElement('small'); nextLabel.textContent = index < story.chapters.length - 1 ? 'NEXT CHAPTER' : 'YOU’VE REACHED THE END';
      const nextTitle = document.createElement('strong'); nextTitle.textContent = index < story.chapters.length - 1 ? story.chapters[index + 1].title + ' →' : 'Back to story ↗'; next.append(nextLabel, nextTitle);
      nav.append(prev, next); chapterView.replaceChildren(back, heading, body, nav);
    }
  };
  renderSyncedStories();
})();