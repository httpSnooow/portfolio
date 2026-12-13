import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { DATA } from '@/data/resume';
import { BrandEmblem } from '@/components/artwork/brand-emblems';
import { ProjectBanner } from '@/components/artwork/project-banners';

describe('DATA integrity & privacy', () => {
  it('contains Guilherme identity and omits phone number and legacy template artifacts', () => {
    const serialized = JSON.stringify(DATA);
    expect(DATA.name).toBe('Guilherme Eduardo');
    expect(DATA.initials).toBe('GE');
    expect(DATA.avatarUrl).toBe('https://avatars.githubusercontent.com/u/172220963?v=4');
    expect('phone' in DATA.contact).toBe(false);
    expect(serialized).not.toMatch(
      /tel:|whatsapp|\(\d{2}\)\s?\d{4,5}[-\s]?\d{4}|\+\d{1,3}\s?\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}/i
    );
    expect(serialized).not.toMatch(/Bhide|Sikandar|PeerList|Twitter/i);
    expect(DATA.navbar.map((item) => item.href)).toContain('#/blog');
  });

  it('captures Visagio experience with all 4 quantified bullets and UEG without invented start year', () => {
    expect(DATA.work).toHaveLength(1);
    const visagio = DATA.work[0];
    expect(visagio.company).toBe('Visagio');
    expect(visagio.defaultExpanded).toBe(true);
    expect(visagio.bullets).toHaveLength(4);
    const bulletsText = visagio.bullets.join(' ');
    expect(bulletsText).toContain('98%+');
    expect(bulletsText).toContain('70+');
    expect(bulletsText).toContain('100%');
    expect(bulletsText).toContain('30%');

    expect(DATA.education).toHaveLength(1);
    expect(DATA.education[0].school).toBe('Universidade Estadual de Goiás (UEG)');
    expect(DATA.education[0].period).toBe('Expected Dec 2027');
  });

  it('lists the 4 exact GitHub projects and 3 verified credentials with 7 Google security labs', () => {
    expect(DATA.projects.map((p) => p.href)).toEqual([
      'https://github.com/httpSnooow/chess-multiplayer-api',
      'https://github.com/httpSnooow/bird-tracker-monorepo',
      'https://github.com/httpSnooow/java-framework-orm',
      'https://github.com/httpSnooow/java-multithread-chat-socket',
    ]);

    expect(DATA.certifications).toHaveLength(3);
    expect(DATA.certifications[0].verifyUrl).toBe(
      'https://www.credly.com/badges/a1291134-149f-4dac-85de-cc1f1340d107/linked_in_profile'
    );
    expect(DATA.certifications[0].labs).toHaveLength(7);
    expect(DATA.certifications[1].verifyUrl).toBe(
      'https://graphacademy.neo4j.com/c/76ed26aa-1790-49dd-8a48-9c29e2690290/'
    );
    expect(DATA.certifications[2].verifyUrl).toBe('https://cert.efset.org/pt/V2kzaU');
    expect(DATA.certifications[2].summary).toBe(
      'Verified C1 Advanced English proficiency.'
    );
  });

  it('defines emoji-free greeting and complete hero ricing metadata', () => {
    expect(DATA.greeting).toBe("Hi, I'm Guilherme");
    expect(DATA.hero).toEqual({
      sectionIndex: '01',
      workspacePath: '~/portfolio',
      locationShort: 'Anápolis, BR',
      statusLabel: 'open to swe',
      promptUser: 'gui',
      promptBranch: 'main',
      promptPath: '~/whoami',
      affiliation: 'UEG · Visagio',
      handle: '@httpSnooow',
      aboutPath: '~/about.md',
    });

    const openingText = [
      DATA.greeting,
      DATA.tagline,
      DATA.about,
      ...Object.values(DATA.hero),
    ].join(' ');
    expect(openingText).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('declares non-breaking hero ricing CSS tokens and crisp 2-state terminal cursor blink in index.css', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf-8');
    expect(css).toContain('--accent-nebula-rose: #bea3c7;');
    expect(css).toContain('--accent-pine: #31748f;');
    expect(css).toContain('.hero-cursor');
    expect(css).toContain('.hero-sheen-divider');
    expect(css).toMatch(
      /@keyframes\s+hero-cursor-blink\s*\{\s*0%,\s*100%\s*\{\s*opacity:\s*1;\s*\}\s*50%\s*\{\s*opacity:\s*0\.12;\s*\}\s*\}/
    );
    expect(css).toMatch(
      /\.hero-cursor\s*\{\s*animation:\s*hero-cursor-blink\s+1\.15s\s+steps\(1,\s*end\)\s+infinite;\s*\}/
    );
    expect(css).not.toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.hero-cursor[\s\S]*animation:\s*none/
    );
  });
});

describe('Local SVG artwork components', () => {
  it('renders an inline SVG for every emblem and every project banner without external image tags', () => {
    const emblems = ['visagio', 'ueg', 'google', 'neo4j', 'efset'] as const;
    for (const emblem of emblems) {
      const { container } = render(<BrandEmblem emblem={emblem} />);
      expect(container.querySelector('svg')).not.toBeNull();
      expect(container.querySelector('img')).toBeNull();
    }

    for (const project of DATA.projects) {
      const { container } = render(
        <ProjectBanner banner={project.banner} title={project.title} />
      );
      const svg = container.querySelector('svg');
      expect(svg).not.toBeNull();
      expect(svg).toHaveAttribute('preserveAspectRatio', 'xMidYMid meet');
      expect(svg?.getAttribute('class')).toContain('aspect-[5/2]');
      expect(container.querySelector('img')).toBeNull();
    }
  });

  it('renders the official Grupo Visagio two-part brand mark with light and dark CSS tokens', () => {
    const { container } = render(<BrandEmblem emblem="visagio" />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute('aria-hidden', 'true');

    const paths = Array.from(container.querySelectorAll('svg path'));
    expect(paths).toHaveLength(2);
    expect(container.querySelector('svg circle')).toBeNull();
    for (const pathEl of paths) {
      expect(pathEl).toHaveAttribute('fill', 'var(--brand-visagio)');
      expect(pathEl.getAttribute('d')).not.toBe('M7 8.5L16 24.5L25 8.5');
    }

    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf-8');
    expect(css).toMatch(/:root\s*\{[\s\S]*--brand-visagio:\s*#00363d;/);
    expect(css).toMatch(/\.dark\s*\{[\s\S]*--brand-visagio:\s*#a9fdac;/);
  });
});
