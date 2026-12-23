import { Download } from "lucide-react"

export function Navbar(){
  return <header>
      <a href="/#hero" aria-label="Aman home" className="mark">a<span>.</span></a>
      <nav><a href="/#experience">Experience</a><a href="/#projects">Projects</a><a href="/#skills">Skills</a><a href="/blog">Blog</a><a href="/wrapped" className="year-link">Wrapped</a></nav>
      <a className="outline" href="/resume.pdf" download="Aman-Resume.pdf">Resume <Download size={16}/></a>
    </header>
}
