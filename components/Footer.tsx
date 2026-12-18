import { navigation, profiles } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <strong>Divyansh Ahuja</strong>
      <p>Software Engineer | Generative AI &amp; Full Stack Developer</p>
      <nav aria-label="Footer">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div>{Object.entries(profiles).map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div>
      <p>&copy; {new Date().getFullYear()} Designed and developed by Divyansh Ahuja. <a href="#hero">Back to top &uarr;</a></p>
    </footer>
  );
}
