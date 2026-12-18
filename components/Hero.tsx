import Portrait from "@/components/Portrait";
import CopyEmail from "@/components/CopyEmail";
import { ArrowDown, Download, Mail, Code2, BarChart2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";
import { introduction } from "@/lib/content";
import { profiles, resume } from "@/lib/profile";

const email = "divyanshahuja818@gmail.com";

export default function Hero() {
  return (
    <section id="hero" className="intro wrap">
      <div className="intro-text">
        <a className="availability" href="#contact">Open to work</a>
        <h1>Divyansh <span>Ahuja<svg viewBox="0 0 200 15" aria-hidden="true">
          <path d="M3 12 Q96 -3 197 6 Q100 4 36 13" />
        </svg></span><b>.</b></h1>
        <h2>Software Engineer</h2>
        <p>{introduction}</p>
        <div className="actions">
          <a href="#projects">View projects <ArrowDown size={17} /></a>
          <a href={resume} download><Download size={17} /> Download resume</a>
        </div>
        <div className="profiles">
          <a href={profiles.GitHub} aria-label="GitHub" title="GitHub"><GithubIcon size={21} /></a>
          <a href={profiles.LinkedIn} aria-label="LinkedIn" title="LinkedIn"><LinkedinIcon size={21} /></a>
          <a href={profiles.LeetCode} aria-label="LeetCode" title="LeetCode"><Code2 size={22} /></a>
          <a href={profiles.Codeforces} aria-label="Codeforces" title="Codeforces"><BarChart2 size={21} /></a>
          <a href={"mailto:" + email} aria-label="Email" title="Email"><Mail size={21} /></a>
          <CopyEmail email={email} />
        </div>
      </div>
      <Portrait />
    </section>
  );
}
