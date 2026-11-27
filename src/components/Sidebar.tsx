import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, Presentation, Compass } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { useSidebarStore } from '@/stores/sidebarStore';
import { useGuidedDemoStore } from '@/stores/guidedDemoStore';
import NavigationItem from '@/components/NavigationItem';
import { cn } from '@/utils/cn';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { collapsed, mobileOpen, toggle, closeMobile } = useSidebarStore();
  const { openDemo } = useGuidedDemoStore();

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMobile}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-screen bg-surface-dark border-r border-border-subtle flex flex-col z-50 transition-all duration-300',
          collapsed ? 'w-20' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Brand Header */}
        <div className={cn(
          'flex items-center h-16 border-b border-border-subtle flex-shrink-0',
          collapsed ? 'justify-center px-2' : 'px-5'
        )}>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0">
              <Zap size={18} className="text-cyan" />
            </div>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight truncate">
                Smart<span className="text-cyan">Flow</span>{' '}
                <span className="text-cyan text-sm font-semibold">AI</span>
              </span>
            )}
          </div>

          {/* Collapse Button — desktop only */}
          <button
            onClick={toggle}
            className={cn(
              'hidden lg:flex items-center justify-center w-7 h-7 rounded-md',
              'bg-surface-card hover:bg-surface-card-hover text-text-muted hover:text-text-secondary transition-colors',
              collapsed ? 'mx-auto mt-0' : 'ml-auto'
            )}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 space-y-1">
          {navigationItems.map((item) => (
            <NavigationItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              path={item.path}
              isActive={
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path)
              }
              collapsed={collapsed}
              onClick={closeMobile}
            />
          ))}
        </nav>

        {/* Presentation & Demo Shortcuts */}
        <div className="px-3 py-2 border-t border-border-subtle/80 space-y-1.5 flex-shrink-0">
          <Link
            to="/presentation"
            onClick={closeMobile}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all',
              collapsed ? 'justify-center' : '',
              'bg-gradient-to-r from-primary/20 to-cyan/20 text-cyan border border-cyan/30 hover:border-cyan/60 hover:shadow-[0_0_12px_rgba(0,217,255,0.25)]'
            )}
            title="Presentation Mode"
          >
            <Presentation size={16} className="flex-shrink-0" />
            {!collapsed && <span>Presentation Mode</span>}
          </Link>

          <button
            onClick={() => {
              openDemo();
              closeMobile();
            }}
            className={cn(
              'flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all w-full text-left',
              collapsed ? 'justify-center' : '',
              'bg-surface-card hover:bg-surface-card-hover text-text-secondary hover:text-text-primary border border-border-subtle'
            )}
            title="Guided Demo Tour"
          >
            <Compass size={15} className="text-amber-400 flex-shrink-0" />
            {!collapsed && <span>Guided Demo Tour</span>}
          </button>
        </div>

        {/* Footer */}
        {!collapsed && (
          <div className="px-5 py-3 border-t border-border-subtle">
            <p className="text-[11px] text-text-muted">v1.0 — University Capstone Prototype</p>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;
