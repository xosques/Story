import { useEffect, useState } from 'react';
import LiquidDrag from './LiquidDrag.jsx';

const slides = [
  { title: 'The other half of the bench', image: '/Story/assets/bench.svg', background: '#c8bda8', color: '#1c2526', alt: 'A quiet park bench beneath a tree' },
  { title: 'After the rain', image: '/Story/assets/rain.svg', background: '#9caeb0', color: '#17262b', alt: 'Rain falling over a quiet street' },
  { title: 'The spare key', image: '/Story/assets/key.svg', background: '#c5a878', color: '#282017', alt: 'An old brass key' },
  { title: 'Small moments', image: '/Story/assets/window.svg', background: '#b7a99c', color: '#25201d', alt: 'Warm light through a window' }
];

export default function App(){
  const [stories,setStories]=useState([]);
  useEffect(()=>{fetch('/Story/data/stories.json').then(r=>{if(!r.ok)throw Error('Stories unavailable');return r.json()}).then(setStories).catch(()=>setStories([]));},[]);
  return <>
    <header className="site-grid site-header"><a className="brand" href="#home">SHORT SITTINGS</a><nav><a href="#stories">Stories</a></nav></header>
    <main>
      <section className="site-grid hero" id="home">
        <div className="hero-copy"><p className="eyebrow reveal">A little space to pause</p><h1 className="headline"><span>Small moments.</span><span>Lasting echoes.</span></h1><p className="intro reveal">Brief stories about the things that stay with us.</p><a className="cta reveal" href="#stories"><span>Find a story</span><span aria-hidden="true">↗</span></a></div>
        <div className="hero-art reveal"><LiquidDrag items={slides} initialIndex={0} duration={0.85} dragSensitivity={1} distortion={1} dispersion={1} shine={1} titleSize={0.82} imageSize={0.88} rotateImages={false} fontFamily="Georgia, 'Times New Roman', serif" fontWeight={500} maxDpr={1.7} draggable keyboard showArrows loop ariaLabel="Short Sittings story carousel" /></div>
      </section>
      <section className="site-grid collection" id="stories"><div className="collection-intro reveal"><p className="eyebrow">The collection</p><h2>Stories for the in-between.</h2></div><div className="collection-list">{stories.length?stories.map((s,i)=><a className="story-link" style={{'--delay':i*70+'ms'}} href={'story.html?story='+encodeURIComponent(s.slug)} key={s.slug}><span>{s.title}</span><small>{s.topic||'Read'}</small></a>):<p className="empty">Add a .txt or .md file to the stories folder to publish a story.</p>}</div></section>
    </main><footer className="site-grid footer"><span>Short Sittings · Take a moment.</span></footer>
  </>;
}
