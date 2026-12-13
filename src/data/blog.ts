import type { AsciiSceneKey } from '@/lib/ascii-art';

export const BLOG_CATEGORIES = [
  'Backend & Architecture',
  'Distributed Systems',
  'Security & Hardening',
  'Engineering Notes',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'quote'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; ordered?: boolean; items: readonly string[] }
  | {
      type: 'checklist';
      items: readonly { text: string; checked: boolean }[];
    };

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  publishedAt: string;
  readTime: string;
  category: BlogCategory;
  tags: readonly string[];
  cover: AsciiSceneKey;
  coverCaption: string;
  excerpt: string;
  featured: boolean;
  blocks: readonly BlogContentBlock[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'lorem-ipsum-hexagonal-boundaries',
    title: 'Lorem Ipsum Dolor Sit Amet',
    date: 'Dec 10, 2026',
    publishedAt: '2026-12-10',
    readTime: '4 min read',
    category: 'Backend & Architecture',
    tags: ['Kotlin', 'Architecture', 'Spring Boot'],
    cover: 'horizon-shimmer',
    coverCaption: 'ascii://horizon-shimmer',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras in ipsum in tortor tempor elementum nec eu massa, fusce eget leo sed tortor ultrices.',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Vestibulum blandit dolor id interdum volutpat',
      },
      {
        type: 'paragraph',
        text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Aliquam aliquet mi in tortor consectetur malesuada. Praesent imperdiet hendrerit nunc, sit amet aliquet augue bibendum id.',
      },
      {
        type: 'quote',
        text: 'Quisque nulla magna, accumsan at fermentum vitae, molestie at neque. Etiam efficitur ornare lectus, quis mattis mauris iaculis facilisis.',
      },
      {
        type: 'code',
        language: 'kotlin',
        code: `interface DomainPort<in Command, out Result> {
  suspend fun execute(command: Command): Result
}

// Placeholder snippet — replace with real architecture notes`,
      },
      {
        type: 'checklist',
        items: [
          {
            text: 'Duis sit amet imperdiet elit, phasellus eget neque at dolor rhoncus feugiat.',
            checked: true,
          },
          {
            text: 'Sed vehicula nunc urna, nec imperdiet nisl pulvinar sit amet.',
            checked: false,
          },
          {
            text: 'Pellentesque vel convallis dui, nam suscipit mauris metus ac facilisis.',
            checked: false,
          },
        ],
      },
    ],
  },
  {
    slug: 'consectetur-adipiscing-distributed-clocks',
    title: 'Consectetur Adipiscing Elit',
    date: 'Nov 28, 2026',
    publishedAt: '2026-11-28',
    readTime: '5 min read',
    category: 'Distributed Systems',
    tags: ['WebSocket', 'Concurrency', 'System Design'],
    cover: 'botanical-matrix',
    coverCaption: 'ascii://botanical-matrix',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent imperdiet hendrerit nunc, sit amet aliquet augue bibendum id vitae pellentesque.',
    featured: true,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc facilisis lectus non nibh faucibus varius. Vestibulum blandit dolor id interdum volutpat. Aliquam sed sapien nec nisi consectetur pretium.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Maecenas consequat vel turpis nec varius',
      },
      {
        type: 'paragraph',
        text: 'Mauris magna velit, sodales vitae pellentesque non, mollis non mi. Donec vestibulum sagittis libero sit amet tincidunt. Cras pellentesque eros tristique est ultricies viverra. Quisque tristique sodales porta.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'In gravida varius dui, etiam eu sapien efficitur rhoncus erat at interdum risus.',
          'Ut bibendum sed tortor ornare efficitur, phasellus varius justo ac ligula venenatis.',
          'Nullam facilisis eros id dolor lacinia efficitur, integer vel dui auctor commodo.',
        ],
      },
      {
        type: 'code',
        language: 'typescript',
        code: `export type ClockTick = Readonly<{
  epochMs: number;
  skewBudgetMs: number;
}>;`,
      },
      {
        type: 'paragraph',
        text: 'Aliquam sit amet ante eleifend, feugiat purus quis, vestibulum velit. Maecenas finibus imperdiet elit, quis ultrices enim elementum et. Morbi id ligula eget lacus efficitur varius.',
      },
    ],
  },
  {
    slug: 'sed-do-eiusmod-query-tuning',
    title: 'Sed Do Eiusmod Tempor Incididunt',
    date: 'Nov 14, 2026',
    publishedAt: '2026-11-14',
    readTime: '3 min read',
    category: 'Backend & Architecture',
    tags: ['PostgreSQL', 'Performance', 'SQL'],
    cover: 'orbital-topology',
    coverCaption: 'ascii://orbital-topology',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer odio sapien, laoreet a arcu vitae, pellentesque imperdiet neque vestibulum purus.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque neque massa, auctor faucibus tincidunt vel, gravida vel urna. Donec ornare risus pellentesque odio elementum sagittis quis volutpat magna.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Aliquam pharetra orci nec ipsum finibus',
      },
      {
        type: 'paragraph',
        text: 'Maecenas a blandit mi, ut varius leo. Cras molestie sodales nisi vitae facilisis. Integer vel dui auctor, commodo massa eu, malesuada lacus. Maecenas rutrum tincidunt mi, at vestibulum massa vestibulum et.',
      },
      {
        type: 'code',
        language: 'sql',
        code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at
FROM domain_events
WHERE tenant_id = $1
ORDER BY created_at DESC
LIMIT 50;`,
      },
      {
        type: 'paragraph',
        text: 'Praesent ornare, augue id placerat pretium, turpis lorem maximus turpis, quis posuere diam augue at elit. Nullam sit amet vestibulum purus.',
      },
    ],
  },
  {
    slug: 'ut-labore-security-by-design',
    title: 'Ut Labore Et Dolore Magna Aliqua',
    date: 'Oct 30, 2026',
    publishedAt: '2026-10-30',
    readTime: '6 min read',
    category: 'Security & Hardening',
    tags: ['AppSec', 'Linux', 'Zero Trust'],
    cover: 'terminal-rain',
    coverCaption: 'ascii://terminal-rain',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed imperdiet nisi sed nibh tincidunt, sollicitudin ultricies ex pellentesque orci varius.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In molestie sapien in velit luctus, vitae rutrum nunc dignissim. Phasellus a pellentesque risus. Sed imperdiet nisi sed nibh tincidunt.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Praesent malesuada bibendum est id dictum',
      },
      {
        type: 'list',
        items: [
          'Praesent aliquam metus dignissim orci vehicula, venenatis suscipit magna blandit.',
          'Vivamus blandit molestie porttitor, suspendisse tristique semper nunc at suscipit.',
          'Sed sed convallis libero, aliquam fermentum malesuada volutpat.',
        ],
      },
      {
        type: 'quote',
        text: 'Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
      },
      {
        type: 'paragraph',
        text: 'Donec vestibulum sagittis libero sit amet tincidunt. Cras pellentesque eros tristique est ultricies viverra. Etiam vel est enim, donec imperdiet metus vel ligula tempus vulputate.',
      },
    ],
  },
  {
    slug: 'quis-nostrud-event-driven-resilience',
    title: 'Quis Nostrud Exercitation Ullamco',
    date: 'Oct 12, 2026',
    publishedAt: '2026-10-12',
    readTime: '4 min read',
    category: 'Distributed Systems',
    tags: ['Azure', 'CI/CD', 'Reliability'],
    cover: 'orbital-topology',
    coverCaption: 'ascii://orbital-topology',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tristique semper nunc at suscipit, sed sed convallis libero fermentum.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Curabitur pretium tincidunt lacus',
      },
      {
        type: 'paragraph',
        text: 'Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.',
      },
      {
        type: 'checklist',
        items: [
          {
            text: 'Duis ac tellus et risus vulputate vehicula.',
            checked: true,
          },
          {
            text: 'Donec lobortis risus a elit, etiam tempor ultrices ullamcorper.',
            checked: true,
          },
          {
            text: 'Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis.',
            checked: false,
          },
        ],
      },
    ],
  },
  {
    slug: 'duis-aute-irure-craftsmanship',
    title: 'Duis Aute Irure Dolor In Reprehenderit',
    date: 'Sep 25, 2026',
    publishedAt: '2026-09-25',
    readTime: '3 min read',
    category: 'Engineering Notes',
    tags: ['SDD', 'Tooling', 'Workflow'],
    cover: 'terminal-rain',
    coverCaption: 'ascii://terminal-rain',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
    featured: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Pellentesque habitant morbi tristique senectus',
      },
      {
        type: 'paragraph',
        text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      },
      {
        type: 'quote',
        text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      },
      {
        type: 'paragraph',
        text: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.',
      },
    ],
  },
];

export function getFeaturedPosts(): readonly BlogPost[] {
  return BLOG_POSTS.filter((post) => post.featured);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function groupPostsByCategory(
  posts: readonly BlogPost[]
): readonly { category: BlogCategory; posts: readonly BlogPost[] }[] {
  return BLOG_CATEGORIES.map((category) => ({
    category,
    posts: posts.filter((post) => post.category === category),
  })).filter((group) => group.posts.length > 0);
}

export function getAdjacentPosts(slug: string): {
  previous: BlogPost | undefined;
  next: BlogPost | undefined;
} {
  const idx = BLOG_POSTS.findIndex((post) => post.slug === slug);
  if (idx === -1) {
    return { previous: undefined, next: undefined };
  }
  return {
    previous: idx > 0 ? BLOG_POSTS[idx - 1] : undefined,
    next: idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : undefined,
  };
}
