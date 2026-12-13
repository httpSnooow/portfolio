import type { ProjectItem } from '@/data/resume';
import { ProjectBanner } from '@/components/artwork/project-banners';
import { Badge } from '@/components/ui/badge';

export interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-foreground transition-all duration-300 ease-out hover:border-accent-iris/45 hover:shadow-md">
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} on GitHub`}
        className="block overflow-hidden"
      >
        <ProjectBanner banner={project.banner} title={project.title} />
      </a>

      <div className="flex flex-col space-y-1.5 px-3 pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <time className="shrink-0 font-mono text-[11px] text-muted-foreground">
            {project.dates}
          </time>
        </div>
        <p className="text-pretty text-xs leading-relaxed text-muted-foreground">
          {project.description}
        </p>
      </div>

      <div className="mt-auto flex flex-col px-3 pt-3">
        <div className="flex flex-wrap gap-1">
          {project.technologies.map((tag) => (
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

      <div className="flex items-center px-3 pb-3 pt-3">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Badge className="px-2 py-1 text-[10px]">
            <svg
              viewBox="0 0 24 24"
              className="size-3 fill-current"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>Source</span>
          </Badge>
        </a>
      </div>
    </article>
  );
}
