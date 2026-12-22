import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

export default function BlogLayout({ children }: {children: React.ReactNode}) {
  return <main className="folio journal" id="hero"><div className="frame">
    <Navbar/>{children}<Footer/>
  </div></main>
}
