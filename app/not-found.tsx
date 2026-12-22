import { Navbar } from "@/components/Navbar"
export default function NotFound(){
  return <main className="folio journal"><div className="frame"><Navbar/>
    <section className="reading"><small>Error 404</small>
      <h1>Page not found<span>.</span></h1><a className="solid" href="/">Back home ↗</a>
    </section>
  </div></main>
}
