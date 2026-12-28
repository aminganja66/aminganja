import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { formatDate, readingMinutes, type Post } from '@/lib/blog'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="reading-entry">
      <div>
        <div className="reading-meta">
          <span>{post.category}</span>
          <time dateTime={post.datePublished}>
            {formatDate(post.datePublished)}
          </time>
          <span>{readingMinutes(post)} min read</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span className="reading-link">
          Read the article{' '}
          <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
        </span>
      </div>
      {post.cover.src !== '/share.png' && (
        <div className="reading-cover">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            sizes="(max-width: 640px) 90vw, 320px"
            className="object-cover"
          />
        </div>
      )}
    </Link>
  )
}
