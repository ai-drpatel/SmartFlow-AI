import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} — SmartFlow AI`;
    return () => {
      document.title = 'SmartFlow AI — Intelligent Traffic & Autonomous Mobility Simulator';
    };
  }, [title]);
}
