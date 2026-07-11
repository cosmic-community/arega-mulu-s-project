import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const category = post.metadata?.category
  const publishedDate = post.metadata?.published_date

  return (
    <article className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300">
      <Link href={`/posts/${post.slug}`} className="block">
        {featuredImage ? (
          <div className="aspect-[16/9] overflow-hidden bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={225}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="aspect-[16/9] bg-gradient-to-br from-brand-100 to-brand-300" />
        )}
      </Link>
      <div className="flex flex-col flex-1 p-5">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="text-xs font-semibold uppercase tracking-wide text-brand-600 hover:text-brand-700 mb-2"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <Link href={`/posts/${post.slug}`}>
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        {excerpt && (
          <p className="mt-2 text-sm text-gray-600 line-clamp-3 flex-1">{excerpt}</p>
        )}
        {publishedDate && (
          <p className="mt-4 text-xs text-gray-400">{formatDate(publishedDate)}</p>
        )}
      </div>
    </article>
  )
}