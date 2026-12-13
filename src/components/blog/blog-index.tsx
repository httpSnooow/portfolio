import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  groupPostsByCategory,
  type BlogCategory,
  type BlogPost,
} from '@/data/blog';
import { toBlogPostHref } from '@/lib/router';
import { BlurFade } from '@/components/magic/blur-fade';
import { Badge } from '@/components/ui/badge';
import { BlogCard } from '@/components/blog/blog-card';
import { cn } from '@/lib/utils';

export interface BlogIndexProps {
  posts?: readonly BlogPost[];
}

type CategoryFilter = 'All' | BlogCategory;

const BLUR_FADE_DELAY = 0.04;

export function BlogIndex({ posts = BLOG_POSTS }: BlogIndexProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const featuredPosts = useMemo(
    () => posts.filter((post) => post.featured),
    [posts]
  );

  const visiblePosts = useMemo(
    () =>
      activeCategory === 'All'
        ? posts
        : posts.filter((post) => post.category === activeCategory),
    [posts, activeCategory]
  );

  const grouped = useMemo(
    () => groupPostsByCategory(visiblePosts),
    [visiblePosts]
  );

  const availableCategories = useMemo(
    () =>
      BLOG_CATEGORIES.filter((category) =>
        posts.some((post) => post.category === category)
      ),
    [posts]
  );

  return (
    <div className="flex flex-col space-y-10">
      {/* Top back bar */}
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div>
          <a
            href="#hero"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span>Back to Portfolio</span>
          </a>
        </div>
      </BlurFade>

      {/* Editorial header */}
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <header className="flex flex-col items-center space-y-3 text-center">
          <span className="inline-block rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
            Writing &amp; Notes
          </span>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
            Blog
          </h1>
          <p className="max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base">
            Lorem ipsum placeholder essays and technical drafts — clean layout
            paired with generative Rosé Pine ASCII covers.
          </p>
        </header>
      </BlurFade>

      {/* Category filter pills */}
      {availableCategories.length > 0 ? (
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {(['All', ...availableCategories] as const).map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'min-h-9 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    isSelected
                      ? 'border-transparent bg-primary text-primary-foreground shadow-xs'
                      : 'border-border bg-card text-muted-foreground hover:border-accent-iris/50 hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </BlurFade>
      ) : null}

      {/* Featured aesthetic cards when viewing All */}
      {activeCategory === 'All' && featuredPosts.length > 0 ? (
        <section aria-labelledby="featured-writing-heading" className="space-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="flex items-center justify-between">
              <h2
                id="featured-writing-heading"
                className="text-sm font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Featured
              </h2>
              <span className="font-mono text-xs text-muted-foreground">
                {featuredPosts.length} highlights
              </span>
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {featuredPosts.map((post, index) => (
              <BlurFade
                key={post.slug}
                delay={BLUR_FADE_DELAY * 4 + index * 0.04}
                className="h-full"
              >
                <BlogCard post={post} />
              </BlurFade>
            ))}
          </div>
        </section>
      ) : null}

      {/* Clean categorized archive */}
      {grouped.length > 0 ? (
        <div className="space-y-8">
          {grouped.map((group, groupIndex) => (
            <BlurFade
              key={group.category}
              delay={Math.min(BLUR_FADE_DELAY * 4 + groupIndex * 0.04, 0.14)}
            >
              <section className="space-y-2">
                <div className="flex items-baseline justify-between gap-2 pb-1">
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    {group.category}
                  </h2>
                  <span className="font-mono text-xs text-muted-foreground">
                    {group.posts.length}{' '}
                    {group.posts.length === 1 ? 'post' : 'posts'}
                  </span>
                </div>

                <ol className="divide-y divide-border/75 border-y border-border/75">
                  {group.posts.map((post, postIndex) => (
                    <li key={post.slug}>
                      <a
                        href={toBlogPostHref(post.slug)}
                        className="group flex min-h-14 items-start justify-between gap-4 py-3.5 transition-colors hover:bg-surface/40 sm:px-2 sm:-mx-2 sm:rounded-md"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline gap-2.5">
                            <span className="shrink-0 font-mono text-xs text-accent-iris">
                              {String(postIndex + 1).padStart(2, '0')}.
                            </span>
                            <span className="text-sm font-medium tracking-tight text-foreground transition-colors group-hover:text-accent-iris sm:text-base">
                              {post.title}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pl-7 text-xs text-muted-foreground">
                            <time
                              dateTime={post.publishedAt}
                              className="font-mono text-[11px]"
                            >
                              {post.date}
                            </time>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[11px]">
                              {post.readTime}
                            </span>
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
                        </div>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-iris"
                        />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            </BlurFade>
          ))}
        </div>
      ) : (
        <section className="flex flex-col items-center space-y-3 rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center">
          <BookOpen
            aria-hidden="true"
            className="size-6 text-muted-foreground"
            strokeWidth={1.6}
          />
          <p className="text-sm font-medium text-foreground">
            No articles published yet
          </p>
          <p className="max-w-sm text-xs text-muted-foreground">
            {activeCategory !== 'All'
              ? `No entries found under ${activeCategory}.`
              : 'Drafts and engineering write-ups will appear here soon.'}
          </p>
          {activeCategory !== 'All' ? (
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-1 min-h-9 cursor-pointer rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Show all posts
            </button>
          ) : null}
        </section>
      )}
    </div>
  );
}
