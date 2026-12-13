import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DATA } from '@/data/resume';
import { ResumeCard } from '@/components/portfolio/resume-card';
import { ProjectCard } from '@/components/portfolio/project-card';
import { CertificationItem } from '@/components/portfolio/certification-item';

describe('ResumeCard', () => {
  it('renders Visagio expanded by default and collapses/expands on click', async () => {
    const user = userEvent.setup();
    const work = DATA.work[0];
    render(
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
    );
    const toggle = screen.getByRole('button', { name: /Visagio/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle.querySelector('h1, h2, h3, h4, p, div')).toBeNull();
    expect(
      screen.getByRole('heading', { level: 3, name: /Visagio/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/98%\+/i)).toBeInTheDocument();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(/98%\+/i)).toBeNull();
  });

  it('renders UEG education as an external link without an expand button', () => {
    const edu = DATA.education[0];
    render(
      <ResumeCard
        emblem={edu.emblem}
        organization={edu.school}
        subtitle={edu.degree}
        period={edu.period}
        href={edu.href}
      />
    );
    const link = screen.getByRole('link', { name: /Universidade Estadual de Goiás/i });
    expect(link).toHaveAttribute('href', edu.href);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('ProjectCard', () => {
  it('renders SVG banner, title, dates, tags, and safe GitHub source link', () => {
    const project = DATA.projects[0];
    const { container } = render(<ProjectCard project={project} />);
    expect(container.querySelector('svg')).not.toBeNull();
    expect(screen.getByText(project.title)).toBeInTheDocument();
    expect(screen.getByText(project.dates)).toBeInTheDocument();
    const sourceLink = screen.getByRole('link', { name: /Source/i });
    expect(sourceLink).toHaveAttribute('href', project.href);
    expect(sourceLink).toHaveAttribute('target', '_blank');
    expect(sourceLink).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

describe('CertificationItem', () => {
  it('keeps the 7 Google Cybersecurity labs collapsed by default and reveals all 7 on toggle', async () => {
    const user = userEvent.setup();
    const googleCert = DATA.certifications[0];
    render(
      <ul>
        <CertificationItem certification={googleCert} />
      </ul>
    );

    const verify = screen.getByRole('link', { name: /Verify Credential/i });
    expect(verify).toHaveAttribute('href', googleCert.verifyUrl);
    expect(verify).toHaveAttribute('rel', 'noopener noreferrer');

    const disclosure = screen.getByRole('button', {
      name: /7 Hands-on Security Labs/i,
    });
    expect(disclosure).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: /python-automation/i })).toBeNull();

    await user.click(disclosure);
    expect(disclosure).toHaveAttribute('aria-expanded', 'true');
    for (const lab of googleCert.labs ?? []) {
      const labLink = screen.getByRole('link', { name: new RegExp(lab.name, 'i') });
      expect(labLink).toHaveAttribute('href', lab.href);
      expect(labLink).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
