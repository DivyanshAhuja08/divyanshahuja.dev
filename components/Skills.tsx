import { Code2, Network, ChartColumn, PanelsTopLeft, Server, Database, Cloud, Binary, Cpu, Compass } from "lucide-react";
import { skills, exploring } from "@/lib/content";

const icons = [Code2, Network, ChartColumn, PanelsTopLeft, Server, Database, Cloud, Binary, Cpu];

export default function Skills() {
  return (
    <section id="skills" className="work">
      <h2>Technical skills<span>.</span></h2>
      <div className="skill-grid">
        {Object.entries(skills).map(([title, items], i) => {
          const Icon = icons[i];
          return (
            <details key={title}>
              <summary><Icon size={22} />{title}</summary>
              <div className="stack">{items.map(item => <span key={item}>{item}</span>)}</div>
            </details>
          );
        })}
      </div>
      <details className="explore">
        <summary><Compass />What I&apos;m Building &amp; Exploring</summary>
        <p>Currently exploring how agents share tools, how retrieval improves answers, and how cloud services scale.</p>
        <div className="stack">{exploring.map(item => <span key={item}>{item}</span>)}</div>
      </details>
    </section>
  );
}
