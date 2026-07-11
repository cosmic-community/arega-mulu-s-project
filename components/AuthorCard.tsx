import Link from 'next/link'
import type { Author } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const photo = author.metadata?.profile_photo
  const name = getMetafieldValue(author.metadata?.full_name) || author.title
  const jobTitle = getMetafieldValue(author.metadata?.job_title)

  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group flex flex-col items-center text-center p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-300"
    >
      {photo ? (
        <img
          src={`${photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
          alt={name}
          width={100}
          height={100}
          className="w-24 h-24 rounded-full object-cover mb-4"
        />
      ) : (
        <div className="w-24 h-24 rounded-full bg-brand-200 flex items-center justify-center text-3xl mb-4">
          👤
        </div>
      )}
      <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
        {name}
      </h3>
      {jobTitle && <p className="text-sm text-gray-500 mt-1">{jobTitle}</p>}
    </Link>
  )
}