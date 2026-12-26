import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, Copy, Film, Mail, Menu, Play, X} from 'lucide-react';
import {PROJECTS, SITE_CONFIG, SKILL_CLUSTERS, TIMELINE_ITEMS, CREATIVE_LAB_ITEMS, type ProjectItem} from './data/portfolio';
import './rebuild.css';
import './cinematic.css';

const name: Record<string,string> = {
 'food-legends':'Food Legends', sentra:'SENTRA', 'the-last-speaker':'The Last Speaker',
 'pto-december-24':'PTO: December 24th','bb-boy':'BB.BOY: The Price of Everything',
};
const category: Record<string,string> = {'food-legends':'Game development',sentra:'AI / product design','the-last-speaker':'Supernatural thriller','pto-december-24':'Animated short','bb-boy':'Visual storytelling'};
const isSoftware = (p:ProjectItem)=>p.id==='food-legends'||p.id==='sentra';
const ext = {target:'_blank',rel:'noopener noreferrer'} as const;
const mod = (n:number,len:number)=>(n+len)%len;
const short = (p:ProjectItem)=>name[p.id]||p.name;

function ProjectLinks({project}:{project:ProjectItem}) {
 return <div className="project-links">{project.links.filter(l=>l.url).map(link=><a className="button button-dark" key={link.label} href={link.url} {...ext}>{link.kind==='play'?'Play game':link.kind==='source'?'View source':project.videoPostUrl?'Watch on X':'Production notes'} {link.kind==='play'||project.videoPostUrl?<Play size={15}/>:<ArrowUpRight size={16}/>}</a>)}</div>;
}
function CaseStudy({project,onBack}:{project:ProjectItem;onBack:()=>void}) {
 const [embed,setEmbed]=useState(false);
 useEffect(()=>{setEmbed(false);window.scrollTo({top:0,behavior:'instant'});document.title=short(project)+' | Stephencreates';return ()=>{document.title='Stephen Ogbaretin — AI Builder & Creative Technologist'}},[project]);
 return <main className="case-shell" id="main-content">
  <button className="back-link" onClick={onBack}><ArrowLeft size={18}/> Back to work</button>
  <div className="case-intro"><div><div className="pill-label">{category[project.id]}</div><h1>{short(project)}<span className="period">.</span></h1><p>{project.tagline||project.shortDescription}</p></div><div className="case-status"><span className="status-dot"/>{project.status}</div></div>
  <figure className="case-visual">
  {embed&&project.videoTweetId?<div className="embed-panel"><iframe title={short(project)+' original video post'} src={'https://platform.twitter.com/embed/Tweet.html?id='+project.videoTweetId+'&theme=dark&dnt=true'} loading="lazy"/><div><button className="text-link" onClick={()=>setEmbed(false)}>Show concept frame</button> <a className="text-link" href={project.videoPostUrl} {...ext}>Open original post</a></div></div>:<><img src={project.image} alt={project.imageAlt}/>{project.videoPostUrl&&<button className="play-overlay" onClick={()=>setEmbed(true)}><Play size={24} fill="currentColor"/> View video</button>}</>}
  <figcaption>{project.visualCaption}</figcaption>
  </figure>
  <div className="case-body"><aside><h3>My role</h3><p>{project.role}</p><h3>Tools & disciplines</h3><ul className="tags">{project.technologies.map(t=><li key={t}>{t}</li>)}</ul><ProjectLinks project={project}/></aside><div><h2>The idea</h2><p>{project.overview}</p><p>{project.conceptOrProblem}</p><h2>How I made it</h2><ol>{project.process.map(t=><li key={t}>{t}</li>)}</ol><h2>What it explores</h2><ul>{project.highlights.map(t=><li key={t}>{t}</li>)}</ul><div className="truth-note"><strong>Project status</strong><p>{project.statusNote}</p></div></div></div>
  <button className="button" onClick={onBack}>Explore more projects <ArrowRight size={18}/></button>
 </main>;
}
function Reel({openProject}:{openProject:(id:string)=>void}) {
 const [filter,setFilter]=useState<'All work'|'Software'|'Films'>('All work');
 const [active,setActive]=useState(0);
 const pointer=useRef<{id:number,x:number}|null>(null);
 const list=PROJECTS.filter(p=>filter==='All work'||(filter==='Software'?isSoftware(p):!isSoftware(p)));
 const select=(delta:number)=>setActive(a=>mod(a+delta,list.length));
 const current=list[active]||list[0];
 return <section id="work" className="worlds-section">
 <div className="worlds-top"><div className="worlds-heading"><span className="chapter-label"><span className="chapter-mark"/> PROJECT ARCHIVE</span><h2>Choose your<br/>next <em>world.</em></h2><p>Five distinct universes, one creative mind. Explore the real work behind each.</p></div><div className="filters" role="group" aria-label="Filter projects">{(['All work','Software','Films'] as const).map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setActive(0)}}>{f}</button>)}</div></div>
 <div className="world-console" style={{'--scene-accent':current.accentHue} as React.CSSProperties}>
  <div className="console-bar"><span><i/> SIGNAL LOCKED</span><span>SC / ARCHIVE / 2026</span><span>{String(active+1).padStart(2,'0')} OF {String(list.length).padStart(2,'0')}</span></div>
  <div className="scene-screen" role="region" aria-label="Project scene viewer" tabIndex={0} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowLeft'){e.preventDefault();select(-1)}if(e.key==='ArrowRight'){e.preventDefault();select(1)}}} onPointerDown={e=>{if(e.button===0)pointer.current={id:e.pointerId,x:e.clientX}}} onPointerUp={e=>{if(pointer.current){const d=e.clientX-pointer.current.x;pointer.current=null;if(Math.abs(d)>42)select(d<0?1:-1)}}} onPointerCancel={()=>{pointer.current=null}}>
   <img className="scene-image" key={current.id} src={current.image} alt={current.imageAlt} draggable={false}/>
   <div className="scene-shade"/>
   <div className="scene-tracking" aria-hidden="true"><b/><b/><b/><b/></div>
   <div className="scene-id"><span>WORLD / {current.index}</span><span>{category[current.id]}</span></div>
   <div className="scene-description" key={current.id} aria-live="polite"><span className="scene-status"><i/> {current.status}</span><h3>{short(current)}<span>.</span></h3><p>{current.shortDescription}</p><div className="scene-actions"><button className="transmit-button" onClick={()=>openProject(current.id)}>Enter case study <ArrowUpRight size={18}/></button>{current.links[0]?.url&&<a className="scene-secondary" href={current.links[0].url} {...ext}>{current.videoPostUrl?<Play size={15}/>:isSoftware(current)?<Code2 size={15}/>:<Film size={15}/>} {current.videoPostUrl?'Watch film':current.id==='food-legends'?'Play game':current.id==='sentra'?'Source code':'Production notes'}</a>}</div></div>
   <div className="scene-number" aria-hidden="true">{current.index}</div>
   <div className="scene-corners" aria-hidden="true"/>
   <div className="scene-controls"><button aria-label="Previous project" onClick={()=>select(-1)}><ChevronLeft size={22}/></button><button aria-label="Next project" onClick={()=>select(1)}><ChevronRight size={22}/></button></div>
  </div>
  <div className="film-track" role="group" aria-label="Select a project">{list.map((p,i)=><button key={p.id} className={i===active?'selected':''} aria-pressed={i===active} aria-label={'Select '+short(p)} onClick={()=>setActive(i)}><div className="film-image"><img src={p.image} alt="" loading="lazy"/><span>{p.index}</span></div><div className="film-name"><strong>{short(p)}</strong><small>{category[p.id]}</small></div></button>)}</div>
  <div className="console-foot"><span><span className="pulse"/> LIVE ARCHIVE</span><span>Swipe scene, use arrow keys or select a frame</span><span>IMAGE / CONCEPT FRAME</span></div>
 </div>
 </section>;
}

const processes=[
 {title:'Imagine',tag:'01 — The idea',text:'Start with the problem, story or feeling that matters. Strip away everything that distracts from it.',detail:'Research, story concepts, user needs, reference gathering.'},
 {title:'Design',tag:'02 — Give it a shape',text:'Create a visual language or an interface that makes the idea immediately understandable.',detail:'UI hierarchy, character sheets, storyboards, creative direction.'},
 {title:'Build',tag:'03 — Make it real',text:'Prototype, test, iterate. Translate the concept into responsive software or a coherent cinematic world.',detail:'React, TypeScript, PixiJS, generative image and video tools.'},
 {title:'Refine',tag:'04 — Make it matter',text:'Check the details, improve the experience and be honest about what is ready to ship.',detail:'Testing, continuity, user feedback, quality and evaluation.'}
];
function Process() {
 const [step,setStep]=useState(0);
 return <section className="process-section" id="process"><div className="section-heading"><div><h2>From thought to <em>reality.</em></h2><p>The sequence behind every build and every frame.</p></div></div><div className="process-board"><div className="process-tabs" role="group" aria-label="Creative process stages">{processes.map((p,i)=><button key={p.title} aria-pressed={step===i} onClick={()=>setStep(i)}><span>0{i+1}</span>{p.title}<ChevronRight size={18}/></button>)}</div><div className="process-content" key={step}><span className="process-tag">{processes[step].tag}</span><h3>{processes[step].title}<span className="period">.</span></h3><p>{processes[step].text}</p><div className="process-detail">{processes[step].detail}</div><div className="time-track"><i style={{width:((step+1)*25)+'%'}}/></div><div className="process-actions"><button onClick={()=>setStep(mod(step-1,4))} aria-label="Previous stage"><ChevronLeft/></button><button onClick={()=>setStep(mod(step+1,4))} aria-label="Next stage"><ChevronRight/></button></div></div></div></section>;
}
function About() {
 return <section id="about" className="signal-about">
 <div className="signal-top"><span className="chapter-label"><span className="chapter-mark"/> BEHIND THE SIGNAL</span><span className="coordinate">NG / WEST AFRICA</span></div>
 <div className="signal-about-main"><div><h2>Somewhere between <em>code</em> and <em>cinema.</em></h2><p>Stephen Ogbaretin. Independent AI builder, creative technologist and visual storyteller based in Nigeria.</p></div><div className="signal-personal"><div className="signal-symbol" aria-hidden="true"><svg viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="66" stroke="currentColor" strokeWidth="1"/><circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth=".5" strokeDasharray="3 5"/><path d="M100 6V41M100 159V194M6 100H41M159 100H194" stroke="currentColor"/><path d="M71 74c0-13 12-23 28-23 13 0 23 5 30 12l-9 13c-6-5-13-9-21-9-6 0-10 3-10 7 0 7 10 8 17 10 15 3 27 9 27 26 0 17-15 29-34 29-16 0-30-7-39-16l10-14c9 8 18 13 29 13 9 0 14-4 14-9 0-7-8-9-19-11-14-3-23-9-23-28Z" fill="currentColor"/></svg></div><div><b>Independent by design.</b><p>I turn ideas into working software, interactive worlds and cinematic stories. The common thread: make technology mean something to the people experiencing it.</p><div className="about-links"><a href={SITE_CONFIG.linkedinUrl} {...ext}>LinkedIn <ArrowUpRight size={15}/></a><a href={SITE_CONFIG.githubUrl} {...ext}>GitHub <ArrowUpRight size={15}/></a><a href={SITE_CONFIG.xUrl} {...ext}>X / Studio notes <ArrowUpRight size={15}/></a></div></div></div></div>
 </section>;
}
function Skills() {
 return <section className="skills-section" id="skills"><div className="section-heading"><div><h2>The studio <em>toolkit.</em></h2><p>Software, motion, design and AI evaluation.</p></div></div><div className="skills-grid">{SKILL_CLUSTERS.map((s,i)=><article key={s.id}><span className="skill-no">0{i+1} /</span><h3>{s.title}</h3><p>{s.summary}</p><ul className="tags">{s.skills.map(k=><li key={k}>{k}</li>)}</ul></article>)}</div><details className="experience"><summary>Training, builds & milestones <ChevronRight size={19}/></summary><div>{TIMELINE_ITEMS.map(t=><article key={t.id}><span>{t.kind}</span><h3>{t.title}</h3><p>{t.description}</p></article>)}</div></details></section>;
}
function Contact() {
 const [copied,setCopied]=useState(false);
 const [delivery,setDelivery]=useState(false);
 const [state,setState]=useState<'idle'|'sending'|'sent'|'fallback'|'error'>('idle');
 const [fields,setFields]=useState({name:'',email:'',subject:'',message:''});
 useEffect(()=>{let ignore=false;fetch('/api/health').then(r=>r.json()).then(d=>{if(!ignore)setDelivery(Boolean(d.deliveryConfigured))}).catch(()=>{});return()=>{ignore=true}},[]);
 const mail= 'mailto:'+SITE_CONFIG.email+'?subject='+encodeURIComponent(fields.subject||'Collaboration inquiry')+'&body='+encodeURIComponent('Hi Stephen,\n\n'+fields.message+'\n\n'+fields.name+(fields.email?' ('+fields.email+')':''));
 const submit=async(e:React.FormEvent)=>{e.preventDefault();if(!delivery){setState('fallback');return}setState('sending');try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)});const d=await r.json();if(r.ok&&d.delivered){setState('sent');setFields({name:'',email:'',subject:'',message:''})}else setState(r.ok?'fallback':'error')}catch{setState('error')}};
 return <section id="contact" className="contact-section"><div className="contact-left"><span className="availability"><i/> Available for collaborations</span><h2>Let's make<br/>something<br/>worth <em>remembering<span className="period">.</span></em></h2><p>Have a product, story or idea you want to bring to life? Let's talk.</p><a className="contact-email" href={'mailto:'+SITE_CONFIG.email}>{SITE_CONFIG.email}</a><div className="contact-actions"><a className="button" href={'mailto:'+SITE_CONFIG.email}><Mail size={18}/> Email me</a><button className="button outline" onClick={async()=>{try{await navigator.clipboard.writeText(SITE_CONFIG.email);setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{}}}>{copied?<Check size={18}/>:<Copy size={18}/>} {copied?'Copied':'Copy email'}</button></div></div><form className="contact-form" onSubmit={submit}><h3>Write a note.</h3><p>{delivery?'Send your message directly.':'Compose an email draft. Your email app handles sending.'}</p>{(['name','email','subject','message'] as const).map(k=><label key={k}>{k==='email'?'Email address':k[0].toUpperCase()+k.slice(1)}{k==='message'?<textarea value={fields[k]} onChange={e=>setFields({...fields,[k]:e.target.value})} required minLength={10} rows={4}/>:<input type={k==='email'?'email':'text'} value={fields[k]} onChange={e=>setFields({...fields,[k]:e.target.value})} required minLength={k==='name'?2:k==='subject'?3:undefined}/>}</label>)}<button className="button form-button" disabled={state==='sending'}>{state==='sending'?'Sending…':delivery?'Send message':'Prepare email draft'} <ArrowRight size={18}/></button><div className="form-feedback" role="status">{state==='sent'&&'Message delivered. Thank you!'}{(state==='fallback'||state==='error')&&<><p>{state==='error'?'Delivery is unavailable. Your draft is still here.':'Your draft is ready. Open your email app to send it.'}</p><a href={mail} className="text-link">Open email draft <ArrowUpRight size={16}/></a></>}</div></form></section>;
}
export default function App(){
 const readProject=()=>{const hash=window.location.hash;return hash.startsWith('#project/')?PROJECTS.find(p=>p.id===hash.slice(9)):undefined};
 const [project,setProject]=useState<ProjectItem|undefined>(readProject);
 const [menu,setMenu]=useState(false);
 const [scroll,setScroll]=useState(0);
 const [entering,setEntering]=useState(false);
 const entryTimer=useRef<number|undefined>(undefined);
 useEffect(()=>()=>{if(entryTimer.current)window.clearTimeout(entryTimer.current)},[]);
 function enterWorlds(e:React.MouseEvent<HTMLAnchorElement>){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();if(entering)return;setEntering(true);entryTimer.current=window.setTimeout(()=>{window.location.hash='work';document.getElementById('work')?.scrollIntoView({behavior:'smooth'});setEntering(false)},740)}
 const heroRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const handler=()=>{setProject(readProject());setMenu(false)};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[]);
 useEffect(()=>{let frame=0;const handler=()=>{if(frame)return;frame=requestAnimationFrame(()=>{setScroll(Math.min(window.scrollY/Math.max(window.innerHeight,1),1));frame=0})};window.addEventListener('scroll',handler,{passive:true});return()=>{window.removeEventListener('scroll',handler);cancelAnimationFrame(frame)}},[]);
 function openProject(id:string){window.location.hash='project/'+id;setProject(PROJECTS.find(p=>p.id===id));setMenu(false)}
 function backToWork(){window.location.hash='work';setProject(undefined);requestAnimationFrame(()=>document.getElementById('work')?.scrollIntoView({behavior:'instant'}))}
 function nav(id:string){if(project){setProject(undefined);window.location.hash=id;requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}))}setMenu(false)}
 return <div className="studio-portfolio cinematic"><a href="#main-content" className="skip-link">Skip to main content</a>
 <header className="site-nav"><a className="wordmark" href="#top" onClick={()=>nav('top')}><span className="brand-orbit" aria-hidden="true"><i/></span><span>stephen<b>creates.</b></span></a><nav className={menu?'nav-links is-open':'nav-links'} aria-label="Main navigation">{[['work','Worlds'],['about','About'],['process','Process'],['skills','Skills'],['contact','Contact']].map(([id,label])=><a key={id} href={'#'+id} onClick={()=>nav(id)}>{label}</a>)}</nav><a className="nav-cta" href="#contact" onClick={()=>nav('contact')}>Let's create <ArrowUpRight size={16}/></a><button className="mobile-menu" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 {project?<CaseStudy project={project} onBack={backToWork}/>:<main id="main-content">
 <section className={'portal-hero'+(entering?' portal-going':'')} id="top" ref={heroRef} style={{'--scroll':scroll} as React.CSSProperties} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();heroRef.current?.style.setProperty('--px',String((e.clientX-r.left)/r.width-.5));heroRef.current?.style.setProperty('--py',String((e.clientY-r.top)/r.height-.5))}} onPointerLeave={()=>{heroRef.current?.style.setProperty('--px','0');heroRef.current?.style.setProperty('--py','0')}}>
  <div className="portal-art" aria-hidden="true"/><div className="portal-shade" aria-hidden="true"/><div className="portal-coordinates"><span><i/> STUDIO TRANSMISSION / SC-01</span><span>INDEPENDENT / NIGERIA</span></div>
  <div className="portal-reticle" aria-hidden="true"><div/><div/><div/></div>
  <div className="portal-content"><div className="portal-identity"><span className="identity-rule"/> STEPHEN OGBARETIN <span className="identity-dot"/></div><h1>STEPHEN<br/><span>CREATES<span className="period">.</span></span></h1><div className="portal-tagline">I build worlds<span>.</span><br/>Then bring them to life<span>.</span></div><p>AI builder, interactive product designer and visual storyteller. From intelligent systems to cinematic universes.</p><a className="transmit-button hero-enter" href="#work" onClick={enterWorlds}>Enter my universe <ArrowRight size={20}/></a></div>
  <div className="portal-hud"><div className="hud-left"><div className="hud-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></div><span>CODE · DESIGN · CINEMA</span></div><a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a><span className="portal-count">01 / THRESHOLD</span></div>
 </section>
 <div className="transition-strip" aria-hidden="true"><span>IDEA</span><span className="transition-line"/><span>DESIGN</span><span className="transition-line"/><span>BUILD</span><span className="transition-line"/><span>EXPERIENCE</span></div>
 <Reel openProject={openProject}/><About/><Process/><Skills/>
 <section className="lab-section" id="lab"><div className="lab-image"><img src={CREATIVE_LAB_ITEMS[3].image} alt={CREATIVE_LAB_ITEMS[3].imageAlt} loading="lazy"/></div><div><h2>Beyond the <em>frame.</em></h2><p>The creative lab is where I experiment with motion, visual direction and emerging technologies. Not every experiment has to become a product.</p><a className="text-link" href={SITE_CONFIG.xUrl} {...ext}>Follow my experiments on X <ArrowUpRight size={17}/></a></div></section><Contact/>
 </main>}
 <footer className="site-footer"><div><a className="wordmark" href="#top" onClick={()=>nav('top')}><span className="brand-orbit" aria-hidden="true"><i/></span><span>stephen<b>creates.</b></span></a><p>Independent creative technologist · Nigeria</p></div><div><a href={SITE_CONFIG.githubUrl} {...ext}>GitHub</a><a href={SITE_CONFIG.linkedinUrl} {...ext}>LinkedIn</a><a href={SITE_CONFIG.xUrl} {...ext}>X</a></div><span>© {new Date().getFullYear()} Stephen Ogbaretin</span></footer></div>;
}
