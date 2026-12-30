import { useEffect, useState } from 'react';
import LiquidDrag from './LiquidDrag.jsx';

const artwork = [
 {image:'/Story/assets/bench.svg',background:'#c8bda8',color:'#1c2526',alt:'A quiet park bench beneath a tree'},
 {image:'/Story/assets/rain.svg',background:'#9caeb0',color:'#17262b',alt:'Rain falling over a quiet street'},
 {image:'/Story/assets/key.svg',background:'#c5a878',color:'#282017',alt:'An old brass key'},
 {image:'/Story/assets/window.svg',background:'#b7a99c',color:'#25201d',alt:'Warm light through a window'},
 {image:'/Story/assets/bench.svg',background:'#c8bda8',color:'#1c2526',alt:'A quiet park bench beneath a tree'}
];
function makeSlides(stories){return stories.slice(0,5).map((story,i)=>({...story,...artwork[i%artwork.length]}))}
function Header(){return <header className="site-grid site-header"><a className="brand" href="/Story/">SHORT SITTINGS</a><nav><a href="/Story/#stories">All stories</a></nav></header>}
function Footer(){return <footer className="site-grid footer"><span>Short Sittings · Take a moment.</span><a href="/Story/#home">Back to top ↑</a></footer>}
function StoryLink({story,index}){return <a className="story-link" style={{'--delay':(index%12)*45+'ms'}} href={'/Story/?story='+encodeURIComponent(story.slug)} key={story.slug}><span>{story.title}</span><small>{story.topic||'Read story'} <i aria-hidden="true">↗</i></small></a>}
function LiquidStorySection({slides,heading='Move through the collection',compact=false}){
 return <section className={'liquid-section'+(compact?' liquid-section-compact':'')} aria-label="Featured stories"><div className="liquid-section-heading"><p className="eyebrow">Five featured stories</p><h2>{heading}</h2><p>Drag, swipe or use the arrows to move between stories.</p></div><div className="liquid-section-frame">{slides.length?<LiquidDrag items={slides} initialIndex={0} duration={0.85} dragSensitivity={1} distortion={1} dispersion={1} shine={1} titleSize={0.82} imageSize={0.88} rotateImages={false} fontFamily="Georgia, 'Times New Roman', serif" fontWeight={500} maxDpr={1.7} draggable keyboard showArrows loop ariaLabel="Five featured Short Sittings stories"/>:<div className="feature-empty">Add stories to the featured folder to activate this collection.</div>}</div></section>
}
function Home({stories,featured}){
 const slides=makeSlides(featured);
 return <main>
  <section className="site-grid hero" id="home"><div className="hero-copy"><p className="eyebrow reveal">A little space to pause</p><h1 className="headline"><span>Small moments.</span><span>Lasting echoes.</span></h1><p className="intro reveal">Brief stories about the things that stay with us.</p><a className="cta reveal" href="#featured"><span>Find a story</span><span aria-hidden="true">↗</span></a></div>
  <div className="hero-art reveal"><div className="glass-label">A moving collection <span>01 — 05</span></div>{slides.length?<LiquidDrag items={slides} initialIndex={0} duration={0.85} dragSensitivity={1} distortion={1} dispersion={1} shine={1} titleSize={0.82} imageSize={0.88} rotateImages={false} fontFamily="Georgia, 'Times New Roman', serif" fontWeight={500} maxDpr={1.7} draggable keyboard showArrows loop ariaLabel="Five featured Short Sittings stories"/>:<div className="feature-empty">Your five featured stories will appear here. Add their text files to the featured folder.</div>}</div></section>
  <section className="featured-band" id="featured"><div className="site-grid"><div className="section-heading"><p className="eyebrow">Selected stories · 01—05</p><h2>Five to sit with.</h2><p>Our current five. This small selection can change without changing the full archive.</p></div><div className="featured-list">{featured.slice(0,5).map((s,i)=><StoryLink story={s} index={i} key={s.slug}/>)}</div></div></section>
  <section className="site-grid collection" id="stories"><div className="collection-intro"><p className="eyebrow">The complete collection</p><h2>Every story, all in one place.</h2><p className="archive-count">{stories.length} {stories.length===1?'story':'stories'} in the archive</p></div><div className="collection-list">{stories.length?stories.map((s,i)=><StoryLink story={s} index={i} key={s.slug}/>):<p className="empty">Add a .txt or .md file to the stories folder to publish a story.</p>}</div></section>
 </main>
}
function StoryPage({stories,featured}){
 const slug=new URLSearchParams(window.location.search).get('story'); const story=stories.find(s=>s.slug===slug);
 const slides=makeSlides(featured);
 if(!story)return <main className="site-grid article-layout"><article className="article-card"><a className="back-link" href="/Story/#stories">← All stories</a><p className="eyebrow">The collection</p><h1 className="article-title">This story is not here.</h1><p className="article-body">It may have moved, or it may not have been published yet.</p><a className="cta" href="/Story/#stories">Browse all stories ↗</a></article></main>;
 return <main><section className="site-grid article-layout"><div className="article-aside"><p className="eyebrow">A short sitting</p><span className="aside-rule"/><a className="back-link" href="/Story/#stories">← All stories</a></div><article className="article-card"><p className="topic">{story.topic||'A short sitting'}</p><h1 className="article-title">{story.title}</h1><div className="article-glass"><div className="article-body">{story.body}</div></div><div className="article-end"><span>Take a moment.</span><a href="/Story/#stories">Return to the collection ↗</a></div></article></section><div className="site-grid"><LiquidStorySection slides={slides} heading="Stay with a story." compact/></div></main>;
}
export default function App(){
 const [stories,setStories]=useState([]); const [featured,setFeatured]=useState([]); const [loaded,setLoaded]=useState(false);
 useEffect(()=>{Promise.all([fetch('/Story/data/stories.json').then(r=>{if(!r.ok)throw Error();return r.json()}),fetch('/Story/data/featured-stories.json').then(r=>{if(!r.ok)throw Error();return r.json()})]).then(([all,selected])=>{setStories(all);setFeatured((selected.length?selected:all).slice(0,5))}).catch(()=>{}).finally(()=>setLoaded(true))},[]);
 const isStory=new URLSearchParams(window.location.search).has('story');
 return <div className="site-frame"><div className="ambient ambient-one"/><div className="ambient ambient-two"/><Header/>{isStory?<StoryPage stories={stories} featured={featured}/>:<Home stories={stories} featured={featured}/>}<Footer/>{!loaded&&<span className="loading-note" aria-live="polite">Opening the collection…</span>}</div>
}