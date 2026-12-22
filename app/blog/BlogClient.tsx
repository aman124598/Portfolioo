"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Articles } from "./Articles"
import type { Blog } from "@/lib/db"

export default function BlogClient({blogs}:{blogs:Blog[]}) {
  const [query,setQuery] = useState("")
  const [tag,setTag] = useState("")
  const tags = Array.from(new Set(blogs.flatMap(b=>b.tags)))
  const matches = blogs.filter(b => (!tag || b.tags.includes(tag)) &&
    [b.title,b.content,b.excerpt,...b.tags].join(" ").toLowerCase().includes(query.trim().toLowerCase()))
  return <section className="index">
    <div className="mast"><div><small>Notes by Aman</small><h1>Blog<span>.</span></h1></div>
      <label><Search size={19}/><input type="search" aria-label="Search posts" placeholder="Search posts" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    {tags.length>0 && <div className="topics">{["",...tags].map(t=>
      <button key={t} aria-pressed={t===tag} onClick={()=>setTag(t)}>{t || "All posts"}</button>)}</div>}
    <Articles blogs={matches}/>
    {!matches.length && <div className="empty">
      <h2>{blogs.length ? "No matching posts" : "No posts yet"}</h2>
      {blogs.length ? <button onClick={()=>{setQuery("");setTag("")}}>Clear filters</button> :
        <a href="/#projects">Explore my projects ↗</a>}
    </div>}
  </section>
}
