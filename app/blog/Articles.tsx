import Link from "next/link"
import type { Blog } from "@/lib/db"
import { ArrowUpRight } from "lucide-react"

export function Byline({post}:{post:Blog}) {
  return <small>{new Date(post.createdAt).toLocaleDateString("en-US", {month:"short",day:"numeric",year:"numeric", timeZone:"UTC"})} · {Math.ceil(post.content.trim().split(/\s+/).length/200)} min read</small>
}

export function Articles({blogs}:{blogs:Blog[]}) {
  return <div className="articles">{blogs.map(b=>
    <Link href={"/blog/"+b.slug} key={b.id}>
      {b.coverImage && <img alt="" src={b.coverImage}/>}
      <div><Byline post={b}/><h2>{b.title}</h2><p>{b.excerpt}</p><small>{b.tags.join(" / ")}</small></div>
      <ArrowUpRight/>
    </Link>)}</div>
}
