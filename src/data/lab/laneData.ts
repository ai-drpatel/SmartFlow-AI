export interface LaneComparisonItem {
  attribute: string;
  classical: string;
  deepLearning: string;
}

export const LANE_COMPARISON_TABLE: LaneComparisonItem[] = [
  {
    attribute: 'Core Methodology',
    classical: 'Hand-crafted gradients (Canny, Sobel) + Hough Line Transforms',
    deepLearning: 'End-to-end pixel segmentation (LaneNet, SCNN, PolyLaneNet)',
  },
  {
    attribute: 'Computational Cost',
    classical: 'Very low (runs on microcontrollers at 100+ FPS)',
    deepLearning: 'Moderate to high (requires edge GPU or NPU accelerator)',
  },
  {
    attribute: 'Curved Lane Performance',
    classical: 'Poor (struggles with tight curves, breaks into piecewise segments)',
    deepLearning: 'Excellent (models higher-order polynomial curvatures naturally)',
  },
  {
    attribute: 'Weather & Lighting Robustness',
    classical: 'Fragile (fails in rain reflections, shadows, worn paint, dusk)',
    deepLearning: 'High (learns contextual priors from massive diverse training datasets)',
  },
  {
    attribute: 'Edge Occlusion Handling',
    classical: 'Fails when vehicles occlude lane lines or during lane changes',
    deepLearning: 'Spatial CNNs infer hidden lane trajectories through contextual extrapolation',
  },
];

export const LANE_DETECTION_STEPS = [
  {
    step: 1,
    title: 'Camera Image Input',
    description: 'Autonomous vehicle front-facing camera captures road corridor ahead at 60 FPS.',
  },
  {
    step: 2,
    title: 'Image Preprocessing',
    description: 'Grayscale conversion, Gaussian blurring (5×5 kernel) to suppress tarmac grain noise.',
  },
  {
    step: 3,
    title: 'Region of Interest (ROI) Masking',
    description: 'Trapezoidal geometric mask isolates only the road corridor, discarding sky, trees, and buildings.',
  },
  {
    step: 4,
    title: 'Gradient & Edge Detection',
    description: 'Canny edge detector identifies sharp intensity transitions corresponding to painted markings.',
  },
  {
    step: 5,
    title: 'Feature Extraction (Hough Transform)',
    description: 'Transforms edge pixels to Hough parameter space to identify dominant linear trajectories.',
  },
  {
    step: 6,
    title: 'Polynomial Curve Fitting',
    description: 'Fits 2nd-degree polynomials: x = ay² + by + c to left and right road boundaries.',
  },
  {
    step: 7,
    title: 'Lane Boundary & Departure Warning',
    description: 'Computes ego-vehicle lateral offset from lane centerline. Triggers visual/auditory LDW when offset > 0.50m.',
  },
];
