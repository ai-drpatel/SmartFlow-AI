import { DetectedObjectClass } from '@/types/detection';

export interface ClassColorConfig {
  stroke: string;
  fill: string;
  bgBadge: string;
  textBadge: string;
  label: string;
}

export const DETECTION_CLASS_COLORS: Record<DetectedObjectClass, ClassColorConfig> = {
  car: {
    stroke: '#00D9FF',
    fill: 'rgba(0, 217, 255, 0.12)',
    bgBadge: 'bg-cyan/15',
    textBadge: 'text-cyan border-cyan/40',
    label: 'Car',
  },
  bus: {
    stroke: '#3B82F6',
    fill: 'rgba(59, 130, 246, 0.12)',
    bgBadge: 'bg-blue-500/15',
    textBadge: 'text-blue-400 border-blue-500/40',
    label: 'Bus',
  },
  truck: {
    stroke: '#A855F7',
    fill: 'rgba(168, 85, 247, 0.12)',
    bgBadge: 'bg-purple-500/15',
    textBadge: 'text-purple-400 border-purple-500/40',
    label: 'Truck',
  },
  motorcycle: {
    stroke: '#FACC15',
    fill: 'rgba(250, 204, 21, 0.12)',
    bgBadge: 'bg-yellow-400/15',
    textBadge: 'text-yellow-400 border-yellow-400/40',
    label: 'Motorcycle',
  },
  autorickshaw: {
    stroke: '#FB923C',
    fill: 'rgba(251, 146, 60, 0.12)',
    bgBadge: 'bg-orange-400/15',
    textBadge: 'text-orange-400 border-orange-400/40',
    label: 'Auto-Rickshaw',
  },
  pedestrian: {
    stroke: '#22C55E',
    fill: 'rgba(34, 197, 94, 0.12)',
    bgBadge: 'bg-emerald-500/15',
    textBadge: 'text-emerald-400 border-emerald-500/40',
    label: 'Pedestrian',
  },
  bicycle: {
    stroke: '#EC4899',
    fill: 'rgba(236, 72, 153, 0.12)',
    bgBadge: 'bg-pink-500/15',
    textBadge: 'text-pink-400 border-pink-500/40',
    label: 'Bicycle',
  },
  traffic_light: {
    stroke: '#EF4444',
    fill: 'rgba(239, 68, 68, 0.12)',
    bgBadge: 'bg-red-500/15',
    textBadge: 'text-red-400 border-red-500/40',
    label: 'Traffic Light',
  },
  traffic_sign: {
    stroke: '#F8FAFC',
    fill: 'rgba(248, 250, 252, 0.12)',
    bgBadge: 'bg-slate-100/15',
    textBadge: 'text-slate-100 border-slate-200/40',
    label: 'Traffic Sign',
  },
};

export function getClassColor(c: DetectedObjectClass): ClassColorConfig {
  return DETECTION_CLASS_COLORS[c] || DETECTION_CLASS_COLORS.car;
}

export const ALL_DETECTION_CLASSES: DetectedObjectClass[] = [
  'car',
  'bus',
  'truck',
  'motorcycle',
  'autorickshaw',
  'pedestrian',
  'bicycle',
  'traffic_light',
  'traffic_sign',
];
