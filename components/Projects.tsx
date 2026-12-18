"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, ChevronDown, Plus, SlidersHorizontal } from "lucide-react";
import { filters, projects } from "@/lib/projects";
import { profiles } from "@/lib/profile";

type Project = typeof projects[number];

function ProjectArt({ title }: { title: string }) {
  return (
    <div className="project-art" data-project={title} aria-hidden="true">
      <svg viewBox="0 0 300 140" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
        {title === "IRFIS" ? (
          <g className="rail">
            <path d="M30 126 139 86m-49 40 60-40m78 40-61-40m105 40L178 86M80 111h152m-173 9h195" />
            <g className="train">
            <path d="M108 87V51q0-26 42-26t42 26v36q0 15-42 15t-42-15Z" fill="white"/>
            <path d="M115 56q0-17 35-17t35 17v11h-70Zm-6 21q41 12 82 0v11q0 13-41 13t-41-13Z" fill="currentColor"/>
            <path d="M150 42v22" stroke="white"/>
            <circle cx="123" cy="87" r="3" fill="white"/><circle cx="177" cy="87" r="3" fill="white"/>
            </g>
            <path d="M138 33h24m-68 23H52m42 13H73m130-22h58m-58 13h33"/>
          </g>
        ) : title === "CloudStream" ? (
          <g>
            <path d="M110 101c-40 0-45-54-5-57 10-38 68-38 80 2 41-2 48 55 7 55Z" fill="white" />
            <rect x="119" y="50" width="67" height="47" rx="10" fill="currentColor" />
            <path d="m146 63 17 10-17 11Z" stroke="white" fill="white" />
            <path d="M88 115h127" opacity=".45"/><path d="M88 115h69M71 82H43m28-12H57m172-6h32m-32 12h18" />
            <circle className="playhead" cx="157" cy="115" r="4" fill="white" />
          </g>
        ) : (
          <g>
            {[32, 16, 0].map(offset => (
              <path className="layer" key={offset} transform={`translate(0 ${offset})`} d="m83 50 67-30 67 30v7l-67 31-67-31Z" fill={offset === 16 ? "currentColor" : "white"} />
            ))}
            <path d="m83 50 67 30 67-30M67 56H39V33m192 51h30v21M64 79H24m213-21h40" />
            <circle cx="39" cy="30" r="4" fill="white"/><circle cx="261" cy="108" r="4" fill="white"/>
            <path d="M132 50q18-3 18-17 0 14 18 17-18 3-18 17 0-14-18-17Z" fill="currentColor"/>
          </g>
        )}
      </svg>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const card = useRef<HTMLElement>(null);
  const visible = useInView(card, { once: true, margin: "0px 0px -32px 0px" });

  return (
    <article ref={card} className={visible ? "revealed" : undefined}>
      {project.flow && <ProjectArt title={project.title} />}
      <div className="project-body">
        <small>{project.categories[0]} / {project.status}</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <details>
          <summary>View details <Plus size={16} /></summary>
          <div className="stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          {project.flow && <ol className="flow" aria-label="Architecture">
            {project.flow.map(step => <li key={step}>{step}</li>)}
          </ol>}
          {project.details.map(detail => <p key={detail}>{detail}</p>)}
        </details>
        <div className="project-links">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<typeof filters[number]>("All Projects");
  const visible = projects.filter(p => filter === "All Projects" || p.categories.includes(filter));
  const featured = visible.filter(p => p.flow);
  const more = visible.filter(p => !p.flow);
  return (
    <section id="projects" className="work">
      <div className="work-heading">
        <h2>Selected projects<span>.</span></h2>
        <label className="project-filter">
          <SlidersHorizontal size={16} />
          <select aria-label="Filter projects" value={filter}
            onChange={e => setFilter(filters[e.target.selectedIndex])}>
            {filters.map(name => <option key={name}>{name}</option>)}
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      {featured.length > 0 && <div className="project-grid">
        {featured.map(project => <ProjectCard project={project} key={project.title} />)}
      </div>}
      {more.length > 0 && <details className="more" key={filter} open={filter !== "All Projects"}>
        <summary>More projects ({more.length}) <ChevronDown size={17} /></summary>
        <div className="project-grid">{more.map(project => <ProjectCard project={project} key={project.title} />)}</div>
      </details>}
      <a href={profiles.GitHub} target="_blank" rel="noreferrer" className="all-code">View GitHub <ArrowUpRight size={16} /></a>
    </section>
  );
}
