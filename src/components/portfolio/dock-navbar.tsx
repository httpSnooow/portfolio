import { Award, Code2, Home, Mail, Moon, Notebook, Sun } from 'lucide-react';
import { DATA, type NavIconKey, type SocialKey } from '@/data/resume';
import type { AppRoute } from '@/lib/router';
import { Dock, DockIcon } from '@/components/magic/dock';
import { Tooltip } from '@/components/ui/tooltip';
import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export interface DockNavbarProps {
  activeView?: AppRoute['view'];
}

function NavGlyph({ icon }: { icon: NavIconKey }) {
  switch (icon) {
    case 'home':
      return <Home aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />;
    case 'blog':
      return <Notebook aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />;
    case 'projects':
      return <Code2 aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />;
    case 'certifications':
      return <Award aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />;
  }
}

function SocialGlyph({ socialKey }: { socialKey: SocialKey }) {
  switch (socialKey) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
        </svg>
      );
    case 'email':
      return <Mail aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />;
  }
}

const iconButtonClass =
  'relative flex size-full items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface hover:text-accent-iris';

export function DockNavbar({ activeView = 'home' }: DockNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const nextThemeLabel =
    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  const isBlogActive = activeView === 'blog' || activeView === 'post';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex h-14 origin-bottom">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 bottom-0 h-16 w-full bg-background/85 backdrop-blur-lg [mask-image:linear-gradient(to_top,black,transparent)]"
      />
      <nav
        aria-label="Primary"
        className="pointer-events-auto relative z-50 mx-auto flex h-full items-center"
      >
        <Dock>
          {DATA.navbar.map((item) => {
            const isCurrent =
              (item.icon === 'home' && activeView === 'home') ||
              (item.icon === 'blog' && isBlogActive);

            return (
              <DockIcon key={item.href}>
                <Tooltip label={item.label}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={cn(
                      iconButtonClass,
                      isCurrent && 'bg-surface/90 text-accent-iris'
                    )}
                  >
                    <NavGlyph icon={item.icon} />
                    {isCurrent ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 size-1 rounded-full bg-accent-iris"
                      />
                    ) : null}
                  </a>
                </Tooltip>
              </DockIcon>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-0.5 h-6 w-px shrink-0 bg-border"
          />

          {DATA.contact.socials.map((social) => {
            const isExternal = social.url.startsWith('https://');
            return (
              <DockIcon key={social.key}>
                <Tooltip label={social.name}>
                  <a
                    href={social.url}
                    aria-label={social.name}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={iconButtonClass}
                  >
                    <SocialGlyph socialKey={social.key} />
                  </a>
                </Tooltip>
              </DockIcon>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-0.5 h-6 w-px shrink-0 bg-border"
          />

          <DockIcon>
            <Tooltip label={theme === 'dark' ? 'Dawn (Light)' : 'Nebula (Dark)'}>
              <button
                type="button"
                aria-label={nextThemeLabel}
                onClick={toggleTheme}
                className={`${iconButtonClass} cursor-pointer`}
              >
                {theme === 'dark' ? (
                  <Sun aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />
                ) : (
                  <Moon aria-hidden="true" className="size-[18px]" strokeWidth={1.7} />
                )}
              </button>
            </Tooltip>
          </DockIcon>
        </Dock>
      </nav>
    </div>
  );
}
