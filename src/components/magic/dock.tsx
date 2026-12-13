import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { cn } from '@/lib/utils';

const BASE_ICON_SIZE = 40;

interface DockContextValue {
  mouseX: MotionValue<number>;
  magnification: number;
  distance: number;
  magnificationEnabled: boolean;
}

const DockContext = createContext<DockContextValue | null>(null);

export interface DockProps {
  className?: string;
  magnification?: number;
  distance?: number;
  children: ReactNode;
}

function detectMedia(query: string): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(query).matches;
}

export function Dock({
  className,
  magnification = 50,
  distance = 120,
  children,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const [isCoarsePointer, setIsCoarsePointer] = useState<boolean>(() =>
    detectMedia('(pointer: coarse)')
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    detectMedia('(prefers-reduced-motion: reduce)')
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onCoarse = (event: MediaQueryListEvent) => setIsCoarsePointer(event.matches);
    const onReduced = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    coarse.addEventListener?.('change', onCoarse);
    reduced.addEventListener?.('change', onReduced);
    return () => {
      coarse.removeEventListener?.('change', onCoarse);
      reduced.removeEventListener?.('change', onReduced);
    };
  }, []);

  const magnificationEnabled = !prefersReducedMotion && !isCoarsePointer;

  return (
    <DockContext.Provider
      value={{ mouseX, magnification, distance, magnificationEnabled }}
    >
      <div
        data-magnification-enabled={String(magnificationEnabled)}
        data-pointer-coords="clientX"
        onMouseMove={
          magnificationEnabled ? (event) => mouseX.set(event.clientX) : undefined
        }
        onMouseLeave={
          magnificationEnabled ? () => mouseX.set(Infinity) : undefined
        }
        className={cn(
          'mx-auto flex h-14 items-center gap-0.5 rounded-full border border-border bg-card/85 px-1.5 shadow-lg backdrop-blur-md sm:gap-1 sm:px-2',
          className
        )}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export interface DockIconProps {
  className?: string;
  children: ReactNode;
}

export function DockIcon({ className, children }: DockIconProps) {
  const ctx = useContext(DockContext);
  const ref = useRef<HTMLDivElement>(null);
  const fallbackMouseX = useMotionValue(Infinity);
  const mouseX = ctx?.mouseX ?? fallbackMouseX;
  const distance = ctx?.distance ?? 120;
  const magnification = ctx?.magnification ?? 50;
  const enabled = ctx?.magnificationEnabled ?? false;

  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [BASE_ICON_SIZE, magnification, BASE_ICON_SIZE]
  );

  const size = useSpring(targetSize, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  if (!enabled) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full sm:size-10',
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
