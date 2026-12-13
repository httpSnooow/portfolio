import {
  cloneElement,
  useId,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
} from 'react';

interface TriggerChildProps {
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  'aria-describedby'?: string;
}

export interface TooltipProps {
  label: string;
  children: ReactElement<TriggerChildProps>;
}

export function Tooltip({ label, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  const child = cloneElement(children, {
    'aria-describedby': open ? tooltipId : children.props['aria-describedby'],
    onMouseEnter: (event: MouseEvent) => {
      setOpen(true);
      children.props.onMouseEnter?.(event);
    },
    onMouseLeave: (event: MouseEvent) => {
      setOpen(false);
      children.props.onMouseLeave?.(event);
    },
    onFocus: (event: FocusEvent) => {
      setOpen(true);
      children.props.onFocus?.(event);
    },
    onBlur: (event: FocusEvent) => {
      setOpen(false);
      children.props.onBlur?.(event);
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
      children.props.onKeyDown?.(event);
    },
  });

  return (
    <span className="relative inline-flex size-full items-center justify-center">
      {child}
      {open ? (
        <span
          id={tooltipId}
          role="tooltip"
          className="pointer-events-none absolute -top-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-primary px-2 py-1 text-[11px] font-medium text-primary-foreground shadow-sm"
        >
          {label}
        </span>
      ) : null}
    </span>
  );
}
