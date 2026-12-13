import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import type { CertificationItem as CertificationData } from '@/data/resume';
import { BrandEmblem } from '@/components/artwork/brand-emblems';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface CertificationItemProps {
  certification: CertificationData;
}

export function CertificationItem({ certification }: CertificationItemProps) {
  const [labsOpen, setLabsOpen] = useState(false);
  const labsPanelId = useId();
  const labs = certification.labs ?? [];

  return (
    <li className="relative ml-10 py-4">
      <div className="absolute -left-16 top-3 flex size-12 items-center justify-center rounded-full border border-border bg-card shadow-xs">
        <BrandEmblem emblem={certification.emblem} />
      </div>

      <div className="flex flex-1 flex-col justify-start gap-1">
        <time className="text-xs text-muted-foreground">{certification.date}</time>
        <h3 className="font-semibold leading-snug text-foreground">
          {certification.title}
        </h3>
        <p className="text-xs font-medium text-accent-foam sm:text-sm">
          {certification.issuer}
        </p>
        <p className="text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {certification.summary}
        </p>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <a
          href={certification.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Badge className="px-2 py-1 text-[11px]">
            <ExternalLink aria-hidden="true" className="size-3" />
            <span>Verify Credential</span>
          </Badge>
        </a>

        {labs.length > 0 ? (
          <button
            type="button"
            aria-expanded={labsOpen}
            aria-controls={labsPanelId}
            onClick={() => setLabsOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-accent-iris/50 hover:bg-surface/80"
          >
            <ShieldCheck aria-hidden="true" className="size-3.5 text-accent-iris" />
            <span>{labs.length} Hands-on Security Labs</span>
            <ChevronRight
              aria-hidden="true"
              className={cn(
                'size-3.5 text-muted-foreground transition-transform duration-200',
                labsOpen ? 'rotate-90' : 'rotate-0'
              )}
            />
          </button>
        ) : null}
      </div>

      {labs.length > 0 && labsOpen ? (
        <motion.ul
          id={labsPanelId}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="mt-3 divide-y divide-border/70 rounded-lg border border-border bg-card/90"
        >
          {labs.map((lab) => (
            <li key={lab.name}>
              <a
                href={lab.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 px-3 py-2 text-xs transition-colors hover:bg-surface/60"
              >
                <div className="min-w-0">
                  <div className="font-mono font-semibold text-foreground group-hover:text-accent-iris">
                    {lab.name}
                  </div>
                  <p className="mt-0.5 text-muted-foreground">{lab.description}</p>
                </div>
                <ExternalLink
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-iris"
                />
              </a>
            </li>
          ))}
        </motion.ul>
      ) : null}
    </li>
  );
}
