import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | { view: 'home'; anchor?: string }
  | { view: 'blog' }
  | { view: 'post'; slug: string };

export const BLOG_INDEX_HREF = '#/blog';

export function toBlogPostHref(slug: string): string {
  return `#/blog/${encodeURIComponent(slug)}`;
}

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function parseHashRoute(hash: string): AppRoute {
  const trimmed = hash.trim();
  if (!trimmed || trimmed === '#' || trimmed === '#/') {
    return { view: 'home', anchor: undefined };
  }

  const withoutHash = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed;

  if (withoutHash.startsWith('/')) {
    const [pathOnly] = withoutHash.split('?');
    const normalizedPath = pathOnly.replace(/\/+$/, '');

    if (normalizedPath === '' || normalizedPath === '/') {
      return { view: 'home', anchor: undefined };
    }

    if (normalizedPath === '/blog') {
      return { view: 'blog' };
    }

    if (normalizedPath.startsWith('/blog/')) {
      const rawSlug = normalizedPath.slice('/blog/'.length);
      if (rawSlug.length > 0) {
        return { view: 'post', slug: safeDecodeURIComponent(rawSlug) };
      }
      return { view: 'blog' };
    }

    return { view: 'home', anchor: undefined };
  }

  return { view: 'home', anchor: withoutHash };
}

function readCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') {
    return { view: 'home', anchor: undefined };
  }
  return parseHashRoute(window.location.hash);
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(readCurrentRoute);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigate = useCallback((href: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    if (window.location.hash === href) {
      setRoute(parseHashRoute(href));
      return;
    }
    window.location.hash = href;
  }, []);

  return { route, navigate };
}
