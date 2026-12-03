import React, {useState,useEffect,useRef} from 'react';
import {BrowserRouter,Routes,Route,NavLink,Link,useLocation,Navigate} from 'react-router-dom';
import {FiArrowUpRight,FiArrowRight,FiDownload,FiGithub,FiLinkedin,FiMail,FiMenu,FiX,FiSun,FiMoon,FiSearch,FiMapPin,FiChevronDown,FiCheck,FiCopy} from 'react-icons/fi';
import {profile,projects,experience,skills} from './data';
import {gmailUrl} from './contact';
import portrait from './Assets/loni.png';
import './style.css';
import './advanced.css';
import {VisualPanel, SmartFleetVisual} from './ProjectVisuals';
import {Architecture,CommandPalette,CapabilityExplorer,ProjectComparison} from './Advanced';
import {CurrentFocus,Simulator,GithubLive,Assistant,ContactForm,CaseDetails} from './V5';
const cv=process.env.PUBLIC_URL+'/Elon_Bytyqi_CV.pdf';
const external={target:'_blank',rel:'noopener noreferrer'};
function Social({type}){const Icon=type==='github'?FiGithub:FiLinkedin;return <a className="icon-button" href={profile[type]} {...external} aria-label={type==='github'?'GitHub':'LinkedIn'}><Icon/></a>}
function Tags({items}){return <div className="tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
function Label({children}){return <div className="eyebrow"><span/>{children}</div>}
function Header({theme,toggle,onProject}){const [open,setOpen]=useState(false);const loc=useLocation();useEffect(()=>setOpen(false),[loc.pathname]);return <header className="header"><div className="shell nav"><Link className="brand" to="/" aria-label="Elon Bytyqi home"><span className="monogram">EB<span>.</span></span><span className="brand-name">Elon Bytyqi<small>Full-stack developer</small></span></Link><nav aria-label="Main navigation" className={open?'nav-links open':'nav-links'}>{[['/','Overview'],['/about','Experience'],['/project','Projects'],['/resume','Résumé']].map(([path,name])=><NavLink key={path} to={path} end={path==='/'}>{name}</NavLink>)}</nav><div className="nav-actions"><CommandPalette onProject={onProject}/><button className="icon-button" onClick={toggle} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'}>{theme==='dark'?<FiSun/>:<FiMoon/>}</button><a className="button compact" href="#contact">Contact <FiArrowUpRight/></a><button className="icon-button mobile-menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button></div></div></header>}
function ProjectCard({p,onOpen,featured=false}){return <article className={'project-card '+(featured?'featured':'')}><VisualPanel project={p}/><div className="project-copy"><div className="project-meta">{p.category}{featured&&<span>Featured project</span>}</div><h3>{p.title}<span>{p.subtitle}</span></h3><p>{p.description}</p><Tags items={p.stack.slice(0,5)}/><div className="project-actions"><button className="text-button" onClick={()=>onOpen(p)}>Case study <FiArrowRight/></button><a href={p.url} {...external} className="text-button muted">Repository <FiArrowUpRight/></a></div></div></article>}
function ProjectDialog({project,onClose}){const ref=useRef(null);useEffect(()=>{if(!project)return;const previous=document.activeElement;const dialog=ref.current;dialog.showModal();return()=>{dialog.close();previous?.focus();};},[project]);if(!project)return null;return <dialog ref={ref} className="case-dialog" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===ref.current)onClose();}} aria-labelledby="case-title"><div className="dialog-inner"><button className="icon-button close-dialog" onClick={onClose} aria-label="Close case study"><FiX/></button><Label>{project.category} / Case study</Label><h2 id="case-title">{project.title}</h2><p className="lead">{project.description}</p><VisualPanel project={project}/>{project.id==='smartfleet'&&<><h3>System architecture</h3><Architecture/></>}<CaseDetails project={project}/><h3>Core functionality</h3><ul className="feature-list">{project.features.map(f=><li key={f}><FiCheck/>{f}</li>)}</ul><h3>Technology stack</h3><Tags items={project.stack}/><a className="button primary" href={project.url} {...external}>View repository <FiArrowUpRight/></a></div></dialog>}
function Home({ onOpen }) {
  return (
    <>
      <section className="hero-zone">
        <div className="shell hero">
          <div className="hero-copy">

            <div className="hero-identity">
              <img
                src={portrait}
                alt="Elon Bytyqi"
                width="80"
                height="80"
              />

              <div>
                <span className="hero-person-name">
                  Elon Bytyqi
                </span>

                <span className="hero-person-role">
                  Full-Stack &amp; SAP Developer
                </span>
              </div>
            </div>

            <h1>
              Software built
              <br />
              with <em>purpose.</em>
            </h1>

            <div className="hero-biography">
              <p className="lead">
                I build scalable web applications, enterprise
                solutions and intelligent systems using modern
                technologies.
              </p>

              <Tags
                items={[
                  "ASP.NET Core",
                  "Next.js",
                  "SAP",
                  "AI"
                ]}
              />
            </div>

            <div className="actions">
              <Link
                className="button primary"
                to="/project"
              >
                Explore my work <FiArrowRight />
              </Link>

              <a
                className="button"
                href={cv}
                download
              >
                Download CV <FiDownload />
              </a>
            </div>

            <div className="hero-social">
              <span>
                <FiMapPin /> Prishtina, Kosovo
              </span>

              <Social type="github" />
              <Social type="linkedin" />
            </div>

          </div>

          <aside
            className="hero-side hero-facts"
            aria-label="Professional overview"
          >
            <span className="micro">
              PROFESSIONAL OVERVIEW
            </span>

            <div className="hero-fact">
              <span>01 / DEVELOPMENT</span>
              <strong>Full-stack engineering</strong>
              <small>
                ASP.NET Core · Next.js · TypeScript
              </small>
            </div>

            <div className="hero-fact">
              <span>02 / ENTERPRISE</span>
              <strong>SAP development</strong>
              <small>
                Fiori · CAP · ABAP RAP · BTP
              </small>
            </div>

            <div className="hero-fact">
              <span>03 / EDUCATION</span>
              <strong>AI &amp; Data Science</strong>
              <small>Master’s studies · UBT</small>
            </div>

            <div className="hero-fact">
              <span>04 / KNOWLEDGE SHARING</span>
              <strong>Programming education</strong>
              <small>
                Teaching &amp; technical mentorship
              </small>
            </div>
          </aside>
        </div>

        <div className="shell metrics">
          <div>
            <strong>
              {String(projects.length).padStart(2, "0")}
            </strong>
            <span>Selected projects</span>
          </div>

          <div>
            <strong>
              {String(experience.length).padStart(2, "0")}
            </strong>
            <span>Professional roles</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Engineering domains</span>
          </div>

          <div>
            <strong>MSc</strong>
            <span>Studies in progress</span>
          </div>
        </div>
      </section>

      {/* Flagship Project */}

      <section className="shell section">
        <div className="section-head">
          <div>
            <Label>01 / Flagship project</Label>
            <h2>From architecture to application.</h2>
          </div>

          <Link
            className="text-button"
            to="/project"
          >
            All projects <FiArrowRight />
          </Link>
        </div>

        <div className="flagship">
          <div className="flagship-copy">

            <span className="micro">
              AI SYSTEMS / FLEET OPERATIONS
            </span>

            <h3>SmartFleet AI</h3>

            <p>{projects[0].description}</p>

            <Tags
              items={projects[0].stack.slice(0, 5)}
            />

            <div className="actions">
              <button
                className="button primary"
                onClick={() => onOpen(projects[0])}
              >
                Explore case study <FiArrowRight />
              </button>

              <a
                className="icon-button"
                href={projects[0].url}
                {...external}
                aria-label="SmartFleet repository"
              >
                <FiGithub />
              </a>
            </div>

          </div>

          <SmartFleetVisual />
        </div>

        {/* Selected Projects */}

        <div className="section-head inset">
          <div>
            <Label>02 / Selected work</Label>
            <h2>More than a single stack.</h2>
          </div>
        </div>

        <div className="project-grid two">
          {[projects[1], projects[6]].map((p) => (
            <ProjectCard
              p={p}
              key={p.id}
              onOpen={onOpen}
            />
          ))}
        </div>
      </section>

      {/* Interactive Sections */}

      <Simulator />

      <CurrentFocus />

      <CapabilityExplorer />

      <GithubLive />

      {/* Professional Experience */}

      <section className="shell section">
        <div className="section-head">
          <div>
            <Label>04 / Career trajectory</Label>
            <h2>Experience across disciplines.</h2>
          </div>

          <Link
            to="/about"
            className="text-button"
          >
            Full experience <FiArrowRight />
          </Link>
        </div>

        <div className="experience-preview">
          {experience.map((e) => (
            <div key={e.role}>
              <div>
                <h3>{e.role}</h3>
                <p>{e.company}</p>
              </div>

              <span>{e.date}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}function Projects({onOpen}){const [category,setCategory]=useState('All');const [query,setQuery]=useState('');const filters=['All',...new Set(projects.map(p=>p.category))];const results=projects.filter(p=>(category==='All'||p.category===category)&&[p.title,p.subtitle,p.description,...p.stack].join(' ').toLowerCase().includes(query.trim().toLowerCase()));return <section className="shell section page"><Label>Portfolio / Project index</Label><h1>Selected projects.</h1><p className="lead">A collection of full-stack, AI and enterprise applications. Explore the functionality and technology behind each project.</p><div className="filter-bar"><div className="filters" aria-label="Project categories">{filters.map(f=><button key={f} aria-pressed={category===f} onClick={()=>setCategory(f)}>{f}</button>)}</div><label className="search"><FiSearch/><input aria-label="Search projects" placeholder="Search projects or technologies" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><FiX/></button>}</label></div><p className="result-count" aria-live="polite">{results.length} / {projects.length} projects</p><div className="project-grid two">{results.map(p=><ProjectCard p={p} key={p.id} onOpen={onOpen}/>)}</div>{!results.length&&<div className="empty"><h2>No matching projects</h2><button className="button" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}<ProjectComparison onOpen={onOpen}/></section>}
function Experience(){const [active,setActive]=useState(0);const [query,setQuery]=useState('');return <section className="shell section page"><Label>Profile / Experience</Label><h1>Engineering & continuous learning.</h1><p className="lead">My background combines full-stack development, enterprise integration, teaching and academic work in artificial intelligence.</p><div className="section-head inset"><h2>Professional experience</h2><span className="quiet">Select a role to explore</span></div><div className="timeline">{experience.map((e,i)=><article key={e.role} className={active===i?'timeline-item active':'timeline-item'}><button aria-expanded={active===i} aria-controls={'role-'+i} onClick={()=>setActive(active===i?-1:i)}><span className="timeline-marker"/><span><strong>{e.role}</strong><small>{e.company}</small></span><span className="timeline-date">{e.date}</span><FiChevronDown/></button><div id={'role-'+i} hidden={active!==i}><ul>{e.points.map(p=><li key={p}>{p}</li>)}</ul></div></article>)}</div><div className="section-head inset"><h2>Technical skills</h2><label className="search"><FiSearch/><input aria-label="Search skills" placeholder="Find a skill" value={query} onChange={e=>setQuery(e.target.value)}/></label></div><div className="skill-grid">{skills.map(([group,items])=>[group,items.filter(t=>t.toLowerCase().includes(query.trim().toLowerCase()))]).filter(([,items])=>items.length).map(([group,items])=><article key={group}><h3>{group}</h3><Tags items={items}/></article>)}</div>{!skills.some(([,items])=>items.some(t=>t.toLowerCase().includes(query.trim().toLowerCase())))&&<p className="quiet" role="status">No skills match your search.</p>}<div className="section-head inset"><h2>Education & training</h2></div><div className="education-grid">{[['Master · Artificial Intelligence & Data Science','University for Business and Technology (UBT)','Oct 2025 – Present'],['Bachelor · Computer Science & Engineering','University for Business and Technology (UBT)','2021 – 2024'],['Android Application Development','American University in Kosovo (AUK)','Dec 2022 – Jun 2023'],['React JavaScript Programming','Bit Academy','Course']].map(([title,school,date])=><article key={title}><span>{date}</span><h3>{title}</h3><p>{school}</p></article>)}</div><div className="languages"><h3>Languages</h3><span>Albanian · Native</span><span>English · B2</span></div></section>}
function Resume(){return <section className="shell section page"><Label>Profile / Curriculum vitae</Label><div className="section-head"><div><h1>Résumé.</h1><p className="lead">Professional experience, education, technical skills and selected projects.</p></div><a className="button primary" href={cv} download>Download PDF <FiDownload/></a></div><div className="resume-toolbar"><span>Elon_Bytyqi_CV.pdf · 2 pages</span><a className="text-button" href={cv} {...external}>Open PDF <FiArrowUpRight/></a></div><iframe className="resume-frame" title="Elon Bytyqi résumé PDF" loading="lazy" src={cv}/></section>}
function Footer(){const [copied,setCopied]=useState(false);async function copy(){try{await navigator.clipboard.writeText(profile.email);setCopied(true);}catch{setCopied(false);}}useEffect(()=>{if(copied){const t=setTimeout(()=>setCopied(false),2200);return()=>clearTimeout(t);}},[copied]);return <footer className="footer"><div className="shell"><div className="footer-main"><div><Label>Contact / Collaboration</Label><h2>Let’s build something useful.</h2><a className="email" href={gmailUrl()} target="_blank" rel="noopener noreferrer">{profile.email} <FiArrowUpRight/></a><button className="icon-button" aria-label={copied?'Email copied':'Copy email'} onClick={copy}>{copied?<FiCheck/>:<FiCopy/>}</button><span className="sr-only" role="status">{copied?'Email copied':''}</span></div><div className="actions"><Social type="github"/><Social type="linkedin"/><a href={gmailUrl()} target="_blank" rel="noopener noreferrer" className="icon-button" aria-label="Email"><FiMail/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Elon Bytyqi</span><span>Software engineering · Prishtina, Kosovo</span></div></div></footer>}
function NavigationEffects(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0);document.title=({ '/':'Elon Bytyqi | Full-Stack Developer','/about':'Experience | Elon Bytyqi','/project':'Projects | Elon Bytyqi','/resume':'Résumé | Elon Bytyqi'})[pathname]||'Elon Bytyqi';},[pathname]);return null;}
export default function App(){const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('eb-theme')==='light'?'light':'dark';}catch{return 'dark';}});const [project,setProject]=useState(null);useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('eb-theme',theme);}catch{}},[theme]);return <BrowserRouter><NavigationEffects/><a className="skip-link" href="#main">Skip to content</a><Header theme={theme} onProject={setProject} toggle={()=>setTheme(t=>t==='dark'?'light':'dark')}/><main id="main"><Routes><Route path="/" element={<Home onOpen={setProject}/>}/><Route path="/about" element={<Experience/>}/><Route path="/project" element={<Projects onOpen={setProject}/>}/><Route path="/resume" element={<Resume/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main><ContactForm/><Footer/><Assistant/><ProjectDialog project={project} onClose={()=>setProject(null)}/></BrowserRouter>}
