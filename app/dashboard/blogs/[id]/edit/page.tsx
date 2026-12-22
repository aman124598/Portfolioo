'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

interface BlogFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  tags: string;
  coverImage: string;
  published: boolean;
}

export default function EditBlogPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState<BlogFormData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    author: '',
    tags: '',
    coverImage: '',
    published: false,
  });

  useEffect(() => {
    if (!id) return;
    
    fetch(`/api/blogs/${id}`)
      .then(res => res.json())
      .then(data => {
        setFormData({
          title: data.title,
          slug: data.slug,
          excerpt: data.excerpt,
          content: data.content,
          author: data.author,
          tags: data.tags.join(', '),
          coverImage: data.coverImage || '',
          published: data.published,
        });
        setFetching(false);
      })
      .catch(() => {
        alert('Failed to load blog post');
        router.push('/dashboard/blogs');
      });
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      });

      if (res.ok) {
        router.push('/dashboard/blogs');
        router.refresh();
      } else {
        alert('Failed to update blog post');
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
      <a className="back" href="/dashboard/blogs">All blogs</a>
      <h1>Edit Blog Post</h1>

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
              Slug *
            </label>
            <input
              type="text"
              required
              placeholder="my-blog-post"
              className="field"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
            <p className="mt-1 text-xs">
              URL-friendly version of the title
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Excerpt *
            </label>
            <textarea
              required
              rows={3}
              placeholder="A brief summary of your blog post..."
              className="field"
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Content * (Markdown supported)
            </label>
            <textarea
              required
              rows={15}
              placeholder="Write your blog post content here using Markdown..."
              className="field"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Author *
            </label>
            <input
              type="text"
              required
              className="field"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              placeholder="javascript, react, tutorial"
              className="field"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Cover Image URL
            </label>
            <input
              type="url"
              className="field"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="published"
              className="w-4 h-4"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
            />
            <label htmlFor="published" className="ml-2 text-sm">
              Published
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="action"
            >
              {loading ? 'Updating...' : 'Update Blog Post'}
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
