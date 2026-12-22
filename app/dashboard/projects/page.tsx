import { getProjects } from '@/lib/db';
import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';

export const dynamic = "force-dynamic"

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Projects</h1>
        <Link
          href="/dashboard/projects/new"
          className="primary"
        >
          Add New Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="record text-center">
          <p className="">No projects yet. Create your first project!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="record"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-2">
                    {project.title}
                    {project.featured && (
                      <span className="ml-2 px-2 py-1 text-xs highlight rounded">
                        Featured
                      </span>
                    )}
                  </h2>
                  <p className=" mb-3">{project.description}</p>
                  {project.technologies.length > 0 && <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs chip rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>}
                  <div className="flex flex-wrap gap-4 text-sm">
                    {project.releaseUrl && <a className="external" href={project.releaseUrl}>Release &#8599;</a>}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="external"
                      >
                        Live Demo →
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="external"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    href={`/dashboard/projects/${project.id}/edit`}
                    className="edit"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={project.id} type="project" itemName={project.title} />
                </div>
              </div>
              <div className="mt-4 text-xs">
                Created: {new Date(project.createdAt).toLocaleString()} | Updated:{' '}
                {new Date(project.updatedAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
