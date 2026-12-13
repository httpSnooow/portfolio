import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { DATA } from '@/data/resume';
import { getFeaturedPosts, getPostBySlug } from '@/data/blog';
import { BLOG_INDEX_HREF, useHashRoute } from '@/lib/router';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BlurFade } from '@/components/magic/blur-fade';
import { ResumeCard } from '@/components/portfolio/resume-card';
import { ProjectCard } from '@/components/portfolio/project-card';
import { CertificationItem } from '@/components/portfolio/certification-item';
import { DockNavbar } from '@/components/portfolio/dock-navbar';
import { BlogCard } from '@/components/blog/blog-card';
import { BlogIndex } from '@/components/blog/blog-index';
import { BlogPostView } from '@/components/blog/blog-post-view';

const BLUR_FADE_DELAY = 0.04;
const FEATURED_POSTS = getFeaturedPosts();

export function App() {
  const { route } = useHashRoute();

  useEffect(() => {
    if (route.view === 'blog') {
      document.title = `Blog — ${DATA.name}`;
      window.scrollTo?.({ top: 0 });
      return;
    }

    if (route.view === 'post') {
      const post = getPostBySlug(route.slug);
      document.title = post
        ? `${post.title} — ${DATA.name}`
        : `Article not found — ${DATA.name}`;
      window.scrollTo?.({ top: 0 });
      return;
    }

    document.title = `${DATA.name} — Software Engineer`;

    if (route.anchor && route.anchor !== 'hero') {
      const rafId = window.requestAnimationFrame(() => {
        document
          .getElementById(route.anchor!)
          ?.scrollIntoView?.({ behavior: 'smooth' });
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    if (route.anchor === 'hero') {
      window.scrollTo?.({ top: 0 });
    }
  }, [route]);

  return (
    <div className="relative min-h-dvh bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-1.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <div className="mx-auto max-w-2xl px-6 py-12 pb-28 sm:py-24 sm:pb-32">
        <main id="main-content" className="flex flex-col space-y-10">
          {route.view === 'blog' ? (
            <BlogIndex />
          ) : route.view === 'post' ? (
            <BlogPostView slug={route.slug} />
          ) : (
            <>
              {/* 1. Hero */}
              <section id="hero" className="scroll-mt-16">
                <div className="mx-auto w-full space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-1 flex-col space-y-2">
                      <BlurFade delay={BLUR_FADE_DELAY} yOffset={8}>
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                          {DATA.greeting}
                        </h1>
                      </BlurFade>
                      <BlurFade delay={BLUR_FADE_DELAY * 2}>
                        <p className="max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base md:text-lg">
                          {DATA.tagline}
                        </p>
                      </BlurFade>
                    </div>

                    <BlurFade delay={BLUR_FADE_DELAY}>
                      <Avatar
                        src={DATA.avatarUrl}
                        alt={DATA.name}
                        fallback={DATA.initials}
                        className="size-24 border-border shadow-xs sm:size-28"
                      />
                    </BlurFade>
                  </div>
                </div>
              </section>

              {/* 2. About */}
              <section id="about" className="space-y-2">
                <BlurFade delay={BLUR_FADE_DELAY * 3}>
                  <h2 className="text-xl font-bold tracking-tight">About</h2>
                </BlurFade>
                <BlurFade delay={BLUR_FADE_DELAY * 4}>
                  <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                    {DATA.about}
                  </p>
                </BlurFade>
              </section>

              {/* 3. Work Experience */}
              <section id="work" className="flex min-h-0 flex-col gap-y-3">
                <BlurFade delay={BLUR_FADE_DELAY * 5}>
                  <h2 className="text-xl font-bold tracking-tight">
                    Work Experience
                  </h2>
                </BlurFade>
                {DATA.work.map((work, index) => (
                  <BlurFade
                    key={work.company}
                    delay={BLUR_FADE_DELAY * 6 + index * 0.05}
                  >
                    <ResumeCard
                      emblem={work.emblem}
                      organization={work.company}
                      subtitle={work.title}
                      period={work.period}
                      href={work.href}
                      badges={work.badges}
                      bullets={work.bullets}
                      defaultExpanded={work.defaultExpanded}
                    />
                  </BlurFade>
                ))}
              </section>

              {/* 4. Education */}
              <section id="education" className="flex min-h-0 flex-col gap-y-3">
                <BlurFade delay={BLUR_FADE_DELAY * 7}>
                  <h2 className="text-xl font-bold tracking-tight">Education</h2>
                </BlurFade>
                {DATA.education.map((edu, index) => (
                  <BlurFade
                    key={edu.school}
                    delay={BLUR_FADE_DELAY * 8 + index * 0.05}
                  >
                    <ResumeCard
                      emblem={edu.emblem}
                      organization={edu.school}
                      subtitle={edu.degree}
                      period={edu.period}
                      href={edu.href}
                    />
                  </BlurFade>
                ))}
              </section>

              {/* 5. Skills */}
              <section id="skills" className="flex min-h-0 flex-col gap-y-3">
                <BlurFade delay={BLUR_FADE_DELAY * 9}>
                  <h2 className="text-xl font-bold tracking-tight">Skills</h2>
                </BlurFade>
                <div className="flex flex-wrap gap-1.5">
                  {DATA.skills.map((skill, index) => (
                    <BlurFade
                      key={skill}
                      delay={0.04 + Math.min(index * 0.012, 0.2)}
                    >
                      <Badge>{skill}</Badge>
                    </BlurFade>
                  ))}
                </div>
              </section>

              {/* 6. Projects */}
              <section
                id="projects"
                className="scroll-mt-12 w-full space-y-10 py-8"
              >
                <BlurFade delay={BLUR_FADE_DELAY}>
                  <div className="flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="inline-block rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                      My Projects
                    </span>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                      Check out my latest work
                    </h2>
                    <p className="max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base">
                      Selected backend, distributed systems, and architecture
                      projects built with Kotlin, TypeScript, and Java.
                    </p>
                  </div>
                </BlurFade>

                <div className="mx-auto grid max-w-[800px] grid-cols-1 gap-4 sm:grid-cols-2">
                  {DATA.projects.map((project, index) => (
                    <BlurFade
                      key={project.title}
                      delay={BLUR_FADE_DELAY * 2 + index * 0.04}
                      className="h-full"
                    >
                      <ProjectCard project={project} />
                    </BlurFade>
                  ))}
                </div>
              </section>

              {/* 7. Certifications & Security Labs */}
              <section
                id="certifications"
                className="scroll-mt-12 w-full space-y-10 py-8"
              >
                <BlurFade delay={BLUR_FADE_DELAY}>
                  <div className="flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="inline-block rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                      Certifications
                    </span>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                      Credentials &amp; Security-by-Design
                    </h2>
                    <p className="max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base">
                      Verified engineering, graph database, and cybersecurity
                      credentials — plus hands-on security labs covering
                      hardening, forensics, and automation.
                    </p>
                  </div>
                </BlurFade>

                <BlurFade delay={BLUR_FADE_DELAY * 2}>
                  <ul className="mb-4 ml-4 divide-y divide-dashed divide-border border-l border-border">
                    {DATA.certifications.map((cert) => (
                      <CertificationItem
                        key={cert.title}
                        certification={cert}
                      />
                    ))}
                  </ul>
                </BlurFade>
              </section>

              {/* 8. Blog / Writing */}
              <section
                id="blog"
                className="scroll-mt-12 w-full space-y-10 py-8"
              >
                <BlurFade delay={BLUR_FADE_DELAY}>
                  <div className="flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="inline-block rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                      Blog &amp; Notes
                    </span>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                      Latest from my blog
                    </h2>
                    <p className="max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base">
                      Essays, architecture notes, and placeholder Lorem Ipsum
                      drafts — explore the full archive in the blog tab.
                    </p>
                  </div>
                </BlurFade>

                <div className="mx-auto grid max-w-[800px] grid-cols-1 gap-4 sm:grid-cols-2">
                  {FEATURED_POSTS.map((post, index) => (
                    <BlurFade
                      key={post.slug}
                      delay={BLUR_FADE_DELAY * 2 + index * 0.04}
                      className="h-full"
                    >
                      <BlogCard post={post} />
                    </BlurFade>
                  ))}
                </div>

                <BlurFade delay={BLUR_FADE_DELAY * 3}>
                  <div className="flex justify-center">
                    <a
                      href={BLOG_INDEX_HREF}
                      className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent-iris/50 hover:text-accent-iris"
                    >
                      <span>View all articles</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </BlurFade>
              </section>

              {/* 9. Contact */}
              <section id="contact" className="scroll-mt-12 py-8">
                <BlurFade delay={BLUR_FADE_DELAY}>
                  <div className="flex flex-col items-center justify-center space-y-3 text-center">
                    <span className="inline-block rounded-lg bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                      Contact
                    </span>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                      Get in Touch
                    </h2>
                    <p className="mx-auto max-w-[540px] text-pretty text-sm text-muted-foreground sm:text-base">
                      Open to SWE, Backend, and FDE conversations. Reach out on{' '}
                      <a
                        href={DATA.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-accent-iris underline-offset-4 hover:underline"
                      >
                        LinkedIn
                      </a>{' '}
                      or send me an{' '}
                      <a
                        href={`mailto:${DATA.contact.email}`}
                        className="font-medium text-accent-foam underline-offset-4 hover:underline"
                      >
                        email
                      </a>{' '}
                      and I&apos;ll get back to you.
                    </p>
                  </div>
                </BlurFade>
              </section>
            </>
          )}
        </main>
      </div>

      <DockNavbar activeView={route.view} />
    </div>
  );
}
