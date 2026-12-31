import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'warning' | 'danger' | 'outline';
  difficulty?: 'Easy' | 'Medium' | 'Hard';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  difficulty,
  children,
  ...props
}) => {
  let computedVariant = variant;
  if (difficulty === 'Easy') computedVariant = 'accent';
  if (difficulty === 'Medium') computedVariant = 'warning';
  if (difficulty === 'Hard') computedVariant = 'danger';

  const variants = {
    default: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    primary: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20',
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    danger: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    outline: 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide border transition-colors',
        variants[computedVariant],
        className
      )}
      {...props}
    >
      {difficulty || children}
    </span>
  );
};
