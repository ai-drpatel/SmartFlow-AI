import React from 'react';
import { NavLink } from 'react-router-dom';
import { type LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface NavigationItemProps {
  icon: LucideIcon;
  label: string;
  path: string;
  isActive: boolean;
  collapsed: boolean;
  onClick?: () => void;
}

const NavigationItem: React.FC<NavigationItemProps> = ({
  icon: Icon,
  label,
  path,
  isActive,
  collapsed,
  onClick,
}) => {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={cn(
        'flex items-center rounded-lg transition-all duration-200 group relative',
        collapsed ? 'justify-center px-2 py-2.5 mx-2' : 'px-3 py-2.5 mx-3',
        isActive
          ? 'bg-cyan/5 text-text-primary'
          : 'text-text-secondary hover:bg-surface-card hover:text-text-primary'
      )}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-cyan rounded-r-full" />
      )}
      <Icon
        size={20}
        className={cn(
          'flex-shrink-0 transition-colors duration-200',
          isActive ? 'text-cyan' : 'text-text-muted group-hover:text-text-secondary'
        )}
      />
      {!collapsed && (
        <span className="ml-3 text-sm font-medium truncate">{label}</span>
      )}
    </NavLink>
  );
};

export default NavigationItem;
