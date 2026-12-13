import { describe, expect, it } from 'vitest';
import { parseHashRoute, toBlogPostHref, BLOG_INDEX_HREF } from '@/lib/router';
import {
  ASCII_SCENES,
  computeAsciiFrame,
  frameToPlainText,
} from '@/lib/ascii-art';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getAdjacentPosts,
  getFeaturedPosts,
  getPostBySlug,
  groupPostsByCategory,
} from '@/data/blog';

describe('hash router (parseHashRoute)', () => {
  it('resolves empty, root, and in-page anchor hashes to the home view', () => {
    expect(parseHashRoute('')).toEqual({ view: 'home', anchor: undefined });
    expect(parseHashRoute('#')).toEqual({ view: 'home', anchor: undefined });
    expect(parseHashRoute('#/')).toEqual({ view: 'home', anchor: undefined });
    expect(parseHashRoute('#hero')).toEqual({ view: 'home', anchor: 'hero' });
    expect(parseHashRoute('#projects')).toEqual({ view: 'home', anchor: 'projects' });
    expect(parseHashRoute('#certifications')).toEqual({
      view: 'home',
      anchor: 'certifications',
    });
  });

  it('resolves #/blog and trailing slash variants to the blog index view', () => {
    expect(BLOG_INDEX_HREF).toBe('#/blog');
    expect(parseHashRoute('#/blog')).toEqual({ view: 'blog' });
    expect(parseHashRoute('#/blog/')).toEqual({ view: 'blog' });
    expect(parseHashRoute('#/blog?tag=kotlin')).toEqual({ view: 'blog' });
  });

  it('resolves #/blog/<slug> to the post view with decoded slug', () => {
    expect(toBlogPostHref('lorem-ipsum-boundaries')).toBe(
      '#/blog/lorem-ipsum-boundaries'
    );
    expect(parseHashRoute('#/blog/lorem-ipsum-boundaries')).toEqual({
      view: 'post',
      slug: 'lorem-ipsum-boundaries',
    });
    expect(parseHashRoute('#/blog/lorem-ipsum-boundaries/')).toEqual({
      view: 'post',
      slug: 'lorem-ipsum-boundaries',
    });
    expect(parseHashRoute('#/blog/hello%20world')).toEqual({
      view: 'post',
      slug: 'hello world',
    });
  });

  it('falls back safely on malformed percent-encoding without throwing', () => {
    expect(parseHashRoute('#/blog/%E0%A4%A')).toEqual({
      view: 'post',
      slug: '%E0%A4%A',
    });
  });
});

describe('aesthetic ASCII art engine (computeAsciiFrame)', () => {
  it('generates deterministic non-empty Rosé Pine ASCII grids for all 4 scenes', () => {
    expect(ASCII_SCENES).toEqual([
      'horizon-shimmer',
      'botanical-matrix',
      'orbital-topology',
      'terminal-rain',
    ]);

    for (const scene of ASCII_SCENES) {
      const frameA = computeAsciiFrame(scene, 40, 12, 0);
      const frameB = computeAsciiFrame(scene, 40, 12, 0);
      expect(frameA).toHaveLength(12);
      expect(frameA[0]).toHaveLength(40);
      expect(frameA).toEqual(frameB);

      const text = frameToPlainText(frameA);
      expect(text.trim().length).toBeGreaterThan(40);
    }
  });

  it('evolves frame glyphs smoothly across time', () => {
    for (const scene of ASCII_SCENES) {
      const t0 = frameToPlainText(computeAsciiFrame(scene, 36, 10, 0));
      const t1 = frameToPlainText(computeAsciiFrame(scene, 36, 10, 2.4));
      expect(t1).not.toBe(t0);
    }
  });
});

describe('blog Lorem Ipsum dataset integrity', () => {
  it('provides 6 Lorem Ipsum articles across 4 categories with 2 featured covers', () => {
    expect(BLOG_CATEGORIES.length).toBe(4);
    expect(BLOG_POSTS.length).toBe(6);

    const featured = getFeaturedPosts();
    expect(featured).toHaveLength(2);

    const slugs = new Set(BLOG_POSTS.map((p) => p.slug));
    expect(slugs.size).toBe(BLOG_POSTS.length);

    for (const post of BLOG_POSTS) {
      expect(BLOG_CATEGORIES).toContain(post.category);
      expect(ASCII_SCENES).toContain(post.cover);
      expect(post.excerpt.toLowerCase()).toContain('lorem');
      expect(post.blocks.length).toBeGreaterThanOrEqual(4);
      expect(post.tags.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('supports slug lookup, category grouping, and adjacent post navigation', () => {
    const first = BLOG_POSTS[0];
    expect(getPostBySlug(first.slug)).toEqual(first);
    expect(getPostBySlug('does-not-exist')).toBeUndefined();

    const grouped = groupPostsByCategory(BLOG_POSTS);
    expect(grouped.length).toBe(4);
    const totalGrouped = grouped.reduce((sum, g) => sum + g.posts.length, 0);
    expect(totalGrouped).toBe(BLOG_POSTS.length);

    const adjFirst = getAdjacentPosts(first.slug);
    expect(adjFirst.previous).toBeUndefined();
    expect(adjFirst.next).toEqual(BLOG_POSTS[1]);

    const last = BLOG_POSTS[BLOG_POSTS.length - 1];
    const adjLast = getAdjacentPosts(last.slug);
    expect(adjLast.previous).toEqual(BLOG_POSTS[BLOG_POSTS.length - 2]);
    expect(adjLast.next).toBeUndefined();
  });
});
