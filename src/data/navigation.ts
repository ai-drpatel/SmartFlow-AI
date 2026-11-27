import {
  LayoutDashboard,
  Radio,
  ScanSearch,
  Brain,
  FlaskConical,
  Car,
  BookOpen,
  Info,
} from 'lucide-react';
import type { NavItem } from '@/types';

export const navigationItems: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    id: 'simulation',
    label: 'Live Simulation',
    path: '/simulation',
    icon: Radio,
  },
  {
    id: 'detection',
    label: 'Object Detection',
    path: '/detection',
    icon: ScanSearch,
  },
  {
    id: 'traffic',
    label: 'Traffic Intelligence',
    path: '/traffic',
    icon: Brain,
  },
  {
    id: 'deep-learning',
    label: 'Deep Learning Lab',
    path: '/deep-learning',
    icon: FlaskConical,
  },
  {
    id: 'autonomous',
    label: 'Autonomous Vehicles',
    path: '/autonomous',
    icon: Car,
  },
  {
    id: 'case-studies',
    label: 'Case Studies',
    path: '/case-studies',
    icon: BookOpen,
  },
  {
    id: 'project-info',
    label: 'Project Information',
    path: '/project-info',
    icon: Info,
  },
];
