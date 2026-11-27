import {
  Car,
  Gauge,
  Users,
  TrafficCone,
  Activity,
  Truck,
  Bike,
  Bus,
  Brain,
  Eye,
  Network,
  Scan,
  Route,
  Lightbulb,
  Camera,
  Radar,
  Cpu,
  Layers,
} from 'lucide-react';
import type {
  MetricData,
  ChartDataPoint,
  VehicleCategory,
  SystemEvent,
  TrafficSignal,
  DetectionObject,
  DetectionCategory,
  IntersectionLane,
  AIDecision,
  DLSection,
  AVSection,
  CaseStudy,
} from '@/types';

// ─── Overview Metrics ───────────────────────────────────────────────
export const overviewMetrics: MetricData[] = [
  {
    id: 'vehicles',
    label: 'Vehicles Detected',
    value: 1247,
    unit: 'total',
    change: 12.5,
    changeLabel: 'vs last hour',
    icon: Car,
    color: 'cyan',
  },
  {
    id: 'density',
    label: 'Traffic Density',
    value: 73,
    unit: '%',
    change: -4.2,
    changeLabel: 'improving',
    icon: Gauge,
    color: 'blue',
  },
  {
    id: 'pedestrians',
    label: 'Pedestrians Detected',
    value: 342,
    unit: 'total',
    change: 8.1,
    changeLabel: 'vs last hour',
    icon: Users,
    color: 'green',
  },
  {
    id: 'signals',
    label: 'Active Signals',
    value: 4,
    unit: 'active',
    change: 0,
    changeLabel: 'all operational',
    icon: TrafficCone,
    color: 'amber',
  },
  {
    id: 'ai-status',
    label: 'AI System Status',
    value: 'Online',
    icon: Activity,
    color: 'green',
  },
];

// ─── Traffic Density Chart ──────────────────────────────────────────
export const trafficDensityData: ChartDataPoint[] = [
  { time: '06:00', value: 25, label: 'Low' },
  { time: '07:00', value: 45, label: 'Moderate' },
  { time: '08:00', value: 82, label: 'High' },
  { time: '09:00', value: 73, label: 'High' },
  { time: '10:00', value: 58, label: 'Moderate' },
  { time: '11:00', value: 52, label: 'Moderate' },
  { time: '12:00', value: 68, label: 'Moderate' },
  { time: '13:00', value: 72, label: 'High' },
  { time: '14:00', value: 61, label: 'Moderate' },
  { time: '15:00', value: 55, label: 'Moderate' },
  { time: '16:00', value: 78, label: 'High' },
  { time: '17:00', value: 92, label: 'Peak' },
  { time: '18:00', value: 85, label: 'High' },
  { time: '19:00', value: 60, label: 'Moderate' },
  { time: '20:00', value: 38, label: 'Low' },
];

// ─── Vehicle Categories ─────────────────────────────────────────────
export const vehicleCategories: VehicleCategory[] = [
  { name: 'Sedan', count: 487, percentage: 39, color: '#4770FE' },
  { name: 'SUV', count: 298, percentage: 24, color: '#00D9FF' },
  { name: 'Truck', count: 186, percentage: 15, color: '#22C55E' },
  { name: 'Motorcycle', count: 149, percentage: 12, color: '#F59E0B' },
  { name: 'Bus', count: 87, percentage: 7, color: '#EF4444' },
  { name: 'Other', count: 40, percentage: 3, color: '#94A3B8' },
];

// ─── System Events ──────────────────────────────────────────────────
export const systemEvents: SystemEvent[] = [
  {
    id: 'evt-001',
    timestamp: '17:42:15',
    type: 'info',
    message: 'AI traffic optimization cycle completed — density reduced by 8%',
    source: 'Traffic Intelligence',
  },
  {
    id: 'evt-002',
    timestamp: '17:38:03',
    type: 'success',
    message: 'Emergency vehicle detected on North lane — priority signal activated',
    source: 'Object Detection',
  },
  {
    id: 'evt-003',
    timestamp: '17:35:47',
    type: 'warning',
    message: 'High congestion detected at East intersection — rerouting recommended',
    source: 'Traffic Intelligence',
  },
  {
    id: 'evt-004',
    timestamp: '17:32:21',
    type: 'info',
    message: 'Pedestrian crossing initiated — signal timing adjusted',
    source: 'Object Detection',
  },
  {
    id: 'evt-005',
    timestamp: '17:28:59',
    type: 'success',
    message: 'CNN model inference cycle completed — 98.7% accuracy',
    source: 'Deep Learning',
  },
  {
    id: 'evt-006',
    timestamp: '17:25:14',
    type: 'info',
    message: 'Lane detection calibration completed successfully',
    source: 'Autonomous Perception',
  },
];

// ─── Traffic Signals ────────────────────────────────────────────────
export const defaultSignals: TrafficSignal[] = [
  { id: 'sig-north', direction: 'north', state: 'green', timer: 25 },
  { id: 'sig-south', direction: 'south', state: 'green', timer: 25 },
  { id: 'sig-east', direction: 'east', state: 'red', timer: 25 },
  { id: 'sig-west', direction: 'west', state: 'red', timer: 25 },
];

// ─── Detection Objects ──────────────────────────────────────────────
export const detectionObjects: DetectionObject[] = [
  { id: 'det-001', category: 'Car', confidence: 0.97, timestamp: '17:42:15' },
  { id: 'det-002', category: 'Pedestrian', confidence: 0.94, timestamp: '17:42:14' },
  { id: 'det-003', category: 'Truck', confidence: 0.91, timestamp: '17:42:12' },
  { id: 'det-004', category: 'Car', confidence: 0.98, timestamp: '17:42:10' },
  { id: 'det-005', category: 'Bicycle', confidence: 0.89, timestamp: '17:42:08' },
  { id: 'det-006', category: 'Car', confidence: 0.95, timestamp: '17:42:05' },
  { id: 'det-007', category: 'Bus', confidence: 0.93, timestamp: '17:42:03' },
  { id: 'det-008', category: 'Pedestrian', confidence: 0.96, timestamp: '17:42:01' },
];

export const detectionCategories: DetectionCategory[] = [
  { name: 'Cars', count: 487, icon: Car, color: '#4770FE' },
  { name: 'Trucks', count: 186, icon: Truck, color: '#00D9FF' },
  { name: 'Motorcycles', count: 149, icon: Bike, color: '#F59E0B' },
  { name: 'Buses', count: 87, icon: Bus, color: '#22C55E' },
  { name: 'Pedestrians', count: 342, icon: Users, color: '#EF4444' },
];

// ─── Intersection Lanes ─────────────────────────────────────────────
export const intersectionLanes: IntersectionLane[] = [
  { direction: 'north', density: 65, vehicleCount: 18, avgSpeed: 32, signal: 'green', waitTime: 12 },
  { direction: 'south', density: 78, vehicleCount: 24, avgSpeed: 25, signal: 'green', waitTime: 18 },
  { direction: 'east', density: 42, vehicleCount: 11, avgSpeed: 40, signal: 'red', waitTime: 32 },
  { direction: 'west', density: 88, vehicleCount: 29, avgSpeed: 18, signal: 'red', waitTime: 45 },
];

// ─── AI Decisions ───────────────────────────────────────────────────
export const aiDecisions: AIDecision[] = [
  {
    id: 'ai-001',
    timestamp: '17:42:15',
    action: 'Extended green signal for North-South corridor',
    reason: 'High vehicle density detected on South lane (78%)',
    confidence: 0.94,
    impact: 'positive',
  },
  {
    id: 'ai-002',
    timestamp: '17:40:30',
    action: 'Activated priority signal for emergency vehicle',
    reason: 'Ambulance detected approaching from East lane',
    confidence: 0.98,
    impact: 'positive',
  },
  {
    id: 'ai-003',
    timestamp: '17:38:15',
    action: 'Recommended traffic rerouting via alternate corridor',
    reason: 'West lane congestion exceeds 85% threshold',
    confidence: 0.87,
    impact: 'neutral',
  },
  {
    id: 'ai-004',
    timestamp: '17:35:00',
    action: 'Adjusted pedestrian crossing timing',
    reason: 'Pedestrian cluster detected at crosswalk — extended crossing window',
    confidence: 0.92,
    impact: 'positive',
  },
];

// ─── Traffic Flow Chart ─────────────────────────────────────────────
export const trafficFlowData: ChartDataPoint[] = [
  { time: '17:00', value: 42 },
  { time: '17:05', value: 48 },
  { time: '17:10', value: 55 },
  { time: '17:15', value: 61 },
  { time: '17:20', value: 58 },
  { time: '17:25', value: 72 },
  { time: '17:30', value: 68 },
  { time: '17:35', value: 75 },
  { time: '17:40', value: 65 },
  { time: '17:45', value: 70 },
];

// ─── Deep Learning Sections ─────────────────────────────────────────
export const dlSections: DLSection[] = [
  {
    id: 'ann',
    title: 'Artificial Neural Networks',
    description: 'Foundational architecture inspired by biological neural networks. ANNs consist of interconnected layers of nodes that learn patterns from data through forward propagation and backpropagation, forming the basis of all deep learning systems.',
    icon: Network,
    concepts: ['Neurons & Activation Functions', 'Forward Propagation', 'Backpropagation & Gradient Descent', 'Loss Functions & Optimization'],
    color: '#4770FE',
  },
  {
    id: 'cnn',
    title: 'CNN Architecture',
    description: 'Convolutional Neural Networks excel at processing visual data by learning spatial hierarchies of features. Through convolutional layers, pooling, and learned filters, CNNs can recognize objects, detect edges, and understand visual patterns.',
    icon: Layers,
    concepts: ['Convolutional Layers', 'Pooling & Feature Maps', 'Filter Kernels', 'Feature Extraction Hierarchy'],
    color: '#00D9FF',
  },
  {
    id: 'yolo',
    title: 'YOLO Object Detection',
    description: 'You Only Look Once is a real-time object detection algorithm that processes entire images in a single pass through the network. YOLO divides images into grid cells and predicts bounding boxes and class probabilities simultaneously.',
    icon: Scan,
    concepts: ['Single-Pass Detection', 'Grid-Based Prediction', 'Anchor Boxes & IoU', 'Non-Maximum Suppression'],
    color: '#22C55E',
  },
  {
    id: 'pedestrian',
    title: 'Pedestrian Recognition',
    description: 'Specialized deep learning models trained to detect and track pedestrians in complex urban environments. These systems use pose estimation, appearance features, and motion analysis for accurate identification.',
    icon: Users,
    concepts: ['Pose Estimation', 'Pedestrian Tracking', 'Crosswalk Detection', 'Behavioral Prediction'],
    color: '#F59E0B',
  },
  {
    id: 'lane',
    title: 'Lane Detection',
    description: 'Computer vision algorithms that identify lane markings and road boundaries for autonomous navigation. These models handle curved roads, faded markings, and varying lighting conditions using semantic segmentation.',
    icon: Route,
    concepts: ['Semantic Segmentation', 'Edge Detection', 'Hough Transform', 'Polynomial Curve Fitting'],
    color: '#EF4444',
  },
  {
    id: 'attention',
    title: 'Attention Mechanisms',
    description: 'Attention mechanisms allow neural networks to focus on the most relevant parts of input data. In autonomous driving, attention helps models prioritize critical regions in a scene — such as nearby vehicles, pedestrians, or traffic signs.',
    icon: Lightbulb,
    concepts: ['Self-Attention', 'Multi-Head Attention', 'Spatial Attention Maps', 'Transformer Architecture'],
    color: '#A855F7',
  },
];

// ─── Autonomous Vehicle Sections ────────────────────────────────────
export const avSections: AVSection[] = [
  {
    id: 'perception',
    title: 'Camera-Based Perception',
    description: 'Modern autonomous vehicles use multiple high-resolution cameras to build a comprehensive visual understanding of the surrounding environment. Deep learning models process these camera feeds in real-time to detect objects, read signs, and understand road conditions.',
    icon: Camera,
    capabilities: ['360° Visual Coverage', 'Multi-Camera Fusion', 'Real-Time Image Processing', 'Depth Estimation from Stereo Vision'],
  },
  {
    id: 'sensors',
    title: 'Sensors & Sensor Fusion',
    description: 'Autonomous vehicles combine data from cameras, LiDAR, radar, and ultrasonic sensors to create a robust perception system. Sensor fusion algorithms merge these diverse data sources into a unified world model that is more reliable than any single sensor.',
    icon: Radar,
    capabilities: ['LiDAR Point Cloud Processing', 'Radar Object Tracking', 'Ultrasonic Proximity Detection', 'Multi-Sensor Calibration'],
  },
  {
    id: 'detection-av',
    title: 'Object Detection & Classification',
    description: 'Real-time detection and classification of vehicles, pedestrians, cyclists, traffic signs, and road obstacles is critical for autonomous driving. Models like YOLO and EfficientDet process visual data to identify and locate all relevant objects in the scene.',
    icon: Eye,
    capabilities: ['Vehicle Type Classification', 'Traffic Sign Recognition', 'Obstacle Detection', '3D Object Localization'],
  },
  {
    id: 'lane-av',
    title: 'Lane Recognition & Mapping',
    description: 'Lane detection systems identify road boundaries, lane markings, and driveable areas. Combined with HD maps, these systems enable precise vehicle positioning within a lane and support lane-change decision making.',
    icon: Route,
    capabilities: ['Lane Boundary Detection', 'Road Curvature Estimation', 'HD Map Localization', 'Free Space Detection'],
  },
  {
    id: 'decision',
    title: 'Decision Making & Path Planning',
    description: 'The decision-making module interprets perception data to plan safe and efficient driving trajectories. It considers traffic rules, surrounding vehicles, pedestrians, and road conditions to generate optimal paths in real-time.',
    icon: Brain,
    capabilities: ['Trajectory Optimization', 'Behavioral Prediction', 'Traffic Rule Compliance', 'Emergency Response Planning'],
  },
  {
    id: 'compute',
    title: 'AI Computing Platform',
    description: 'Autonomous vehicles require massive computational power to process sensor data and run deep learning models in real-time. Specialized AI chips and GPU-accelerated platforms enable the low-latency inference necessary for safe autonomous operation.',
    icon: Cpu,
    capabilities: ['GPU-Accelerated Inference', 'Edge Computing', 'Low-Latency Processing', 'Redundant Safety Systems'],
  },
];

// ─── Case Studies ───────────────────────────────────────────────────
export const caseStudies: CaseStudy[] = [
  {
    id: 'tesla',
    company: 'Tesla',
    title: 'Driver Assistance and Automated Driving Technology',
    description: 'Tesla\'s Autopilot and Full Self-Driving systems demonstrate how deep neural networks, trained on billions of miles of real-world driving data, can enable advanced driver assistance features. Tesla\'s vision-based approach relies heavily on camera perception and neural network inference to handle complex driving scenarios.',
    technologies: [
      'Neural Network Vision Pipeline',
      'Real-Time Object Detection',
      'Occupancy Networks (3D Scene Understanding)',
      'Multi-Camera Surround Processing',
      'Custom AI Inference Chip (HW3/HW4)',
      'Imitation Learning from Fleet Data',
    ],
    highlights: [
      'Vision-only approach without LiDAR dependency',
      'Fleet learning from millions of vehicles worldwide',
      'Real-time neural network inference on custom silicon',
      'End-to-end neural network driving model',
    ],
    logoColor: '#E31937',
    accentColor: '#FF2D55',
  },
  {
    id: 'waymo',
    company: 'Waymo',
    title: 'Autonomous Driving with Multi-Sensor Fusion',
    description: 'Waymo, originating from Google\'s self-driving car project, operates one of the most advanced autonomous driving programs in the world. Their approach combines LiDAR, cameras, and radar with sophisticated deep learning models to achieve fully autonomous driving in complex urban environments without human supervision.',
    technologies: [
      'Custom LiDAR Sensor Suite',
      'Multi-Sensor Fusion Architecture',
      'VectorNet for Motion Forecasting',
      'SurfelGAN for Simulation',
      'Behavior Prediction Networks',
      'HD Map Integration',
    ],
    highlights: [
      'Level 4 autonomous driving in public service',
      'Billions of simulated driving miles for training',
      'Multi-modal sensor fusion for redundant safety',
      'Commercial robotaxi service (Waymo One)',
    ],
    logoColor: '#00A86B',
    accentColor: '#00D68F',
  },
  {
    id: 'nvidia',
    company: 'NVIDIA',
    title: 'AI Computing Platforms for Autonomous Vehicles',
    description: 'NVIDIA provides the AI computing infrastructure that powers many autonomous driving systems. Their DRIVE platform offers the GPU-accelerated hardware and software stack that enables real-time perception, planning, and control. NVIDIA\'s technology is used by numerous automotive manufacturers and autonomous vehicle companies worldwide.',
    technologies: [
      'NVIDIA DRIVE Orin/Thor SoC',
      'TensorRT Inference Optimization',
      'CUDA Parallel Computing',
      'NVIDIA DRIVE Sim (Omniverse)',
      'DriveNet Perception Framework',
      'GPU-Accelerated Deep Learning',
    ],
    highlights: [
      'Industry-leading AI computing performance per watt',
      'End-to-end autonomous driving platform',
      'Digital twin simulation with Omniverse',
      'Partnerships with 25+ automotive manufacturers',
    ],
    logoColor: '#76B900',
    accentColor: '#8EDB00',
  },
];
