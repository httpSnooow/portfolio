import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  getAdjacentPosts,
  getPostBySlug,
  type BlogContentBlock,
} from '@/data/blog';
import { BLOG_INDEX_HREF, toBlogPostHref } from '@/lib/router';
import { BlurFade } from '@/components/magic/blur-fade';
import { BlogCoverArtwork } from '@/components/artwork/blog-covers';
import { Badge } from '@/components/ui/badge';

export interface BlogPostViewProps {
  slug: string;
}

const BLUR_FADE_DELAY = 0.04;

function ArticleBlock({ block }: { block: BlogContentBlock }) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-pretty text-sm leading-7 text-foreground/90 sm:text-[15px]">
          {block.text}
        </p>
      );

    case 'heading':
      if (block.level === 2) {
        return (
          <h2 className="pt-4 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {block.text}
          </h2>
        );
      }
      return (
        <h3 className="pt-3 text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {block.text}
        </h3>
      );

    case 'quote':
      return (
        <blockquote className="border-l-2 border-accent-iris bg-surface/50 px-4 py-3 text-sm italic leading-relaxed text-muted-foreground rounded-r-md">
          {block.text}
        </blockquote>
      );

    case 'code':
      return (
        <figure className="overflow-hidden rounded-lg border border-border bg-card">
          <figcaption className="flex items-center justify-between border-b border-border bg-surface/70 px-3.5 py-2 font-mono text-[11px] font-medium text-accent-foam">
            <span>{block.language}</span>
            <span className="text-muted-foreground">snippet</span>
          </figcaption>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
            <code>{block.code}</code>
          </pre>
        </figure>
      );

    case 'list':
      if (block.ordered) {
        return (
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
            {block.items.map((item) => (
              <li key={item} className="pl-1">
                {item}
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
      );

    case 'checklist':
      return (
        <ul className="space-y-2.5 rounded-lg border border-border bg-card/60 p-4">
          {block.items.map((item) => (
            <li
              key={item.text}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
            >
              <span
                aria-hidden="true"
                className={
                  item.checked
                    ? 'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border border-accent-iris bg-accent-iris/20 text-accent-iris'
                    : 'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border border-border bg-surface'
                }
              >
                {item.checked ? (
                  <Check className="size-3" strokeWidth={2.5} />
                ) : null}
              </span>
              <span className="sr-only">
                {item.checked ? 'Completed:' : 'Pending:'}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      );
  }
}

export function BlogPostView({ slug }: BlogPostViewProps) {
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <section className="flex flex-col items-center space-y-4 py-16 text-center">
        <span className="inline-block rounded-lg bg-surface px-3 py-1 font-mono text-xs font-medium text-accent-rose">
          404 · Not found
        </span>
        <h1 className="text-3xl font-bold tracking-tighter">
          Article not found
        </h1>
        <p className="max-w-md text-sm text-muted-foreground">
          The article you requested doesn&apos;t exist or may have been moved.
        </p>
        <a
          href={BLOG_INDEX_HREF}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          <span>Back to Blog</span>
        </a>
      </section>
    );
  }

  const { previous, next } = getAdjacentPosts(post.slug);

  return (
    <article className="flex flex-col space-y-8">
      {/* Back navigation */}
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div>
          <a
            href={BLOG_INDEX_HREF}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span>Back to Blog</span>
          </a>
        </div>
      </BlurFade>

      {/* Post header */}
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <header className="space-y-4">
          <Badge variant="secondary" className="text-[11px]">
            {post.category}
          </Badge>

          <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
            <time dateTime={post.publishedAt}>{post.date}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded px-2 py-0.5 text-[11px] font-medium"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </header>
      </BlurFade>

      {/* Aesthetic ASCII Hero Cover */}
      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <BlogCoverArtwork
          scene={post.cover}
          title={post.title}
          caption={post.coverCaption}
          variant="hero"
        />
      </BlurFade>

      <hr className="border-border" />

      {/* Clean reading prose */}
      <BlurFade delay={BLUR_FADE_DELAY * 4}>
        <div className="space-y-5">
          {post.blocks.map((block, index) => (
            <ArticleBlock key={`${post.slug}-block-${index}`} block={block} />
          ))}
        </div>
      </BlurFade>

      {/* Adjacent post navigation */}
      <footer className="border-t border-border pt-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {previous ? (
            <a
              href={toBlogPostHref(previous.slug)}
              className="group flex flex-col space-y-1 rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-accent-iris/50"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-3" />
                <span>Previous</span>
              </span>
              <span className="text-sm font-medium text-foreground transition-colors group-hover:text-accent-iris">
                {previous.title}
              </span>
            </a>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next ? (
            <a
              href={toBlogPostHref(next.slug)}
              className="group flex flex-col items-end space-y-1 rounded-lg border border-border bg-card p-3.5 text-right transition-colors hover:border-accent-iris/50"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <span>Next</span>
                <ArrowRight aria-hidden="true" className="size-3" />
              </span>
              <span className="text-sm font-medium text-foreground transition-colors group-hover:text-accent-iris">
                {next.title}
              </span>
            </a>
          ) : null}
        </div>
      </footer>
    </article>
  );
}
