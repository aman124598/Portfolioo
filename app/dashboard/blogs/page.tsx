import { getBlogs } from '@/lib/db';
import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';

// Force dynamic rendering to always fetch fresh data
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Blog Posts</h1>
        <Link
          href="/dashboard/blogs/new"
          className="primary"
        >
          Write New Post
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div className="record text-center">
          <p className="">No blog posts yet. Write your first post!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="record"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-2">
                    {blog.title}
                    <span
                      className={`ml-2 px-2 py-1 text-xs rounded ${
                        blog.published
                          ? 'highlight'
                          : 'chip'
                      }`}
                    >
                      {blog.published ? 'Published' : 'Draft'}
                    </span>
                  </h2>
                  <p className=" mb-3">{blog.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs chip rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm">
                    By {blog.author} {blog.published && <a className="external" href={"/blog/"+blog.slug}>View post &#8599;</a>}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    href={`/dashboard/blogs/${blog.id}/edit`}
                    className="edit"
                  >
                    Edit
                  </Link>
                  <DeleteButton id={blog.id} type="blog" itemName={blog.title} />
                </div>
              </div>
              <div className="mt-4 text-xs">
                Created: {new Date(blog.createdAt).toLocaleString()} | Updated:{' '}
                {new Date(blog.updatedAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
