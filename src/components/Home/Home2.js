import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
const areas = [
  ['01','Software engineering','Full-stack applications, REST APIs, database design and maintainable software architecture.'],
  ['02','Enterprise systems','SAP CAP, ABAP RAP, Fiori and SAP BTP for enterprise applications.'],
  ['03','AI & automation','Machine learning integration, intelligent workflows and real-time monitoring.'],
  ['04','Education','Programming instruction, practical exercises and technical mentorship.']
];
export default function Home2(){return <section id="about" className="shell section-space profile-summary"><div className="section-heading"><div><span className="eyebrow">02 / PROFILE</span><h2>Professional focus</h2></div><Link className="text-link" to="/about">Full profile <FiArrowUpRight/></Link></div><div className="profile-summary-grid"><div><p className="lead-copy">My work spans software development, enterprise platforms and intelligent applications.</p><p className="summary-detail">Alongside development, I teach programming and pursue further studies in computer science. I value clear technical decisions, dependable systems and continuous learning.</p><Link className="text-link" to="/resume">Professional experience <FiArrowUpRight/></Link></div><div className="expertise-grid">{areas.map(([number,title,description])=><article className="panel expertise-card" key={title}><span className="expertise-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>}
