"use client"

import { useState } from "react"
import { Articles, Byline } from "../Articles"
import { ArrowLeft, Share2 } from "lucide-react"
import type { Blog } from "@/lib/db"

export default function Post({blog,relatedPosts}:{blog:Blog,relatedPosts:Blog[]}) {
  const [status,setStatus] = useState("Share")
  async function share(){
    try {
      const url = window.location.href
      if(navigator.share) await navigator.share({title:blog.title,url})
      else { await navigator.clipboard.writeText(url); setStatus("Link copied") }
    } catch(e) {
      if (!(e instanceof Error && e.name==="AbortError")) setStatus("Couldn’t share link")
    }
  }
  return <section className="reading">
    <div className="tools"><a href="/blog"><ArrowLeft size={16}/>All posts</a>
      <button onClick={share}><Share2 size={16}/>{status}</button></div>
    <Byline post={blog}/>
    <h1>{blog.title}<span>.</span></h1>
    <p>By {blog.author}</p>
    {blog.coverImage && <img src={blog.coverImage} alt=""/>}
    <div className="copy">{blog.content.split(/(https?:\/\/[^\s<>"']+)/g).map((part,i)=>
      i%2 ? <a key={i} href={part} rel="noopener noreferrer" target="_blank">{part}</a> : part)}</div>
    <small>{blog.tags.join(" / ")}</small>
    {!!relatedPosts.length && <><h2>Related posts<span>.</span></h2><Articles blogs={relatedPosts}/></>}
  </section>
}
