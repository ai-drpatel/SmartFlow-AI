import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import { useSidebarStore } from '@/stores/sidebarStore';
import { useGuidedDemoStore } from '@/stores/guidedDemoStore';
import { GuidedDemoModal } from '@/components/demo/GuidedDemoModal';
import { cn } from '@/utils/cn';

const MainLayout: React.FC = () => {
  const location = useLocation();
  const collapsed = useSidebarStore((s) => s.collapsed);
  const { isOpen, closeDemo } = useGuidedDemoStore();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />

      <div
        className={cn(
          'transition-all duration-300',
          collapsed ? 'lg:ml-20' : 'lg:ml-64'
        )}
      >
        <Topbar />

        <main className="p-4 md:p-6 bg-radial-glow min-h-[calc(100vh-4rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <GuidedDemoModal isOpen={isOpen} onClose={closeDemo} />
    </div>
  );
};

export default MainLayout;
