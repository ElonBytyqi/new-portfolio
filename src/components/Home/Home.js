import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiArrowRight, FiGithub } from 'react-icons/fi';
import Home2 from './Home2';
import portrait from '../../Assets/loni.png';
import { projects } from '../Projects/Projects';
import ProjectCard from '../Projects/ProjectCards';

export default function Home() {
  return <>
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Independent portfolio / Software engineering</p>
        <h1 id="hero-title">Elon<br/>Bytyqi<span>.</span></h1>
        <h2 className="hero-role">Software Developer <span>/</span> Enterprise & AI Systems</h2>
        <p className="lead-copy">I design and develop full-stack applications, enterprise software and intelligent systems, with an emphasis on reliable architecture, maintainability and practical business requirements.</p>
        <div className="actions">
          <Link className="action primary" to="/project">Selected work <FiArrowRight/></Link>
          <Link className="action secondary" to="/resume">View résumé <FiArrowUpRight/></Link>
          <a className="action github-action" href="https://github.com/ElonBytyqi" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub/></a>
        </div>
      </div>
      <figure className="hero-visual">
        <div className="portrait-frame"><img src={portrait} alt="Portrait of Elon Bytyqi"/></div>
        <figcaption className="portrait-caption"><span>ELON BYTYQI</span><span>Prishtina, Kosovo</span></figcaption>
      </figure>
    </section>
    <section className="shell focus-strip" aria-label="Professional focus">
      <div><small>01 / ENGINEERING</small><span>Full-stack development</span><p>.NET · React · Node.js</p></div>
      <div><small>02 / ENTERPRISE</small><span>SAP development</span><p>ABAP RAP · CAP · BTP</p></div>
      <div><small>03 / INTELLIGENT SYSTEMS</small><span>AI & automation</span><p>Machine learning · Real-time systems</p></div>
    </section>
    <section className="shell section-space" aria-labelledby="work-title">
      <div className="section-heading"><div><span className="eyebrow">01 / PORTFOLIO</span><h2 id="work-title">Selected projects</h2></div><Link className="text-link" to="/project">View all projects <FiArrowUpRight/></Link></div>
      <div className="project-grid">{projects.slice(0,3).map(p=><ProjectCard key={p.title} {...p}/>)}</div>
    </section>
    <Home2/>
  </>;
}
