import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ASCII_PALETTE,
  computeAsciiFrame,
  type AsciiSceneKey,
} from '@/lib/ascii-art';
import { cn } from '@/lib/utils';

export interface BlogCoverArtworkProps {
  scene: AsciiSceneKey;
  title: string;
  caption?: string;
  variant?: 'card' | 'hero';
  className?: string;
}

const FRAME_INTERVAL_MS = 84; // ~12fps calm lo-fi cadence

const SCENE_BACKDROP_GRADIENTS: Record<AsciiSceneKey, string> = {
  'horizon-shimmer':
    'radial-gradient(ellipse 80% 55% at 50% 42%, rgba(156, 207, 216, 0.16), transparent 68%), radial-gradient(ellipse 50% 40% at 32% 62%, rgba(246, 193, 119, 0.12), transparent 70%)',
  'botanical-matrix':
    'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(156, 207, 216, 0.14), rgba(196, 167, 231, 0.08) 45%, transparent 75%)',
  'orbital-topology':
    'radial-gradient(ellipse 65% 60% at 35% 45%, rgba(196, 167, 231, 0.16), transparent 68%), radial-gradient(ellipse 55% 55% at 70% 55%, rgba(235, 111, 146, 0.13), transparent 70%)',
  'terminal-rain':
    'radial-gradient(ellipse 75% 60% at 50% 20%, rgba(196, 167, 231, 0.13), transparent 65%), radial-gradient(ellipse 55% 45% at 70% 80%, rgba(246, 193, 119, 0.1), transparent 70%)',
};

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function BlogCoverArtwork({
  scene,
  title,
  caption,
  variant = 'card',
  className,
}: BlogCoverArtworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(detectReducedMotion);
  const [canvasActive, setCanvasActive] = useState(false);

  const cols = variant === 'hero' ? 76 : 54;
  const rows = variant === 'hero' ? 18 : 15;

  const staticGrid = useMemo(
    () => computeAsciiFrame(scene, cols, rows, 0),
    [scene, cols, rows]
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    media.addEventListener?.('change', onChange);
    return () => {
      media.removeEventListener?.('change', onChange);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      return;
    }

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }

    if (!ctx) {
      return;
    }

    const context = ctx;
    let rafId = 0;
    let lastDraw = 0;
    let inView = true;
    const startTime = performance.now();

    const drawFrame = (elapsedSeconds: number) => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(rect.width, 280);
      const height = Math.max(rect.height, 140);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const targetWidth = Math.round(width * dpr);
      const targetHeight = Math.round(height * dpr);
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const padX = 12;
      const padY = 10;
      const innerW = Math.max(width - padX * 2, 1);
      const innerH = Math.max(height - padY * 2, 1);
      const cellW = innerW / cols;
      const cellH = innerH / rows;
      const fontSize = Math.max(8, Math.min(cellH * 0.92, cellW * 1.55));

      context.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';

      const grid = computeAsciiFrame(scene, cols, rows, elapsedSeconds);
      for (let r = 0; r < rows; r += 1) {
        const y = padY + (r + 0.5) * cellH;
        const rowCells = grid[r];
        for (let c = 0; c < cols; c += 1) {
          const cell = rowCells[c];
          if (cell.char === ' ' || cell.opacity <= 0.01) {
            continue;
          }
          context.globalAlpha = cell.opacity;
          context.fillStyle = cell.color;
          context.fillText(cell.char, padX + (c + 0.5) * cellW, y);
        }
      }
      context.globalAlpha = 1;
    };

    drawFrame(0);
    setCanvasActive(true);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            drawFrame(prefersReducedMotion ? 0 : (performance.now() - startTime) / 1000);
          })
        : null;
    resizeObserver?.observe(container);

    if (prefersReducedMotion) {
      return () => {
        resizeObserver?.disconnect();
      };
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    intersectionObserver?.observe(container);

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inView || document.hidden) {
        return;
      }
      if (now - lastDraw < FRAME_INTERVAL_MS) {
        return;
      }
      lastDraw = now;
      drawFrame((now - startTime) / 1000);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [scene, cols, rows, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`${title} — aesthetic ASCII art cover`}
      data-ascii-scene={scene}
      data-motion-paused={String(prefersReducedMotion)}
      style={{
        backgroundColor: 'var(--ascii-surface)',
        backgroundImage: SCENE_BACKDROP_GRADIENTS[scene],
      }}
      className={cn(
        'relative w-full select-none overflow-hidden border-b border-border transition-transform duration-500 ease-out',
        variant === 'hero' ? 'aspect-[21/9] rounded-xl border' : 'aspect-[16/10]',
        className
      )}
    >
      {/* Subtle CRT scanline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.35) 2px, rgba(0, 0, 0, 0.35) 4px)',
        }}
      />

      {/* Crisp HiDPI animated ASCII canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          'absolute inset-0 h-full w-full transition-opacity duration-300',
          canvasActive ? 'opacity-100' : 'opacity-0'
        )}
      />

      {/* Deterministic static ASCII fallback (instant paint / non-canvas envs) */}
      {!canvasActive ? (
        <pre
          aria-hidden="true"
          className="flex h-full w-full flex-col justify-center overflow-hidden px-3 py-2 font-mono text-[8px] leading-[1.15] tracking-[0.06em] sm:text-[9px]"
        >
          {staticGrid.map((row, rowIdx) => (
            <span key={rowIdx} className="block whitespace-pre">
              {row.map((cell, colIdx) => (
                <span
                  key={colIdx}
                  style={{
                    color: cell.color || ASCII_PALETTE.text,
                    opacity: cell.opacity,
                  }}
                >
                  {cell.char}
                </span>
              ))}
            </span>
          ))}
        </pre>
      ) : null}

      {/* Minimal corner aesthetic tag */}
      {caption ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2.5 rounded px-1.5 py-0.5 font-mono text-[10px] tracking-tight backdrop-blur-xs"
          style={{
            color: 'var(--ascii-caption)',
            backgroundColor: 'var(--ascii-caption-bg)',
          }}
        >
          {caption}
        </span>
      ) : null}
    </div>
  );
}
