import { DATA } from '@/data/resume';
import { useTheme } from '@/lib/theme';
import { Avatar } from '@/components/ui/avatar';
import { BlurFade } from '@/components/magic/blur-fade';

export interface HeroSectionProps {
  blurFadeDelay?: number;
}

const PALETTE_SWATCHES = [
  { key: 'love', className: 'bg-accent-rose' },
  { key: 'gold', className: 'bg-accent-gold' },
  { key: 'rose', className: 'bg-accent-swatch-rose' },
  { key: 'pine', className: 'bg-accent-pine' },
  { key: 'foam', className: 'bg-accent-foam' },
  { key: 'iris', className: 'bg-accent-iris' },
] as const;

export function HeroSection({ blurFadeDelay = 0.04 }: HeroSectionProps) {
  const { theme } = useTheme();
  const themeLabel =
    theme === 'dark' ? 'rose-pine · nebula' : 'rose-pine · dawn';

  return (
    <section id="hero" className="scroll-mt-16">
      <div className="mx-auto w-full space-y-7">
        {/* Zebar-inspired chrome-free status strip */}
        <BlurFade delay={blurFadeDelay * 0.5} yOffset={4}>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="font-semibold text-accent-foam">
                {DATA.hero.sectionIndex}
              </span>
              <span aria-hidden="true" className="opacity-60">
                ·
              </span>
              <span>{DATA.hero.workspacePath}</span>
            </span>

            <div className="inline-flex items-center divide-x divide-border/70 overflow-hidden rounded-lg border border-border bg-surface">
              <span className="px-2.5 py-0.5 text-muted-foreground">
                {DATA.hero.locationShort}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent-foam shadow-[0_0_8px_var(--accent-foam)]"
                />
                <span>{DATA.hero.statusLabel}</span>
              </span>
            </div>
          </div>
        </BlurFade>

        {/* Main open-air identity row */}
        <div className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-start">
          <div className="flex min-w-0 flex-1 flex-col">
            <BlurFade delay={blurFadeDelay} yOffset={6}>
              {/* Starship-style 2-line eyebrow prompt */}
              <div
                data-hero-prompt=""
                aria-hidden="true"
                className="mb-2.5 font-mono text-[11.5px] leading-[1.45] select-none"
              >
                <div>
                  <span className="text-accent-foam">┌[</span>
                  <span className="font-semibold text-foreground">
                    {DATA.hero.promptUser}
                  </span>
                  <span className="text-accent-foam">]</span>
                  <span className="text-muted-foreground"> on </span>
                  <span className="font-semibold text-accent-nebula-rose">
                    {DATA.hero.promptBranch}
                  </span>
                </div>
                <div>
                  <span className="text-accent-foam">└[</span>
                  <span className="text-muted-foreground">
                    {DATA.hero.promptPath}
                  </span>
                  <span className="text-accent-foam">]</span>
                  <span className="font-bold text-accent-iris"> λ</span>
                </div>
              </div>

              <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:whitespace-nowrap sm:text-4xl md:text-[2.65rem] md:leading-[1.08]">
                {DATA.greeting}
                <span
                  aria-hidden="true"
                  className="hero-cursor ml-1 inline-block h-[0.84em] w-[0.42em] rounded-[2px] bg-accent-nebula-rose align-[-0.08em]"
                />
              </h1>
            </BlurFade>

            <BlurFade delay={blurFadeDelay * 2}>
              <p className="mt-2.5 max-w-[460px] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {DATA.tagline}
              </p>
            </BlurFade>

            <BlurFade delay={blurFadeDelay * 2.5}>
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
                <span
                  data-hero-palette=""
                  aria-hidden="true"
                  className="inline-flex items-center gap-1.5"
                >
                  {PALETTE_SWATCHES.map((swatch) => (
                    <span
                      key={swatch.key}
                      className={`inline-block size-[7px] rounded-full ${swatch.className}`}
                    />
                  ))}
                </span>
                <span aria-hidden="true" className="text-border">
                  |
                </span>
                <span>{DATA.hero.affiliation}</span>
                <span aria-hidden="true" className="text-border">
                  |
                </span>
                <span className="text-accent-nebula-rose">{themeLabel}</span>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={blurFadeDelay} className="shrink-0">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="size-24 rounded-[18px] border border-border bg-surface p-1 shadow-sm sm:size-[104px]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 20%, var(--hero-glow-iris), transparent 70%), radial-gradient(circle at 80% 85%, var(--hero-glow-foam), transparent 70%)',
                }}
              >
                <Avatar
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  fallback={DATA.initials}
                  className="size-full rounded-[13px] border-0 bg-surface"
                  imgClassName="bg-[#050507] [image-rendering:pixelated]"
                />
              </div>
              <a
                href={DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10.5px] text-muted-foreground transition-colors hover:text-accent-iris"
              >
                {DATA.hero.handle}
              </a>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
