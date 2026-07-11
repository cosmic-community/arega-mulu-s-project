import Link from 'next/link'
import { getPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const revalidate = 60

export default async function HomePage() {
  const posts = await getPosts()
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 to-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Welcome to Arega Mulu&apos;s Project
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Stories, insights, and ideas — thoughtfully written and beautifully presented.
          </p>
          <Link
            href="/posts"
            className="inline-block mt-8 px-6 py-3 bg-brand-600 text-white font-semibold rounded-lg hover:bg-brand-700 transition-colors"
          >
            Browse All Posts
          </Link>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Post</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center rounded-2xl overflow-hidden border border-gray-200 bg-white">
            <Link href={`/posts/${featured.slug}`} className="block">
              {featured.metadata?.featured_image ? (
                <img
                  src={`${featured.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                  alt={featured.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-64 bg-gradient-to-br from-brand-100 to-brand-300" />
              )}
            </Link>
            <div className="p-8">
              {featured.metadata?.category && (
                <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {featured.metadata.category.metadata?.name || featured.metadata.category.title}
                </span>
              )}
              <Link href={`/posts/${featured.slug}`}>
                <h3 className="mt-2 text-2xl font-bold text-gray-900 hover:text-brand-600 transition-colors">
                  {featured.title}
                </h3>
              </Link>
              {featured.metadata?.excerpt && (
                <p className="mt-3 text-gray-600">{featured.metadata.excerpt}</p>
              )}
              <Link
                href={`/posts/${featured.slug}`}
                className="inline-block mt-4 text-brand-600 font-medium hover:text-brand-700"
              >
                Read more →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recent posts */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {rest.length > 0 && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Posts</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
        {posts.length === 0 && (
          <p className="text-center text-gray-500 py-12">No posts available yet.</p>
        )}
      </section>
    </div>
  )
}