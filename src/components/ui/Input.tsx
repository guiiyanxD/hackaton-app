import { forwardRef, type InputHTMLAttributes, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

/* ------------------------------- Input ---------------------------------- */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
            {props.required && <span className="text-accent ml-0.5">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 px-4 rounded-card-sm border bg-white text-ink placeholder:text-ink-muted',
            'transition-colors focus-brand',
            error ? 'border-accent' : 'border-ink-line hover:border-primary-300',
            className
          )}
          aria-invalid={!!error}
          {...props}
        />
        {hint && !error && <p className="text-xs text-ink-soft">{hint}</p>}
        {error && <p className="text-xs text-accent">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

/* -------------------------------- Card ---------------------------------- */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('bg-white rounded-card border border-ink-line shadow-card p-6', className)}
      {...props}
    />
  );
}

/* ------------------------------- Badge ---------------------------------- */
type BadgeTone = 'primary' | 'secondary' | 'success' | 'danger' | 'neutral';

const tones: Record<BadgeTone, string> = {
  primary: 'bg-primary-100 text-primary-800',
  secondary: 'bg-secondary-100 text-secondary-800',
  success: 'bg-green-100 text-green-800',
  danger: 'bg-red-100 text-red-700',
  neutral: 'bg-ink-line/40 text-ink-soft',
};

export function Badge({
  tone = 'primary',
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-pill text-xs font-medium',
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
