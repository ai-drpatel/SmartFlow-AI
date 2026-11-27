export interface PedestrianScenarioItem {
  id: string;
  trackingId: string;
  label: string;
  distanceMeters: number;
  ttcSeconds: number;
  riskLevel: 'safe' | 'caution' | 'critical';
  crosswalkState: 'In Corridor' | 'Approaching Curb' | 'Sidewalk Safe';
  speedKmh: number;
  recommendedAction: string;
}

export const DEMO_PEDESTRIAN_SCENARIOS: PedestrianScenarioItem[] = [
  {
    id: 'ped-cross-1',
    trackingId: 'PED-101',
    label: 'Adult Pedestrian with Backpack',
    distanceMeters: 4.2,
    ttcSeconds: 0.9,
    riskLevel: 'critical',
    crosswalkState: 'In Corridor',
    speedKmh: 4.8,
    recommendedAction: 'Trigger Autonomous Emergency Braking (AEB) - Immediate Stop Required',
  },
  {
    id: 'ped-cross-2',
    trackingId: 'PED-102',
    label: 'Pedestrian with Umbrella',
    distanceMeters: 12.8,
    ttcSeconds: 2.6,
    riskLevel: 'caution',
    crosswalkState: 'In Corridor',
    speedKmh: 3.6,
    recommendedAction: 'Pre-charge hydraulic brakes, decelerate vehicle smoothly, monitor trajectory',
  },
  {
    id: 'ped-curb-1',
    trackingId: 'PED-103',
    label: 'Waiting Pedestrian at Crosswalk Curb',
    distanceMeters: 18.5,
    ttcSeconds: 3.7,
    riskLevel: 'safe',
    crosswalkState: 'Approaching Curb',
    speedKmh: 1.2,
    recommendedAction: 'Maintain current velocity while tracking heading direction for sudden step-off',
  },
  {
    id: 'ped-side-1',
    trackingId: 'PED-104',
    label: 'Jogger on Sidewalk Corridor',
    distanceMeters: 24.0,
    ttcSeconds: 4.8,
    riskLevel: 'safe',
    crosswalkState: 'Sidewalk Safe',
    speedKmh: 8.5,
    recommendedAction: 'Continue nominal path; pedestrian trajectory is parallel to road axis',
  },
];

export const VRU_SAFETY_STANDARDS = [
  {
    title: 'Time-to-Collision (TTC) Metric',
    formula: '\\text{TTC} = \\frac{d_{relative}}{v_{relative}} \\quad [\\text{seconds}]',
    details: 'If TTC falls below 1.5 seconds, emergency collision avoidance interventions must override manual throttle.',
  },
  {
    title: 'ISO 26262 ASIL-D Compliance',
    formula: '\\text{Target Failure Rate} < 10^{-8} \\, \\text{failures/hour}',
    details: 'Pedestrian detection systems must adhere to highest automotive functional safety integrity requirements.',
  },
  {
    title: 'Euro NCAP VRU Protection Protocol',
    formula: '\\text{Speed Reduction} \\ge 35 \\, \\text{km/h} \\, \\text{prior to impact}',
    details: 'Requires autonomous emergency braking to mitigate or entirely prevent vehicle-pedestrian contact up to 60 km/h.',
  },
];
