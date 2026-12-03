import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
export default function Navbar(){
 const [open,setOpen]=useState(false);
 return <header className="site-header"><nav className="shell nav-shell" aria-label="Main navigation"><Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-monogram">EB</span><span className="brand-name">Elon Bytyqi<small>Software Developer</small></span></Link><button className="menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="site-links" onClick={()=>setOpen(!open)}>{open?<FiX/>:<FiMenu/>}</button><div id="site-links" className={`site-links ${open?'is-open':''}`}>{[['/','Home'],['/about','About'],['/project','Projects'],['/resume','Resume']].map(([path,label])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<a className="nav-contact" href="https://www.linkedin.com/in/elon-bytyqi-496364234/" target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight/></a></div></nav></header>;
}
