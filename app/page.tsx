import React from "react"
import { getExperiences, getProjects } from "@/lib/portfolio-data"
import { getPinnedGitHubProjects } from "@/lib/github"
import PortfolioClient from "./PortfolioClient"

// Force dynamic rendering to always fetch fresh data
export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function AmanPortfolio() {
  // Fetch pinned repositories from GitHub
  const githubProjects = await getPinnedGitHubProjects();

  // Fetch admin-created projects
  const adminProjects = await getProjects();

  // Fetch experiences from admin panel data
  const adminExperiences = await getExperiences();

  const transformedGitHubProjects = githubProjects.map((project) => ({
    ...project,
    source: "GitHub" as const,
  }));

  const transformedAdminProjects = adminProjects.map((project) => ({
    title: project.title,
    description: project.description,
    image: project.imageUrl || "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
    tech: project.technologies,
    github: project.githubUrl || "#",
    live: project.liveUrl || "#",
    featured: project.featured,
    source: "Admin" as const,
  }));

  const projects = [...transformedGitHubProjects, ...transformedAdminProjects];
  
  // Static fallback experience (in case admin has no experiences)
  const staticExperience = {
    title: "Cybersecurity Intern",
    company: "CFSS Cyber and Forensics Security Solutions",
    location: "Bangalore",
    startDate: "2024-03",
    endDate: "2024-04",
    current: false,
    description: "Internship focused on cybersecurity and penetration testing",
    responsibilities: [
      "Performed vulnerability testing with tools like Nmap, Wireshark, and Burp Suite",
      "Practiced ethical hacking and security assessment methodologies in real-world environments",
      "Gained hands-on experience with penetration testing frameworks and security protocols"
    ]
  };
  
  // Use admin experiences if available, otherwise use static
  const experiences = adminExperiences.length > 0 ? adminExperiences : [staticExperience];

  return <PortfolioClient projects={projects} experiences={experiences} />
}
