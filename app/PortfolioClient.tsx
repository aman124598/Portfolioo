import { Navbar } from "@/components/Navbar"
import { Footer, Links } from "@/components/Footer"
import { ArrowUpRight, MapPin, Plus, ShieldCheck, Building2, Code2 } from "lucide-react"
import type { Experience, Project } from "@/lib/db"

const date = (value:string) => value && new Date(value.slice(0,7)+"-01T00:00:00Z")
  .toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"})

export default function Portfolio({experiences, projects}:{experiences:Experience[],projects:Project[]}) {
  const current = experiences.find(e=>e.current)
  return <main className="folio" id="hero"><div className="frame">
    <Navbar/>
    <section className="intro">
      <div>
        <small><MapPin size={15}/> Bengaluru, India</small>
        <h1>Aman<span>.</span></h1>
        <h2>Cybersecurity &amp; Full Stack Development</h2>
        <p>I build web applications and assess their security.{current && <> Currently working {current.company.startsWith("Siemens")?"in cybersecurity ":""}at <strong>{current.company.split(" Technology and Services")[0]}</strong>.</>}</p>
        <div className="actions"><a className="solid" href="#contact">Get in touch <ArrowUpRight size={18}/></a><Links/></div>
      </div>
      <div className="sculpture">
        <a href="/wrapped" aria-label="Play Aman Wrapped 2026" className="hidden-record">
          <img src="/knot.svg" alt=""/>
          <span className="record-disc" aria-hidden="true">
            <span className="record-label">2026</span>
          </span>
          <span className="record-title" aria-hidden="true">Aman Wrapped <ArrowUpRight size={18}/></span>
        </a>
        <i aria-hidden="true">+</i><i aria-hidden="true">+</i><i aria-hidden="true">+</i><i aria-hidden="true">+</i>
      </div>
    </section>
    <section id="experience" className="block">
      <h2>Experience<span>.</span></h2>
      {experiences.map(e=>{
        const Icon = /cyber|penetration|security/i.test(e.title)?ShieldCheck:/developer/i.test(e.title)?Code2:Building2
        return <details key={e.id}>
          <summary><b className="emblem"><Icon/></b>
            <div><h3>{e.title}</h3><p>{e.company}</p></div>
            <time>{date(e.startDate)} – {e.current?"Present":date(e.endDate)}</time><Plus size={19}/>
          </summary>
          <div className="job"><p>{e.description}</p><ul>{e.responsibilities.map((r,i)=><li key={i}>{r}</li>)}</ul>{e.location && <small>{e.location}</small>}</div>
        </details>
      })}
    </section>
    <section id="projects" className="block"><h2>Projects<span>.</span></h2>
      <div className="work">{projects.map(p=><article key={p.id}>
        {p.imageUrl && <img loading="lazy" src={p.imageUrl} alt=""/>}
        <h3>{p.title}</h3><p>{p.description}</p>{p.technologies.length > 0 && <small>{p.technologies.join(" / ")}</small>}
        <div>{p.githubUrl && p.githubUrl!=="#" && <a href={p.githubUrl}>GitHub <ArrowUpRight size={16}/></a>}
        {p.releaseUrl && <a href={p.releaseUrl}>Release <ArrowUpRight size={16}/></a>}
        {p.liveUrl && p.liveUrl!=="#" && <a href={p.liveUrl}>Live site <ArrowUpRight size={16}/></a>}</div>
      </article>)}</div>
    </section>
    <section id="skills" className="block"><h2>Skills<span>.</span></h2>
      <p><strong>Security</strong> GRC, SIEM, Nessus, Wireshark, Burp Suite, Nmap</p>
      <p><strong>Development</strong> Python, C++, Java, JavaScript, React.js, Next.js, Express.js, FastAPI</p>
      <p><strong>Infrastructure</strong> AWS, Linux, SQL, Supabase, Git</p>
      <a className="practice" href="https://tryhackme.com/p/stranzerzz"><ShieldCheck size={18}/> TryHackMe &middot; @stranzerzz <ArrowUpRight size={16}/></a>
    </section>
    <Footer/>
  </div></main>
}
