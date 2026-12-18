import { about } from "@/lib/content";

const milestones = [
  ["1,700+", "Coding problems solved"], ["Knight", "LeetCode"], ["Specialist", "Codeforces"],
  ["IIT Ropar", "Research internship"], ["1st place", "Coding Competition 2.0"], ["2027", "Graduating class"],
];

export default function About() {
  return (
    <section id="about" className="work">
      <h2>About me<span>.</span></h2>
      <div className="about-grid">
        <div>
          {about.slice(0, 3).map(p => <p key={p}>{p}</p>)}
          <details><summary>More about my background</summary>
            {about.slice(3).map(p => <p key={p}>{p}</p>)}
          </details>
          <a href="#contact">Contact me in Chandigarh, India</a>
        </div>
        <div className="milestones">{milestones.map(([value, label]) =>
          <div key={label}><strong>{value}</strong>{label}</div>
        )}</div>
      </div>
    </section>
  );
}
