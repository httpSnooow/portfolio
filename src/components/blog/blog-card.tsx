import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '@/data/blog';
import { toBlogPostHref } from '@/lib/router';
import { BlogCoverArtwork } from '@/components/artwork/blog-covers';
import { Badge } from '@/components/ui/badge';

export interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const postHref = toBlogPostHref(post.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-foreground transition-all duration-300 ease-out hover:border-accent-iris/45 hover:shadow-md">
      <a
        href={postHref}
        aria-label={`Read ${post.title}`}
        className="block overflow-hidden"
      >
        <BlogCoverArtwork
          scene={post.cover}
          title={post.title}
          caption={post.coverCaption}
          className="group-hover:scale-[1.02]"
        />
      </a>

      <div className="flex flex-col space-y-1.5 px-3 pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <time dateTime={post.publishedAt} className="font-mono">
            {post.date}
          </time>
          <span className="font-mono">{post.readTime}</span>
        </div>

        <h3 className="text-base font-semibold tracking-tight text-foreground">
          <a
            href={postHref}
            className="transition-colors hover:text-accent-iris focus-visible:underline"
          >
            {post.title}
          </a>
        </h3>

        <p className="text-pretty text-xs leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
      </div>

      <div className="mt-auto flex flex-col px-3 pt-3">
        <div className="flex flex-wrap gap-1">
          {post.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="rounded px-1.5 py-0 text-[10px] font-medium"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center px-3 pb-3 pt-3">
        <a href={postHref} className="inline-flex">
          <Badge className="px-2 py-1 text-[10px]">
            <span>Read article</span>
            <ArrowUpRight aria-hidden="true" className="size-3" />
          </Badge>
        </a>
      </div>
    </article>
  );
}
