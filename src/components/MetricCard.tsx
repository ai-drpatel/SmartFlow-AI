import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface MetricCardProps {
  label: string;
  value: number | string;
  unit?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  color: 'cyan' | 'blue' | 'green' | 'amber' | 'red';
  onClick?: () => void;
}

const colorMap = {
  cyan: { bg: 'bg-cyan/10', text: 'text-cyan', border: 'hover:border-cyan/40' },
  blue: { bg: 'bg-primary/10', text: 'text-primary', border: 'hover:border-primary/40' },
  green: { bg: 'bg-traffic-green/10', text: 'text-traffic-green', border: 'hover:border-traffic-green/40' },
  amber: { bg: 'bg-traffic-amber/10', text: 'text-traffic-amber', border: 'hover:border-traffic-amber/40' },
  red: { bg: 'bg-traffic-red/10', text: 'text-traffic-red', border: 'hover:border-traffic-red/40' },
};

const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  unit,
  change,
  changeLabel,
  icon: Icon,
  color,
  onClick,
}) => {
  const colors = colorMap[color];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'bg-glass-card rounded-xl p-5 transition-all duration-200',
        colors.border,
        onClick && 'cursor-pointer'
      )}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', colors.bg)}>
          <Icon size={18} className={colors.text} />
        </div>
        <span className="text-xs text-text-muted font-medium uppercase tracking-wider">{label}</span>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-bold text-text-primary">{value}</span>
        {unit && <span className="text-sm text-text-muted">{unit}</span>}
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5 mt-2">
          {change >= 0 ? (
            <TrendingUp size={14} className="text-traffic-green" />
          ) : (
            <TrendingDown size={14} className="text-traffic-red" />
          )}
          <span
            className={cn(
              'text-xs font-medium',
              change >= 0 ? 'text-traffic-green' : 'text-traffic-red'
            )}
          >
            {change > 0 ? '+' : ''}{change}%
          </span>
          {changeLabel && (
            <span className="text-xs text-text-muted">{changeLabel}</span>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default MetricCard;
