import React from 'react';
import type { StatusVariant } from '@/types';
import { cn } from '@/utils/cn';

interface StatusBadgeProps {
  label: string;
  variant: StatusVariant;
  pulse?: boolean;
  size?: 'sm' | 'md';
}

const variantStyles: Record<StatusVariant, string> = {
  success: 'bg-traffic-green/15 text-traffic-green border-traffic-green/30',
  warning: 'bg-traffic-amber/15 text-traffic-amber border-traffic-amber/30',
  error: 'bg-traffic-red/15 text-traffic-red border-traffic-red/30',
  info: 'bg-cyan/15 text-cyan border-cyan/30',
  neutral: 'bg-text-muted/15 text-text-secondary border-text-muted/30',
};

const dotColors: Record<StatusVariant, string> = {
  success: 'bg-traffic-green',
  warning: 'bg-traffic-amber',
  error: 'bg-traffic-red',
  info: 'bg-cyan',
  neutral: 'bg-text-muted',
};

const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant,
  pulse = false,
  size = 'md',
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        variantStyles[variant],
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'
      )}
    >
      {pulse && (
        <span
          className={cn(
            'rounded-full animate-pulse',
            dotColors[variant],
            size === 'sm' ? 'w-1 h-1' : 'w-1.5 h-1.5'
          )}
        />
      )}
      {label}
    </span>
  );
};

export default StatusBadge;
