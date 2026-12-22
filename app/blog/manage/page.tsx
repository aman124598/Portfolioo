"use client"
import { useState, useEffect } from "react"

type LocalPost = {title:string,content:string,id:string}

export default function Manage() {
  const [posts,setPosts] = useState<LocalPost[]>([])
  useEffect(()=>{
    try {
      const data = JSON.parse(localStorage.getItem("blogPosts") || "[]")
      if (Array.isArray(data)) setPosts(data)
    } catch { /* Leave existing browser storage untouched. */ }
  },[])
  return <section className="reading">
    <small>Portfolio admin</small><h1>Manage posts<span>.</span></h1>
    <a href="/dashboard/blogs" className="solid">Open dashboard ↗</a>
    {!!posts.length && <><h2>Saved in this browser</h2>
      <p>Copy these older posts into the dashboard to publish them.</p>
      {posts.map(p=><details key={p.id}><summary>{p.title}</summary><div className="copy">{p.content}</div></details>)}</>}
  </section>
}
