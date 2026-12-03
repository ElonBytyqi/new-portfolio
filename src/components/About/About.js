import React from 'react';
import AboutCard from './AboutCard';
import Experience from './Experience';
import Techstack from './Techstack';
import portrait from '../../Assets/loni.png';
export default function About(){return <section className="shell page-space"><span className="eyebrow">PROFILE / ABOUT</span><h1 className="page-title">Professional profile</h1><div className="about-layout"><AboutCard/><img className="about-portrait" src={portrait} alt="Elon Bytyqi"/></div><div className="section-space"><span className="eyebrow">01 / CAREER</span><h2 className="section-title">Professional experience</h2><Experience/></div><div className="section-space"><span className="eyebrow">02 / TOOLKIT</span><h2 className="section-title">Technical expertise</h2><Techstack/></div></section>}
