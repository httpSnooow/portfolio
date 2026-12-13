import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const rootDir = process.cwd();

describe('Custom domain metadata and crawlability (guideus.tech)', () => {
  it('declares canonical and og:url for https://guideus.tech/ in index.html', () => {
    const html = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf-8');
    expect(html).toContain('<link rel="canonical" href="https://guideus.tech/" />');
    expect(html).toContain('<meta property="og:url" content="https://guideus.tech/" />');
    expect(html).not.toContain('http://guideus.tech');
    expect(html).not.toContain('www.guideus.tech');
  });

  it('publishes valid robots.txt and sitemap.xml for https://guideus.tech/', () => {
    const robots = fs.readFileSync(path.resolve(rootDir, 'public/robots.txt'), 'utf-8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://guideus.tech/sitemap.xml');

    const sitemap = fs.readFileSync(path.resolve(rootDir, 'public/sitemap.xml'), 'utf-8');
    expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(sitemap).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(sitemap).toContain('<loc>https://guideus.tech/</loc>');
    expect(sitemap).toContain('</urlset>');
  });

  it('omits public/CNAME (ignored by actions/deploy-pages) and keeps relative Vite base', () => {
    expect(fs.existsSync(path.resolve(rootDir, 'public/CNAME'))).toBe(false);
    const viteConfig = fs.readFileSync(path.resolve(rootDir, 'vite.config.ts'), 'utf-8');
    expect(viteConfig).toMatch(/base:\s*['"]\.\/['"]/);
  });
});
