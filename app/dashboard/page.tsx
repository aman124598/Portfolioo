import { getProjects, getBlogs, getExperiences } from "@/lib/db"
import { ArrowUpRight, Plus } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

export default async function Dashboard() {
  const [projects,blogs,jobs] = await Promise.all([getProjects(), getBlogs(), getExperiences()])
  const groups = [
    {name:"Projects",path:"projects",action:"Add project",rows:projects.map(p=>({id:p.id,title:p.title,info:p.featured?"Featured":"Project"}))},
    {name:"Blog posts",path:"blogs",action:"Write post",rows:blogs.map(b=>({id:b.id,title:b.title,info:b.published?"Published":"Draft"}))},
    {name:"Experience",path:"experiences",action:"Manage roles",rows:jobs.map(j=>({id:j.id,title:j.company,info:j.current?"Current":j.startDate.slice(0,4)}))}
  ]
  return <>
    <h1>Dashboard</h1>
    <div className="metrics">{[
      ["Projects",projects.length,"projects"],["Published posts",blogs.filter(b=>b.published).length,"blogs"],
      ["Drafts",blogs.filter(b=>!b.published).length,"blogs"],["Roles",jobs.length,"experiences"]
    ].map(([label,value,path])=><Link key={label} href={"/dashboard/"+path}>{label}<b>{value}</b><ArrowUpRight size={18}/></Link>)}</div>
    <div className="overview">{groups.map(g=>{
      const path="/dashboard/"+g.path
      const roles=g.path==="experiences"
      return <section key={path}><h2><Link href={path}>{g.name} ↗</Link></h2>
        {g.rows.slice(0,5).map(r=><Link key={r.id} href={roles?path:path+"/"+r.id+"/edit"}>{r.title}<small>{r.info}</small></Link>)}
        <Link href={roles?path:path+"/new"}><Plus size={16}/>{g.action}</Link>
      </section>
    })}</div>
  </>
}
