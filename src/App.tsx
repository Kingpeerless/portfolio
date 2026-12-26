import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, Copy, Film, Mail, Menu, Play, X} from 'lucide-react';
import {PROJECTS, SITE_CONFIG, SKILL_CLUSTERS, TIMELINE_ITEMS, CREATIVE_LAB_ITEMS, type ProjectItem} from './data/portfolio';
import './rebuild.css';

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
 const dragged=useRef(false);
 const list=PROJECTS.filter(p=>filter==='All work'||(filter==='Software'?isSoftware(p):!isSoftware(p)));
 const select=(delta:number)=>setActive(a=>mod(a+delta,list.length));
 const current=list[active]||list[0];
 return <section id="work" className="work-section">
 <div className="section-heading"><div><h2>Work in motion<span className="period">.</span></h2><p>From playable worlds to stories with something to say.</p></div><div className="filters" role="group" aria-label="Filter projects">{(['All work','Software','Films'] as const).map(f=><button key={f} aria-pressed={filter===f} onClick={()=>{setFilter(f);setActive(0)}}>{f}</button>)}</div></div>
 <div className="reel-shell">
  <div className="reel-toolbar"><span className="rec"><i/> PROJECT REEL</span><span>{String(active+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span><span>Drag to explore</span></div>
  <div className="reel-stage" role="region" aria-label="Interactive project reel" tabIndex={0} onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==='ArrowLeft'){e.preventDefault();select(-1)}if(e.key==='ArrowRight'){e.preventDefault();select(1)}}} onPointerDown={e=>{if(e.button!==0)return;pointer.current={id:e.pointerId,x:e.clientX};dragged.current=false}} onPointerMove={e=>{if(pointer.current&&Math.abs(e.clientX-pointer.current.x)>15)dragged.current=true}} onPointerUp={e=>{if(!pointer.current)return;let d=e.clientX-pointer.current.x;pointer.current=null;if(Math.abs(d)>42){dragged.current=true;select(d<0?1:-1)}}} onPointerCancel={()=>{pointer.current=null}}>
   {list.map((p,i)=>{let off=i-active;if(off>list.length/2)off-=list.length;if(off< -list.length/2)off+=list.length;let visible=Math.abs(off)<=1;return <button key={p.id} className={'reel-card '+(off===0?'is-active':'')} style={{'--offset':off,'--distance':Math.abs(off),'--card-accent':p.accentHue,visibility:visible?'visible':'hidden'} as React.CSSProperties} tabIndex={off===0?0:-1} aria-hidden={!visible} aria-label={off===0?'Open '+short(p):'Select '+short(p)} onClick={()=>{if(dragged.current){dragged.current=false;return}off===0?openProject(p.id):setActive(i)}}>
    <div className="reel-card-image"><img src={p.image} alt={p.imageAlt} draggable={false}/><span className="index-label">{p.index}</span><span className="frame-icon">{p.videoPostUrl?<Play size={21} fill="currentColor"/>:isSoftware(p)?<Code2 size={23}/>:<Film size={21}/>}</span></div>
    <div className="reel-card-label"><span>{category[p.id]}</span><strong>{short(p)}</strong><span className="card-open">Explore project <ArrowUpRight size={16}/></span></div>
   </button>})}
  </div>
  <div className="reel-controls"><button className="round-control" aria-label="Previous project" onClick={()=>select(-1)}><ChevronLeft/></button><div aria-live="polite" className="reel-caption"><strong>{short(current)}</strong><span>{current.status}</span></div><button className="round-control" aria-label="Next project" onClick={()=>select(1)}><ChevronRight/></button></div>
  <div className="reel-dots" aria-label="Select project">{list.map((p,i)=><button key={p.id} className={i===active?'active':''} aria-label={'Select '+short(p)} aria-pressed={i===active} onClick={()=>setActive(i)}/>)}</div>
 </div>
 <div className="work-list">{list.map(p=><button key={p.id} onClick={()=>openProject(p.id)}><span>{p.index}</span><strong>{short(p)}</strong><span>{category[p.id]}</span><ArrowUpRight size={19}/></button>)}</div>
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
 return <section className="process-section" id="process"><div className="section-heading"><div><h2>How I make things<span className="period">.</span></h2><p>Different tools. Same curiosity.</p></div></div><div className="process-board"><div className="process-tabs" role="group" aria-label="Creative process stages">{processes.map((p,i)=><button key={p.title} aria-pressed={step===i} onClick={()=>setStep(i)}><span>0{i+1}</span>{p.title}<ChevronRight size={18}/></button>)}</div><div className="process-content" key={step}><span className="process-tag">{processes[step].tag}</span><h3>{processes[step].title}<span className="period">.</span></h3><p>{processes[step].text}</p><div className="process-detail">{processes[step].detail}</div><div className="time-track"><i style={{width:((step+1)*25)+'%'}}/></div><div className="process-actions"><button onClick={()=>setStep(mod(step-1,4))} aria-label="Previous stage"><ChevronLeft/></button><button onClick={()=>setStep(mod(step+1,4))} aria-label="Next stage"><ChevronRight/></button></div></div></div></section>;
}
function About() {
 return <section id="about" className="about-section">
 <div className="about-type"><h2>One mind.<br/>Many worlds<span className="period">.</span></h2><div className="about-mark" aria-hidden="true"><span>S</span><span>.</span></div></div>
 <div className="about-copy"><p className="large-copy">I'm Stephen Ogbaretin, an independent AI builder and creative technologist based in Nigeria.</p><p>I work at the intersection of software, product design and visual storytelling. I'm interested in what happens when intelligent systems are built with care, and when technology becomes a medium for stories people remember.</p><p>From playable browser games and agent-governance prototypes to cinematic shorts, I like moving from an idea to something people can actually experience.</p><div className="about-links"><a href={SITE_CONFIG.linkedinUrl} {...ext}>LinkedIn <ArrowUpRight size={15}/></a><a href={SITE_CONFIG.githubUrl} {...ext}>GitHub <ArrowUpRight size={15}/></a><a href={SITE_CONFIG.xUrl} {...ext}>X / Creative notes <ArrowUpRight size={15}/></a></div></div>
 </section>;
}
function Skills() {
 return <section className="skills-section" id="skills"><div className="section-heading"><div><h2>What I bring<span className="period">.</span></h2><p>My disciplines and the skills I'm developing.</p></div></div><div className="skills-grid">{SKILL_CLUSTERS.map((s,i)=><article key={s.id}><span className="skill-no">0{i+1} /</span><h3>{s.title}</h3><p>{s.summary}</p><ul className="tags">{s.skills.map(k=><li key={k}>{k}</li>)}</ul></article>)}</div><details className="experience"><summary>Training, builds & milestones <ChevronRight size={19}/></summary><div>{TIMELINE_ITEMS.map(t=><article key={t.id}><span>{t.kind}</span><h3>{t.title}</h3><p>{t.description}</p></article>)}</div></details></section>;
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
 const [heroFrame,setHeroFrame]=useState(0);
 const [scroll,setScroll]=useState(0);
 const heroRef=useRef<HTMLDivElement>(null);
 const frames=[PROJECTS[2],PROJECTS[0],PROJECTS[1],PROJECTS[3]];
 useEffect(()=>{const handler=()=>{setProject(readProject());setMenu(false)};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler)},[]);
 useEffect(()=>{let frame=0;const handler=()=>{if(frame)return;frame=requestAnimationFrame(()=>{setScroll(Math.min(window.scrollY/850,1));frame=0})};window.addEventListener('scroll',handler,{passive:true});return()=>{window.removeEventListener('scroll',handler);cancelAnimationFrame(frame)}},[]);
 function openProject(id:string){window.location.hash='project/'+id;setProject(PROJECTS.find(p=>p.id===id));setMenu(false)}
 function backToWork(){window.location.hash='work';setProject(undefined);requestAnimationFrame(()=>document.getElementById('work')?.scrollIntoView({behavior:'instant'}))}
 function nav(id:string){if(project){setProject(undefined);window.location.hash=id;requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}))}setMenu(false)}
 return <div className="studio-portfolio"><a href="#main-content" className="skip-link">Skip to main content</a>
 <header className="site-nav"><a className="wordmark" href="#top" onClick={()=>nav('top')}>stephen<span>creates</span><b>.</b></a><nav className={menu?'nav-links is-open':'nav-links'} aria-label="Main navigation">{[['work','Work'],['about','About'],['process','Process'],['skills','Skills'],['contact','Contact']].map(([id,label])=><a key={id} href={'#'+id} onClick={()=>nav(id)}>{label}</a>)}</nav><a className="nav-cta" href="#contact" onClick={()=>nav('contact')}>Work with me <ArrowUpRight size={16}/></a><button className="mobile-menu" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 {project?<CaseStudy project={project} onBack={backToWork}/>:<main id="main-content">
 <section className="studio-hero" id="top" ref={heroRef} style={{'--scroll':scroll} as React.CSSProperties}>
  <div className="hero-frame"><img src={frames[heroFrame].image} alt={frames[heroFrame].imageAlt} key={frames[heroFrame].id}/><div className="hero-scrim"/><div className="viewfinder"><span/><span/><span/><span/></div></div>
  <div className="hero-shell"><div className="hero-content"><div className="hero-location"><span className="rec"><i/> ON AIR</span> Independent creative studio · Nigeria</div><h1>Stephen<span className="period">.</span></h1><h2>AI builder.<br/><em>Visual storyteller.</em></h2><p>I turn complex ideas into intelligent products and cinematic experiences people can connect with.</p><a className="button" href="#work">Explore my work <ArrowDown size={19}/></a></div><div className="hero-monitor"><span className="monitor-top"><i/> SELECTED WORLDS <span>0{heroFrame+1}/0{frames.length}</span></span><button className="monitor-image" aria-label={'Open '+short(frames[heroFrame])} onClick={()=>openProject(frames[heroFrame].id)}><img src={frames[heroFrame].image} alt={frames[heroFrame].imageAlt}/><span><ArrowUpRight size={20}/></span></button><div className="monitor-footer"><div><strong>{short(frames[heroFrame])}</strong><small>Concept frame · {category[frames[heroFrame].id]}</small></div><button className="monitor-next" aria-label="Next featured world" onClick={()=>setHeroFrame(f=>mod(f+1,frames.length))}><ChevronRight size={23}/></button></div></div></div>
  <div className="hero-bottom"><span>SO / DIGITAL STUDIO</span><span>Software · Product design · AI film</span><a href="#work">Scroll to discover <ArrowDown size={14}/></a></div>
 </section>
 <div className="manifesto"><span>BUILD.</span><span>CREATE.</span><span>EXPLORE.</span><p>Code is a medium. So is a frame. The point is to make something that means something.</p></div>
 <Reel openProject={openProject}/><About/><Process/><Skills/>
 <section className="lab-section" id="lab"><div className="lab-image"><img src={CREATIVE_LAB_ITEMS[3].image} alt={CREATIVE_LAB_ITEMS[3].imageAlt} loading="lazy"/></div><div><h2>The creative lab<span className="period">.</span></h2><p>Where I experiment with motion, visual direction and emerging technology. Not every experiment has to become a product.</p><a className="text-link" href={SITE_CONFIG.xUrl} {...ext}>Follow my experiments on X <ArrowUpRight size={17}/></a></div></section><Contact/>
 </main>}
 <footer className="site-footer"><div><a className="wordmark" href="#top" onClick={()=>nav('top')}>stephen<span>creates</span><b>.</b></a><p>Independent creative technologist · Nigeria</p></div><div><a href={SITE_CONFIG.githubUrl} {...ext}>GitHub</a><a href={SITE_CONFIG.linkedinUrl} {...ext}>LinkedIn</a><a href={SITE_CONFIG.xUrl} {...ext}>X</a></div><span>© {new Date().getFullYear()} Stephen Ogbaretin</span></footer></div>;
}
