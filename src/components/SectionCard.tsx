import React from 'react';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SectionCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  children: React.ReactNode;
  className?: string;
  headerRight?: React.ReactNode;
  noPadding?: boolean;
}

const SectionCard: React.FC<SectionCardProps> = ({
  title,
  description,
  icon: Icon,
  iconColor = 'text-cyan',
  children,
  className,
  headerRight,
  noPadding = false,
}) => {
  return (
    <div className={cn('bg-glass-card rounded-xl overflow-hidden', className)}>
      <div className="p-5 pb-3 flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          {Icon && <Icon size={20} className={cn('flex-shrink-0', iconColor)} />}
          <div>
            <h3 className="font-semibold text-text-primary">{title}</h3>
            {description && (
              <p className="text-xs text-text-secondary mt-0.5">{description}</p>
            )}
          </div>
        </div>
        {headerRight && <div className="flex-shrink-0">{headerRight}</div>}
      </div>
      <div className={noPadding ? '' : 'p-5 pt-2'}>{children}</div>
    </div>
  );
};

export default SectionCard;
