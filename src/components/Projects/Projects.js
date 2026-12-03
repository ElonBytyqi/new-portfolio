import React, { useState } from "react";
import ProjectCard from "./ProjectCards";
import chatify from "../../Assets/Projects/kont.png";
import bitsOfCode from "../../Assets/Projects/blog.png";
import cinemate from "../../Assets/Projects/cinemate.png";
import payments from "../../Assets/Projects/Pagesa.png";
export const projects = [
  {title: "SmartFleet AI", category: "AI / Autonomous systems", featured: true, description: "Drone fleet management platform for mission planning, real-time telemetry and intelligent monitoring. Built around a modular backend and modern operations dashboard.", tech: ["ASP.NET Core", "Next.js", "Python", "SignalR", "PostgreSQL"]},
  {
    imgPath: chatify,
    title: "Kont", category: "AI / Business software",
    description:
      "AI-Integrated Accounting Platform for SMEs: automates invoicing, expense categorization, forecasting with ML, anomaly detection, and real-time analytics dashboards.",
    ghLink: "https://github.com/ElonBytyqi/Kont",
     tech: ["React js", "Asp.net", "SQL Server","ML.NET", "Tailwind"],
    demoLink: null,
  },
  {
    imgPath: payments,
    title: "Payments", category: "Full-stack",
    description:
      "A modern platform for managing student registrations, tuition payments and digital contract generation. The system automates fee tracking, streamlines enrollment workflows.",
    //ghLink: "https://github.com/ElonBytyqi/Kont",
         tech: ["Express js", "Next js ", "SQL Server", "Tailwind"],

    demoLink: null,
  },

  
  {
    imgPath: cinemate,
    title: "Cinemate", category: "Web applications",
    description:
      "A modern movie web app built with React.js. Includes HTML/CSS/JS and Markdown editors with instant preview, auto-save via local storage, and user-friendly design.",
    ghLink: "https://github.com/ElonBytyqi/Cinemate",
             tech: ["React js"],

    demoLink: "https://cinematemoviess.netlify.app/",
  },
  {
    imgPath: bitsOfCode,
    title: "EDMA GmbH", category: "Corporate web",
    description:
      "Corporate website for a consulting and construction engineering company with over 400 projects since 2010. Focused on quality, functionality, aesthetics, and usability.",
    ghLink: "https://github.com/ElonBytyqi/EDMA-GMBH",
    demoLink: null,
  },
];

export default function Projects(){
 const [filter,setFilter]=useState("All");
 const filters=["All","AI","Web"];
 const visible=projects.filter(p=>filter==="All"||(filter==="AI"?p.category.startsWith("AI"):!p.category.startsWith("AI")));
 return <section className="shell page-space"><span className="eyebrow">PORTFOLIO / PROJECTS</span><h1 className="page-title">Selected projects</h1><p className="lead-copy">A selection of software products and engineering projects across enterprise applications, full-stack development and intelligent systems.</p><div className="filters" aria-label="Project filters">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="project-grid">{visible.map(p=><ProjectCard key={p.title} {...p}/>)}</div></section>;
}
