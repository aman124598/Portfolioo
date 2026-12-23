"use client"

import {useEffect, useRef, useState} from "react"
import {ArrowLeft, ArrowRight, Download, Pause, Play, RotateCcw, X} from "lucide-react"
import "./story.css"

// Snapshot of authored commits on each default branch through 23 Dec 2026 (IST).
const ranking = [
  ["HabitX",57],["ReelNotes",45],["TeacherHQ",38],["Toolverse",26],
  ["SolTix",23],["Layoff Tracker",11],["JobFitAI",4]
] as const
const monthly = [42,55,32,64,0,2,0,0,0,1,0,8]
const total = ranking.reduce((sum,[,count])=>sum+count,0)
const stories = [
  ["Bengaluru  /  2026","Aman","Wrapped.","I started the year building a habit tracker. By August, I was working in cybersecurity at Siemens."],
  ["The opening track","11 commits","on day one.","I made my first 11 commits of the year on January 1. Four new repositories followed in the next six weeks."],
  ["The rhythm","April","went big.","I made 64 commits in April. My busiest single day came earlier, with 23 on February 5."],
  ["On repeat","HabitX","took #1.","A habit tracker became my own habit. HabitX and ReelNotes together accounted for exactly half of my commits."],
  ["The new releases","Four repos.","31 days.","Between January 12 and February 11, I started four projects, from a toolbox for everyday tasks to a ticketing app on Solana."],
  ["The career switch","From AI","to security.","I worked on AI features at Topper IAS, then joined Siemens to help assess systems and document security risks."],
  ["The closing track","204 commits.","Two roles.","Seven public projects, one move into cybersecurity, and a habit tracker at the top of the list."]
]
const launches=[["12 JAN","Toolverse"],["31 JAN","Layoff Tracker"],["05 FEB","ReelNotes"],["11 FEB","SolTix"]]

function RecordArt({label}:{label:string}) {
  return <svg className="vinyl" aria-hidden="true" viewBox="-250 -250 500 500">
    <g className="spin">{Array.from({length:32},(_,i)=>
      <ellipse key={i} rx="234" ry="136" transform={`rotate(${i*5.625})`} fill="none" stroke="currentColor" strokeWidth="4"/>)}</g>
    <circle r="128" fill="var(--pop)"/>
    <text y="20" textAnchor="middle" fill="var(--black)" fontWeight="900" fontSize="72" letterSpacing="-5">{label}</text>
  </svg>
}

function Graphic({index}:{index:number}){
  if(index===2) return <div className="months">{monthly.map((n,i)=>
    <div key={i}><b>{n||""}</b><i style={{height:n+"%"}}/><small>{"JFMAMJJASOND"[i]}</small></div>)}</div>
  if(index===3) return <div className="tracks">{ranking.map(([name,n],i)=>
    <div key={name}><small>0{i+1}</small>{name}<b>{n}</b></div>)}</div>
  if(index===4) return <div className="tracks">{launches.map(([date,name])=>
    <div key={name}><small>{date}</small>{name}</div>)}</div>
  if(index===5) return <div className="roles26">
    <small>February – May</small><strong>Topper IAS</strong>Full Stack AI Developer
    <hr/><small>August – present</small><strong>Siemens</strong>Graduate Trainee Engineer · Cybersecurity
  </div>
  return <RecordArt label={index===0?"2026":index===1?"01/01":String(total)}/>
}

export default function Story(){
  const [index,setIndex]=useState(0)
  const [playing,setPlaying]=useState(false)
  const start=useRef<number|null>(null)
  const last=index===stories.length-1
  function jump(n:number){
    setPlaying(false)
    setIndex(Math.max(0,Math.min(n,stories.length-1)))
  }
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==="ArrowRight")jump(index+1)
      if(e.key==="ArrowLeft")jump(index-1)
    }
    window.addEventListener("keydown",key)
    return ()=>window.removeEventListener("keydown",key)
  },[index])
  useEffect(()=>{
    if(!playing || last)return
    const timer=setTimeout(()=>{
      setIndex(index+1)
      if(index+2===stories.length)setPlaying(false)
    },8500)
    return ()=>clearTimeout(timer)
  },[index,playing,last])
  const [label,first,second,copy]=stories[index]
  return <main className="year26" data-slide={index} data-playing={playing}>
    <header>
      <a href="/" aria-label="Back to portfolio">a.</a>
      <nav aria-label="Choose a chapter">{stories.map(([name],i)=>
        <button key={name} onClick={()=>jump(i)} aria-label={name} aria-current={index===i?"step":undefined} data-seen={i<=index}/>)}</nav>
      <a href="/" aria-label="Close recap"><X/></a>
    </header>
    <section key={index} aria-live="polite"
      onTouchStart={e=>start.current=e.touches[0].clientX}
      onTouchEnd={e=>{
        if(start.current===null)return
        const dx=e.changedTouches[0].clientX-start.current
        if(Math.abs(dx)>60)jump(index+(dx<0?1:-1))
        start.current=null
      }}>
      <div className="lyrics">
        <small>0{index+1} / 07 &nbsp; ✳ &nbsp; {label}</small>
        <h1>{first}<br/>{second}</h1>
        <p>{copy}</p>
        {last && <a className="poster" href="/aman-wrapped-2026.png" download><Download size={18}/> Save recap card</a>}
      </div>
      <div className="art26"><Graphic index={index}/></div>
    </section>
    <footer>
      <div><a href="https://github.com/aman124598">GitHub ↗</a> · 7 portfolio repos · Default branches<br/>1 Jan – 23 Dec 2026 · IST</div>
      <div className="player">
        <button disabled={!index} onClick={()=>jump(index-1)} aria-label="Previous chapter"><ArrowLeft/></button>
        {!last && <button onClick={()=>setPlaying(!playing)} aria-label={playing?"Pause":"Autoplay"}>{playing?<Pause/>:<Play/>}</button>}
        <button onClick={()=>jump(last?0:index+1)} aria-label={last?"Replay":"Next chapter"}>{last?<RotateCcw/>:<ArrowRight/>}</button>
      </div>
    </footer>
  </main>
}
