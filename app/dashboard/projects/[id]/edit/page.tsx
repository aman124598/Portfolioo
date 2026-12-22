'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProjectFormData {
  title: string;
  description: string;
  technologies: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  releaseUrl: string;
  featured: boolean;
}

export default function EditProjectPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState<ProjectFormData>({
    title: '',
    description: '',
    technologies: '',
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    releaseUrl: '',
    featured: false,
  });

  useEffect(() => {
    fetch(`/api/projects/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setFormData({
          title: data.title,
          description: data.description,
          technologies: data.technologies.join(', '),
          imageUrl: data.imageUrl || '',
          liveUrl: data.liveUrl || '',
          githubUrl: data.githubUrl || '',
          releaseUrl: data.releaseUrl || '',
          featured: data.featured,
        });
        setFetching(false);
      })
      .catch(() => {
        alert('Failed to load project');
        router.push('/dashboard/projects');
      });
  }, [params.id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/projects/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          technologies: formData.technologies.split(',').map(t => t.trim()).filter(Boolean),
        }),
      });

      if (res.ok) {
        router.push('/dashboard/projects');
        router.refresh();
      } else {
        alert('Failed to update project');
        setLoading(false);
      }
    } catch (error) {
      alert('An error occurred');
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="">Loading...</div>;
  }

  return (
    <div>
      <a className="back" href="/dashboard/projects">All projects</a>
      <h1>Edit Project</h1>

      <form onSubmit={handleSubmit} className="editor">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Title *
            </label>
            <input
              type="text"
              required
              className="field"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description *
            </label>
            <textarea
              required
              rows={4}
              className="field"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Technologies (optional, comma-separated)
            </label>
            <input
              type="text"
              placeholder="React, JavaScript, Next.js"
              className="field"
              value={formData.technologies}
              onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Image URL
            </label>
            <input
              type="url"
              className="field"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Live URL
            </label>
            <input
              type="url"
              className="field"
              value={formData.liveUrl}
              onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              GitHub URL
            </label>
            <input
              type="url"
              className="field"
              value={formData.githubUrl}
              onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Release URL
            </label>
            <input
              type="url"
              className="field"
              value={formData.releaseUrl}
              onChange={(e) => setFormData({ ...formData, releaseUrl: e.target.value })}
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="featured"
              className="w-4 h-4"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <label htmlFor="featured" className="ml-2 text-sm">
              Mark as featured project
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="action"
            >
              {loading ? 'Updating...' : 'Update Project'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="action"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
