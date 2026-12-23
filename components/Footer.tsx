import { ArrowUpRight, ArrowUp, Github, Linkedin, Mail, ShieldCheck } from "lucide-react"

const email = "amankrcs@gmail.com"
export function Links(){
  return <div className="socials">
    <a href="https://github.com/aman124598" aria-label="GitHub"><Github/></a>
    <a href="https://www.linkedin.com/in/aman-83169b204/" aria-label="LinkedIn"><Linkedin/></a>
    <a href="https://tryhackme.com/p/stranzerzz" title="TryHackMe" aria-label="TryHackMe"><ShieldCheck/></a>
    <a href={"mailto:"+email} aria-label="Email Aman"><Mail/></a>
  </div>
}

export function Footer(){
  return <footer id="contact"><small>Get in touch</small><a href={"mailto:"+email}>{email} <ArrowUpRight/></a><div><Links/><a href="#hero">Back to top <ArrowUp size={16}/></a></div></footer>
}
