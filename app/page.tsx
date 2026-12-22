import { getExperiences, getProjects } from "@/lib/portfolio-data"
import Portfolio from "./PortfolioClient"

// The Postgres driver uses fetch. Read the latest admin changes on every request.
export const fetchCache = "force-no-store"

export const dynamic = "force-dynamic"

export default async function Home() {
  const [experiences, projects] = await Promise.all([getExperiences(), getProjects()])
  return <Portfolio experiences={experiences} projects={projects} />
}
