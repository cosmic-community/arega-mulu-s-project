// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

export const revalidate = 60

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content)
  const category = post.metadata?.category
  const author = post.metadata?.author
  const publishedDate = post.metadata?.published_date

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {category && (
        <Link
          href={`/categories/${category.slug}`}
          className="text-sm font-semibold uppercase tracking-wide text-brand-600 hover:text-brand-700"
        >
          {getMetafieldValue(category.metadata?.name) || category.title}
        </Link>
      )}
      <h1 className="mt-3 text-4xl font-bold text-gray-900 tracking-tight">{post.title}</h1>

      <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-2 hover:text-brand-600">
            {author.metadata?.profile_photo ? (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={getMetafieldValue(author.metadata?.full_name) || author.title}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <span className="w-8 h-8 rounded-full bg-brand-200 flex items-center justify-center text-sm">
                👤
              </span>
            )}
            <span>{getMetafieldValue(author.metadata?.full_name) || author.title}</span>
          </Link>
        )}
        {publishedDate && <span>{formatDate(publishedDate)}</span>}
      </div>

      {featuredImage && (
        <img
          src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={post.title}
          width={800}
          height={450}
          className="mt-8 w-full rounded-xl object-cover"
        />
      )}

      {content && (
        <div
          className="prose prose-lg max-w-none mt-8"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link href="/posts" className="text-brand-600 font-medium hover:text-brand-700">
          ← Back to all posts
        </Link>
      </div>
    </article>
  )
}