import { SensorSpec } from '@/types/lab';

export const SENSOR_SUITE_SPECS: SensorSpec[] = [
  {
    id: 'camera',
    name: 'High-Resolution CMOS Cameras',
    shortName: 'Cameras',
    iconName: 'Camera',
    color: '#00D9FF',
    rangeMeters: 150,
    fovDegrees: 120,
    refreshRateHz: 60,
    spatialResolution: 'Very High',
    weatherTolerance: 'Low (Fair weather)',
    estimatedCost: '$$',
    primaryRole: 'Visual object classification, traffic signal light status, road lane markings, and traffic sign semantics.',
    keyStrengths: [
      'Dense RGB chromatic data for color distinction (red vs green traffic signals).',
      'High-resolution spatial text reading for street names and speed limits.',
      'Low mass and cost compared to mechanical rotating LiDAR units.',
      'Stereo configurations provide stereoscopic disparity depth estimation.'
    ],
    limitations: [
      'Degrades significantly in heavy fog, rain, snow, and direct sunlight lens flare.',
      'Poor passive night vision without high-beam illumination or infrared assist.',
      'Computationally heavy for continuous 4K 60 FPS multi-stream neural processing.'
    ],
    sampleDataFormat: 'RGB Tensor [C=3, H=1080, W=1920] uint8',
  },
  {
    id: 'lidar',
    name: '3D Laser LiDAR (Light Detection & Ranging)',
    shortName: 'LiDAR',
    iconName: 'ScanLine',
    color: '#A855F7',
    rangeMeters: 200,
    fovDegrees: 360,
    refreshRateHz: 20,
    spatialResolution: 'High',
    weatherTolerance: 'Medium (Degrades in fog/snow)',
    estimatedCost: '$$$$',
    primaryRole: 'Direct, centimeter-accurate metric 3D point cloud generation and spatial free-space boundary mapping.',
    keyStrengths: [
      'Direct time-of-flight (ToF) range measurement without visual depth ambiguity.',
      'Operates identically in pitch-black night and bright sunlight.',
      'Generates precise geometric 3D bounding boxes and obstacle ground heights.',
      '360° omnidirectional coverage with single roof-mounted solid-state or mechanical puck.'
    ],
    limitations: [
      'Substantial hardware cost ($2,000 to $10,000+ per unit).',
      'Laser beams scatter on airborne particles in dense fog, rain droplets, and blowing snow.',
      'Cannot interpret color (cannot read red vs green signals or painted line hues).'
    ],
    sampleDataFormat: 'Point Cloud [X, Y, Z, Intensity] float32 (~1.2M pts/sec)',
  },
  {
    id: 'radar',
    name: 'Millimeter-Wave Radar (77 GHz)',
    shortName: 'Radar',
    iconName: 'Radio',
    color: '#22C55E',
    rangeMeters: 250,
    fovDegrees: 60,
    refreshRateHz: 40,
    spatialResolution: 'Medium',
    weatherTolerance: 'Very High (All-weather)',
    estimatedCost: '$$',
    primaryRole: 'Long-range obstacle detection and instantaneous relative Doppler radial velocity calculation.',
    keyStrengths: [
      'Immune to atmospheric conditions: penetrates fog, driving rain, dust, and blizzards.',
      'Directly measures target velocity via Doppler frequency shift in a single pulse.',
      'Longest forward detection range (250+ meters) for high-speed highway cruising.',
      'Rugged automotive solid-state packaging hidden behind vehicle grilles and bumpers.'
    ],
    limitations: [
      'Relatively coarse angular resolution; cannot resolve object silhouettes clearly.',
      'Prone to electromagnetic multipath reflections and static metal clutter (guardrails, manholes).',
      'Cannot detect non-metallic obstacles or road markings.'
    ],
    sampleDataFormat: 'Target Array [Range, Azimuth, Elevation, Doppler_Velocity, RCS]',
  },
  {
    id: 'ultrasonic',
    name: 'Ultrasonic Sonar Transducers',
    shortName: 'Ultrasonic',
    iconName: 'Activity',
    color: '#F59E0B',
    rangeMeters: 5,
    fovDegrees: 90,
    refreshRateHz: 25,
    spatialResolution: 'Low',
    weatherTolerance: 'High',
    estimatedCost: '$',
    primaryRole: 'Short-range blind-spot monitoring, parking assistance, and curb obstacle awareness.',
    keyStrengths: [
      'Extremely economical and reliable for sub-5 meter boundary sensing.',
      'Zero blind spot along lower vehicle rocker panels and bumpers.',
      'Unaffected by target optical transparency (detects clear glass storefronts and mirrors).'
    ],
    limitations: [
      'Short physical range capped at ~5 meters due to acoustic attenuation in air.',
      'Slow speed of sound (~343 m/s) limits refresh rate at extended ranges.',
      'Subject to acoustic reflection geometry and surface mud/ice buildup.'
    ],
    sampleDataFormat: 'Time-of-Flight Distance Matrix [Sensor_ID, Distance_cm, Echo_Strength]',
  },
  {
    id: 'gps_imu',
    name: 'GNSS / GPS + 6-DoF Inertial Measurement Unit (IMU)',
    shortName: 'GPS / IMU',
    iconName: 'Compass',
    color: '#3B82F6',
    rangeMeters: 9999,
    fovDegrees: 360,
    refreshRateHz: 100,
    spatialResolution: 'High',
    weatherTolerance: 'Very High (All-weather)',
    estimatedCost: '$$$',
    primaryRole: 'Global absolute geodetic localization, high-rate ego-motion tracking, yaw rate, and dead reckoning.',
    keyStrengths: [
      'Provides global coordinate alignment (WGS84 lat/long) with RTK centimeter precision.',
      'IMU provides instantaneous 100 Hz linear acceleration and angular rotational rates.',
      'Maintains vehicle trajectory estimates even through temporary GNSS satellite loss (dead reckoning).'
    ],
    limitations: [
      'GNSS signals degrade or disappear in urban canyons (skyscrapers) and underground tunnels.',
      'IMU integration accumulates dead reckoning position drift over extended distances.',
      'Provides ego-state only; does not perceive surrounding dynamic obstacles.'
    ],
    sampleDataFormat: 'State Vector [Lat, Lon, Alt, Roll, Pitch, Yaw, Vx, Vy, Vz, Accel]',
  },
];

export const FUSION_PARADIGMS = [
  {
    name: 'Early / Low-Level Fusion',
    subtitle: 'Raw Data Concat (Pixel + Point)',
    description: 'Projects raw LiDAR 3D points directly into 2D camera pixels to create an RGB-D (Red, Green, Blue, Depth) tensor before passing into a unified deep neural network.',
    tradeoff: 'Maximum information preservation; high network complexity and sensitive to millisecond sensor calibration drift.',
  },
  {
    name: 'Deep / Feature-Level Fusion',
    subtitle: 'Intermediate Latent Representation Cross-Attention',
    description: 'Independent convolutional backbones extract latent feature maps for Camera and LiDAR, followed by multi-modal cross-attention layers that fuse contextual semantics with 3D spatial geometry.',
    tradeoff: 'Industry standard for modern AV stacks (e.g. BEVFormer, TransFusion); state-of-the-art mAP.',
  },
  {
    name: 'Late / Decision-Level Fusion',
    subtitle: 'Track-to-Track Kalman Filter Association',
    description: 'Each sensor subsystem independently detects objects and outputs bounding boxes. An Extended Kalman Filter (EKF) associates tracks across sensors using Hungarian algorithm matching.',
    tradeoff: 'Highly modular and fault-tolerant; but sensor-specific false negatives cannot be recovered in downstream fusion.',
  },
];
