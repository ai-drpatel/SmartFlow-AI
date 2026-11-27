import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Menu, Maximize, ChevronRight, Activity, Presentation, Compass } from 'lucide-react';
import { useSidebarStore } from '@/stores/sidebarStore';
import { useSimulationStore } from '@/stores/simulationStore';
import { useGuidedDemoStore } from '@/stores/guidedDemoStore';
import { navigationItems } from '@/data/navigation';
import { cn } from '@/utils/cn';

const statusColors: Record<string, string> = {
  running: 'bg-traffic-green',
  paused: 'bg-traffic-amber',
  stopped: 'bg-traffic-red',
  idle: 'bg-text-muted',
};

const statusLabels: Record<string, string> = {
  running: 'Running',
  paused: 'Paused',
  stopped: 'Stopped',
  idle: 'Idle',
};

const Topbar: React.FC = () => {
  const { collapsed, toggleMobile } = useSidebarStore();
  const simulationStatus = useSimulationStore((s) => s.status);
  const { openDemo } = useGuidedDemoStore();
  const location = useLocation();

  const currentPage = navigationItems.find((item) =>
    item.path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(item.path)
  );

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-30 h-16 bg-surface-dark/80 backdrop-blur-xl border-b border-border-subtle',
        'flex items-center justify-between px-4 md:px-6 transition-all duration-300',
        collapsed ? 'lg:ml-20' : 'lg:ml-64'
      )}
    >
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobile}
          className="lg:hidden p-2 rounded-lg hover:bg-surface-card text-text-muted hover:text-text-primary transition-colors"
        >
          <Menu size={20} />
        </button>

        <nav className="flex items-center gap-1.5 text-sm">
          <span className="text-text-muted hidden sm:inline">SmartFlow AI</span>
          <ChevronRight size={14} className="text-text-muted hidden sm:inline" />
          <span className="text-text-primary font-medium">
            {currentPage?.label ?? 'Overview'}
          </span>
        </nav>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Guided Demo Button */}
        <button
          onClick={openDemo}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-card hover:bg-surface-card-hover border border-border-subtle text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          <Compass size={14} className="text-amber-400" />
          <span>Guided Tour</span>
        </button>

        {/* Presentation Mode Button */}
        <Link
          to="/presentation"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan/15 hover:bg-cyan/25 border border-cyan/30 text-xs font-bold text-cyan transition-colors shadow-[0_0_10px_rgba(0,217,255,0.15)]"
        >
          <Presentation size={14} />
          <span className="hidden sm:inline">Presentation Mode</span>
        </Link>

        {/* Simulation Status */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-card border border-border-subtle">
          <Activity size={14} className="text-text-muted" />
          <span
            className={cn(
              'w-2 h-2 rounded-full',
              statusColors[simulationStatus]
            )}
          />
          <span className="text-xs text-text-secondary">
            {statusLabels[simulationStatus]}
          </span>
        </div>

        {/* Fullscreen */}
        <button
          onClick={handleFullscreen}
          className="hidden md:flex p-2 rounded-lg hover:bg-surface-card text-text-muted hover:text-text-primary transition-colors"
          title="Toggle Fullscreen"
        >
          <Maximize size={18} />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
