import Link from 'next/link';
import { Post } from '../lib/types';
import { getAmericanDate } from '../lib/utils';

interface Props {
  post: Post;
}

export default function BlogPostCard({ post }: Props) {
  return (
    <div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="font-semibold">
          <Link
            href={`/blog/${post.slug}`}
            className="underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
            {post.title}
          </Link>
        </h3>
        <time dateTime={post.date} className="shrink-0 text-sm text-subtle tabular-nums">
          {getAmericanDate(new Date(post.date))}
        </time>
      </div>

      <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-muted">{post.excerpt}</p>
    </div>
  );
}
