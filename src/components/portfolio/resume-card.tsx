import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import type { EmblemKey } from '@/data/resume';
import { BrandEmblem } from '@/components/artwork/brand-emblems';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface ResumeCardProps {
  emblem: EmblemKey;
  organization: string;
  subtitle: string;
  period: string;
  href: string;
  badges?: readonly string[];
  bullets?: readonly string[];
  defaultExpanded?: boolean;
}

export function ResumeCard({
  emblem,
  organization,
  subtitle,
  period,
  href,
  badges = [],
  bullets = [],
  defaultExpanded = false,
}: ResumeCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const panelId = useId();
  const isExpandable = bullets.length > 0;

  if (!isExpandable) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group -m-1.5 block rounded-lg p-1.5 transition-colors hover:bg-surface/50"
      >
        <div className="flex w-full items-start text-left">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-xs">
            <BrandEmblem emblem={emblem} />
          </div>

          <div className="ml-4 flex min-w-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <h3 className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold leading-tight text-foreground">
                <span>{organization}</span>
                {badges.length > 0 ? (
                  <span className="inline-flex flex-wrap gap-1">
                    {badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="secondary"
                        className="px-1.5 py-0 text-[11px] font-medium"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </span>
                ) : null}
                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5 text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </h3>
              <span className="text-right text-xs tabular-nums text-muted-foreground sm:text-sm">
                {period}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {subtitle}
            </p>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="rounded-lg">
      <h3 className="m-0 font-normal">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="group -m-1.5 flex w-full cursor-pointer items-start rounded-lg p-1.5 text-left transition-colors hover:bg-surface/50"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-xs">
            <BrandEmblem emblem={emblem} />
          </span>

          <span className="ml-4 flex min-w-0 flex-1 flex-col">
            <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="inline-flex flex-wrap items-center gap-1.5 text-sm font-semibold leading-tight text-foreground">
                <span>{organization}</span>
                {badges.length > 0 ? (
                  <span className="inline-flex flex-wrap gap-1">
                    {badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="secondary"
                        className="px-1.5 py-0 text-[11px] font-medium"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </span>
                ) : null}
                <ChevronRight
                  aria-hidden="true"
                  className={cn(
                    'size-4 text-muted-foreground transition-transform duration-200 ease-out group-hover:text-foreground',
                    isExpanded ? 'rotate-90' : 'rotate-0'
                  )}
                />
              </span>
              <span className="text-right text-xs tabular-nums text-muted-foreground sm:text-sm">
                {period}
              </span>
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
              {subtitle}
            </span>
          </span>
        </button>
      </h3>

      {isExpanded ? (
        <motion.div
          id={panelId}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="ml-16 mt-2.5 space-y-2.5"
        >
          <ul className="list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <div>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent-iris transition-colors hover:underline"
            >
              <span>Visit {organization}</span>
              <ExternalLink aria-hidden="true" className="size-3" />
            </a>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}
