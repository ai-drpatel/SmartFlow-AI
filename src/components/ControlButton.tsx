import React from 'react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ControlButtonProps {
  label: string;
  icon?: LucideIcon;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  active?: boolean;
  tooltip?: string;
}

const variantStyles = {
  primary: 'bg-primary hover:bg-primary-hover text-white',
  secondary: 'bg-surface-card hover:bg-surface-card-hover text-text-primary border border-border-subtle',
  danger: 'bg-traffic-red/20 hover:bg-traffic-red/30 text-traffic-red border border-traffic-red/30',
  ghost: 'bg-transparent hover:bg-surface-card text-text-secondary',
};

const sizeStyles = {
  sm: 'text-xs px-2.5 py-1.5 gap-1.5',
  md: 'text-sm px-3.5 py-2 gap-2',
  lg: 'text-base px-5 py-2.5 gap-2.5',
};

const iconSizes = { sm: 14, md: 16, lg: 18 };

const ControlButton: React.FC<ControlButtonProps> = ({
  label,
  icon: Icon,
  onClick,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  active = false,
  tooltip,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={tooltip ?? label}
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200',
        variantStyles[variant],
        sizeStyles[size],
        active && 'ring-1 ring-cyan/50',
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
      )}
    >
      {Icon && <Icon size={iconSizes[size]} />}
      {label}
    </button>
  );
};

export default ControlButton;
