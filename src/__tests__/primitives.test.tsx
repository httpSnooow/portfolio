import { describe, expect, it, vi, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tooltip } from '@/components/ui/tooltip';
import { BlurFade } from '@/components/magic/blur-fade';
import { Dock, DockIcon } from '@/components/magic/dock';

describe('UI primitives & motion components', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders Avatar image and falls back to initials when image fails to load', () => {
    render(
      <Avatar
        src="https://invalid.example/avatar.png"
        alt="Guilherme Eduardo"
        fallback="GE"
      />
    );
    const img = screen.getByRole('img', { name: 'Guilherme Eduardo' });
    fireEvent.error(img);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('GE')).toBeInTheDocument();
  });

  it('renders Avatar fallback immediately when src is empty', () => {
    render(<Avatar src="" alt="Guilherme Eduardo" fallback="GE" />);
    expect(screen.getByText('GE')).toBeInTheDocument();
  });

  it('shows accessible Tooltip on focus/hover and dismisses on Escape', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip label="GitHub">
        <button type="button">GH</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'GH' });
    await user.tab();
    expect(trigger).toHaveFocus();
    const tip = screen.getByRole('tooltip');
    expect(tip).toHaveTextContent('GitHub');
    expect(trigger).toHaveAttribute('aria-describedby', tip.id);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('renders Badge variants cleanly', () => {
    render(
      <>
        <Badge>Kotlin</Badge>
        <Badge variant="secondary">Remote</Badge>
      </>
    );
    expect(screen.getByText('Kotlin')).toBeInTheDocument();
    expect(screen.getByText('Remote')).toBeInTheDocument();
  });

  it('keeps BlurFade content immediately visible under reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query.includes('prefers-reduced-motion'),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList
    );
    render(
      <BlurFade delay={0.2}>
        <span>Visible content</span>
      </BlurFade>
    );
    const el = screen.getByText('Visible content').parentElement;
    expect(el).toBeVisible();
    expect(el?.style.opacity).not.toBe('0');
  });

  it('disables Dock magnification on coarse pointers or reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query.includes('coarse'),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList
    );

    const { container } = render(
      <Dock>
        <DockIcon>
          <button type="button">Home</button>
        </DockIcon>
      </Dock>
    );
    const dock = container.querySelector('[data-magnification-enabled]');
    expect(dock).toHaveAttribute('data-magnification-enabled', 'false');
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
  });

  it('enables Dock magnification on fine pointers and tracks clientX rather than pageX', () => {
    const { container } = render(
      <Dock>
        <DockIcon>
          <button type="button">Home</button>
        </DockIcon>
      </Dock>
    );
    const dock = container.querySelector('[data-magnification-enabled]') as HTMLElement;
    expect(dock).toHaveAttribute('data-magnification-enabled', 'true');
    expect(dock).toHaveAttribute('data-pointer-coords', 'clientX');
    fireEvent.mouseMove(dock, { clientX: 100 });
    fireEvent.mouseLeave(dock);
  });

  it('disables Dock magnification under prefers-reduced-motion', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query.includes('prefers-reduced-motion'),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList
    );
    const { container } = render(
      <Dock>
        <DockIcon>
          <button type="button">Home</button>
        </DockIcon>
      </Dock>
    );
    const dock = container.querySelector('[data-magnification-enabled]');
    expect(dock).toHaveAttribute('data-magnification-enabled', 'false');
  });
});
