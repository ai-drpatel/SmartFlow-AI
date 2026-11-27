import {
  CompanyCaseStudy,
  CompanyComparisonDimension,
  QuizQuestion,
  ArchitectureStage,
  BenefitItem,
  ChallengeItem,
  ReferenceItem,
} from '@/types/caseStudies';

export const CASE_STUDIES_DATA: Record<string, CompanyCaseStudy> = {
  tesla: {
    id: 'tesla',
    name: 'Tesla',
    tagline: 'Vision-First Driver Assistance & Neural Network Perception',
    shortDescription:
      'Consumer automotive manufacturer developing vision-centric driver assistance systems (Autopilot and Full Self-Driving Supervised) deployed on consumer electric vehicles.',
    primaryFocus: 'Vision-only Neural Networks & Edge AI Inference',
    applicationArea: 'Consumer ADAS & Supervised Automated Driving',
    autonomyLevelDescription:
      'SAE Level 2 (Driver Supervision Required). The driver must maintain hands on the wheel and continuous attention. Not a driverless robotaxi system.',
    brandColor: '#E82127',
    accentColor: '#EF4444',
    keyTechnologies: [
      'Tesla Vision (Camera-Only Perception)',
      'Occupancy Networks (3D Voxel Free-Space)',
      'HydraNet Multi-Task Neural Backbones',
      'Dual FSD Custom Silicon (Dual NPU HW3/HW4)',
      'Fleet Learning & Shadow Mode Evaluation',
      'End-to-End Neural Network Driving Policy (v12)',
    ],
    systemArchitecture: {
      title: 'Tesla Vision & Occupancy Network Pipeline',
      description:
        'Processes raw photometric video streams from 8 surround CMOS cameras directly into a unified 3D vector space and voxel occupancy grid.',
      layers: [
        {
          name: '1. Multi-Camera Synchronous Capture',
          detail: '8 cameras (front, side-repeater, b-pillar, rear) capturing 360° visual coverage at 36 FPS.',
          tech: 'CMOS Video Sensors',
        },
        {
          name: '2. RegNet / ResNet Feature Extraction',
          detail: 'Early convolutional backbones extract multi-scale 2D spatial features and edge gradients.',
          tech: 'Deep CNN Backbones',
        },
        {
          name: '3. Transformer Spatial Cross-Attention',
          detail: 'Maps 2D image plane coordinates into 3D world coordinate space using learned cross-attention positional encodings.',
          tech: 'Spatial Transformers',
        },
        {
          name: '4. 3D Occupancy Voxel Network',
          detail: 'Divides 3D space around vehicle into volumetric voxels, predicting occupancy probability and velocity vector per voxel (handles arbitrary objects without explicit class bounding boxes).',
          tech: '3D Deconvolution & Voxels',
        },
        {
          name: '5. Neural Motion Planner & Policy',
          detail: 'Evaluates driveable trajectories, speed profiles, and steering angles conditioned on navigation intent.',
          tech: 'End-to-End Transformer Policy',
        },
      ],
    },
    hardwarePlatform: {
      computeUnit: 'Custom Dual-Chip FSD Computer (Dual NPU, ~144–300 TOPS)',
      sensorSuite: '8 Surround Optical Cameras (No LiDAR, No Radar on Vision vehicles)',
      powerAndPerformance: '~72W TDP Power Consumption, 36 FPS Latency Envelope',
    },
    educationalTakeaway:
      'Demonstrates that deep convolutional and spatial transformer networks can reconstruct 3D geometric free-space from multiple 2D camera feeds, eliminating reliance on active range-finding sensors at consumer hardware scale.',
    officialSourceLabel: 'Tesla AI & Autopilot Documentation',
    officialSourceUrl: 'https://www.tesla.com/autopilot',
  },

  waymo: {
    id: 'waymo',
    name: 'Waymo',
    tagline: 'Autonomous Commercial Ride-Hailing via Multi-Modal Sensor Fusion',
    shortDescription:
      'Alphabet subsidiary operating commercial driverless robotaxi services (Waymo One), employing multi-modal sensor fusion combining LiDAR, radar, audio receivers, and cameras.',
    primaryFocus: 'Fully Autonomous Level 4 Robotaxi Fleets',
    applicationArea: 'Commercial Driverless Urban Ride-Hailing (Phoenix, SF, LA, Austin)',
    autonomyLevelDescription:
      'SAE Level 4 (High Driving Automation). Operates completely driverless without safety drivers within geofenced Operational Design Domains (ODDs).',
    brandColor: '#00D9FF',
    accentColor: '#00D9FF',
    keyTechnologies: [
      '5th & 6th Gen Waymo Driver System',
      'Custom 360° High-Density LiDAR (Roof & Perimeter)',
      'High-Dynamic-Range (HDR) Surround Cameras',
      'All-Weather Imaging Radar (Doppler Velocity)',
      'Audio Detection System (Siren Localization)',
      'Multi-Modal Deep Sensor Fusion & Behavior Prediction',
    ],
    systemArchitecture: {
      title: 'Waymo Multi-Modal Sensor Fusion & Safety Architecture',
      description:
        'Redundant hardware and software stacks fuse multiple physical sensing modalities with millimeter precision to guarantee safety under adverse weather and lighting.',
      layers: [
        {
          name: '1. Multi-Spectral Hardware Sensing',
          detail: 'Roof-mounted 360° LiDAR generates millions of metric 3D points/sec; long-range cameras read signs up to 500m; imaging radar penetrates heavy rain and fog.',
          tech: 'LiDAR + Cameras + Radar + Audio',
        },
        {
          name: '2. Synchronized Calibration & Point Fusion',
          detail: 'Hardware-level microsecond PTP time-stamping fuses optical RGB pixels with LiDAR point cloud depth vectors.',
          tech: 'Spatiotemporal Registration',
        },
        {
          name: '3. 3D Object Detection & Class Tracking',
          detail: 'PointNet / VoxelNet models extract 3D oriented bounding boxes $[x, y, z, l, w, h, \\theta]$ across cars, trucks, pedestrians, and cyclists.',
          tech: '3D Deep Learning VoxelNets',
        },
        {
          name: '4. Deep Behavior & Intent Prediction',
          detail: 'Transformer models predict probable future trajectories for dozens of surrounding agents up to 8 seconds ahead.',
          tech: 'Trajectory Forecasting Transformers',
        },
        {
          name: '5. Collision-Aware Path Optimization & Fail-Safe',
          detail: 'Continuous trajectory generation with dual redundant computing stacks and minimum-risk fallback maneuvers.',
          tech: 'Redundant Motion Planners',
        },
      ],
    },
    hardwarePlatform: {
      computeUnit: 'Custom Automotive Computing System with Full Hardware Redundancy',
      sensorSuite: 'High-Resolution 360° LiDAR, 29+ HDR Cameras, Imaging Radar, Audio Receivers',
      powerAndPerformance: 'Automotive ASIL-D Functional Safety Integrity Envelope',
    },
    educationalTakeaway:
      'Illustrates why commercial driverless passenger operations utilize complementary sensor physics: LiDAR provides unambiguous metric depth, Radar penetrates adverse weather, and Cameras decipher semantic color cues.',
    officialSourceLabel: 'Waymo Safety Report & Technical Publications',
    officialSourceUrl: 'https://waymo.com/safety/',
  },

  nvidia: {
    id: 'nvidia',
    name: 'NVIDIA',
    tagline: 'Accelerated Computing Platforms, Simulation Digital Twins & Automotive Toolchains',
    shortDescription:
      'Semiconductor and AI infrastructure leader providing end-to-end computing silicon, software operating systems, and digital twin simulation tools to the global transportation ecosystem.',
    primaryFocus: 'Automotive Compute Silicon, Simulation & World Models',
    applicationArea: 'Tier-1 Platform Provider for Global Automakers, Trucking & Robotaxis',
    autonomyLevelDescription:
      'Enables Level 2+ through Level 5 automation for OEM automakers, tier-1 suppliers, and autonomous trucking fleets worldwide.',
    brandColor: '#76B900',
    accentColor: '#22C55E',
    keyTechnologies: [
      'NVIDIA DRIVE Thor / Orin Automotive SoCs',
      'NVIDIA DRIVE OS & DriveWorks SDK',
      'NVIDIA Omniverse Digital Twin Simulation',
      'NVIDIA Cosmos World Foundation Models',
      'TensorRT Deep Learning Inference Engine',
      'Hardware-in-the-Loop (HIL) Validation Systems',
    ],
    systemArchitecture: {
      title: 'NVIDIA DRIVE End-to-End AV Development Workflow',
      description:
        'Spans large-scale data center GPU supercomputing for AI model training to real-time in-vehicle edge inference and photorealistic simulation.',
      layers: [
        {
          name: '1. In-Vehicle Silicon (DRIVE Thor)',
          detail: 'Automotive central compute SoC packing 2,000 TFLOPS of FP4 Tensor Core performance, unifying autonomous driving, cockpit infotainment, and parking.',
          tech: 'Blackwell GPU + Arm Neoverse CPU',
        },
        {
          name: '2. Low-Latency Inference Runtime',
          detail: 'TensorRT compiler optimizes deep neural networks (quantizing FP32 to INT8/FP16) for real-time edge vehicle throughput at <15ms latency.',
          tech: 'TensorRT & DRIVE OS',
        },
        {
          name: '3. Digital Twin Simulation (DRIVE Sim)',
          detail: 'Physically accurate simulation built on NVIDIA Omniverse reproducing exact sensor optics, laser ray-tracing, and vehicle dynamics across billions of virtual test miles.',
          tech: 'Omniverse & RTX Ray Tracing',
        },
        {
          name: '4. Physical AI & World Models (Cosmos)',
          detail: 'Generative world foundation models synthesizing rare edge-case scenarios (blizzards, emergency obstacles) to train autonomous driving policies safely in simulation.',
          tech: 'NVIDIA Cosmos Foundation Models',
        },
        {
          name: '5. Hardware-in-the-Loop (HIL) Benchmarking',
          detail: 'Feeds simulated sensor data directly into physical automotive ECU chips to validate ASIL-D safety compliance before public road tests.',
          tech: 'HIL Validation Racks',
        },
      ],
    },
    hardwarePlatform: {
      computeUnit: 'NVIDIA DRIVE Thor (2,000 TFLOPS FP4) / DRIVE Orin (254 TOPS INT8)',
      sensorSuite: 'Sensor-Agnostic Platform (interfaces with any GMSL Cameras, LiDAR, Radar, Ultrasonic)',
      powerAndPerformance: 'Modular 50W to 250W Automotive Edge Compute Architecture',
    },
    educationalTakeaway:
      'Highlights the vital distinction between commercial fleet operators and platform infrastructure providers: accelerated GPU computing and photorealistic simulation enable the entire industry to train, validate, and run modern autonomous neural networks.',
    officialSourceLabel: 'NVIDIA DRIVE Automotive Platform',
    officialSourceUrl: 'https://developer.nvidia.com/drive',
  },
};

export const COMPANY_COMPARISON_DATA: CompanyComparisonDimension[] = [
  {
    dimension: 'Primary Industry Role',
    tesla: 'Vertically integrated consumer EV automaker & automated driving software developer.',
    waymo: 'Commercial autonomous mobility operator (commercial driverless robotaxi service).',
    nvidia: 'Tier-1 technology platform provider (automotive AI silicon, SDKs, and simulation).',
  },
  {
    dimension: 'Transportation Application',
    tesla: 'Privately owned consumer passenger vehicles with driver assistance capabilities.',
    waymo: 'On-demand commercial robotaxi fleets and commercial autonomous freight trucking.',
    nvidia: 'Powers consumer vehicles, commercial robotaxis, trucking, and delivery robots across hundreds of OEMs.',
  },
  {
    dimension: 'AI & Deep Learning Focus',
    tesla: 'Vision-centric neural backbones, occupancy voxel networks, and end-to-end neural driving policy.',
    waymo: 'Multi-modal sensor fusion neural networks, 3D voxel detection, and behavioral trajectory transformers.',
    nvidia: 'Accelerated tensor computing, TensorRT model optimization, foundation world models (Cosmos), and synthetic data.',
  },
  {
    dimension: 'Computer Vision Implementation',
    tesla: '8 Surround CMOS cameras mapped into 3D vector space via spatial cross-attention transformers.',
    waymo: 'High-resolution HDR camera array combined with direct geometric 3D LiDAR point clouds.',
    nvidia: 'DriveWorks computer vision libraries supporting multi-camera, multi-radar, and multi-LiDAR perception pipelines.',
  },
  {
    dimension: 'Sensor Suite Philosophy',
    tesla: 'Vision-Only: Rejects LiDAR and radar in favor of camera-based neural depth estimation.',
    waymo: 'Multi-Modal Redundancy: 360° LiDAR + Surround Cameras + Imaging Radar + External Audio Sensors.',
    nvidia: 'Sensor-Agnostic: Silicon and software accept any combination of cameras, LiDARs, and radars as specified by the OEM.',
  },
  {
    dimension: 'Autonomy Level (SAE J3016)',
    tesla: 'SAE Level 2 (Driver Supervision Required). Driver remains legally responsible for vehicle operation.',
    waymo: 'SAE Level 4 (High Driving Automation). Operates with no safety driver within designated service zones.',
    nvidia: 'Enables Level 2+ through Level 5 vehicle architectures depending on the automaker integration.',
  },
  {
    dimension: 'Simulation & Validation Approach',
    tesla: 'Fleet Learning: Shadow mode testing on millions of customer cars logging real-world edge anomalies.',
    waymo: 'SimulationCity: Billions of virtual driving miles validating extreme scenarios and interaction models.',
    nvidia: 'NVIDIA Omniverse & DRIVE Sim: Photorealistic sensor ray-tracing and hardware-in-the-loop physical ECU benches.',
  },
  {
    dimension: 'Core Industry Contribution',
    tesla: 'Demonstrated massive scalability of camera-based deep learning and custom in-house inference silicon.',
    waymo: 'Established empirical benchmarks for commercial driverless robotaxi safety and multi-sensor fusion.',
    nvidia: 'Democratized high-performance automotive AI hardware and digital twin simulation tools across the global automotive sector.',
  },
];

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: 'stage-1-sensors',
    name: '1. Sensor Data Acquisition',
    category: 'perception',
    aiMethod: 'Classical Heuristic',
    description:
      'Gathers physical photometric, electromagnetic, and laser range measurements from onboard or roadside hardware.',
    avContext: 'Vehicle cameras (CMOS), LiDAR (ToF laser pulses), and 77 GHz radar sensors.',
    trafficContext: 'Roadside intersection CCTV cameras, inductive loop pavement sensors, and thermal detectors.',
  },
  {
    id: 'stage-2-processing',
    name: '2. Preprocessing & Normalization',
    category: 'perception',
    aiMethod: 'Classical Heuristic',
    description:
      'Standardizes incoming data: letterboxing, debayering, coordinate transformation, and timestamp synchronization.',
    avContext: 'Spatial calibration matrices, PTP IEEE 1588 time synchronization, and GPU texture normalization.',
    trafficContext: 'Frame downsampling, edge-device video decoding, and perspective geometric distortion correction.',
  },
  {
    id: 'stage-3-detection',
    name: '3. Object Detection & Perception',
    category: 'perception',
    aiMethod: 'Deep Learning',
    description:
      'Applies deep convolutional and transformer neural networks to locate and classify physical entities in the scene.',
    avContext: 'YOLOv8 / 3D VoxelNet extracting bounding boxes for surrounding vehicles, cyclists, and pedestrians.',
    trafficContext: 'Deep learning models counting cars, buses, auto-rickshaws, and pedestrians across intersection approaches.',
  },
  {
    id: 'stage-4-analysis',
    name: '4. Environment & State Analysis',
    category: 'cognition',
    aiMethod: 'Hybrid (DL + Rules)',
    description:
      'Aggregates isolated object detections into holistic spatial awareness and operational metrics.',
    avContext: 'Multi-object Kalman tracking, relative velocity calculation, and lane occupancy estimation.',
    trafficContext: 'Corridor traffic density calculation, queue length measurement, and wait time accumulation.',
  },
  {
    id: 'stage-5-prediction',
    name: '5. Behavioral Prediction & Forecasting',
    category: 'cognition',
    aiMethod: 'Deep Learning',
    description:
      'Anticipates future states of road users and traffic corridors across multi-second time horizons.',
    avContext: 'Trajectory transformers predicting whether a lead vehicle will turn or a pedestrian will enter a crosswalk.',
    trafficContext: 'Time-series forecasting models predicting corridor arrival surges and potential gridlock development.',
  },
  {
    id: 'stage-6-decision',
    name: '6. Decision Optimization & Control',
    category: 'planning',
    aiMethod: 'Hybrid (DL + Rules)',
    description:
      'Calculates optimal actions balancing safety constraints, right-of-way rules, and efficiency targets.',
    avContext: '13-state driving finite state machine commanding cruising, deceleration, yielding, or emergency stopping.',
    trafficContext: 'Adaptive signal optimizer computing dynamic green allocations ($10\\text{s} - 45\\text{s}$) to minimize total delay.',
  },
  {
    id: 'stage-7-actuation',
    name: '7. Actuation & Operations Interface',
    category: 'actuation',
    aiMethod: 'Classical Heuristic',
    description:
      'Translates high-level decisions into physical control signals and operators dashboard telemetry.',
    avContext: 'Drive-by-wire CAN bus messages modulating steering angle, throttle motor torque, and hydraulic brake lines.',
    trafficContext: 'NEMA TS2 traffic cabinet controllers executing phase relays and streaming telemetry to municipal operations centers.',
  },
];

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'benefit-1',
    title: 'Potential Reduction in Human Driver Errors',
    description:
      'Over 90% of traffic collisions involve human behavioral factors (distraction, fatigue, speeding, impairment). Automated perception systems maintain 360° vigilant monitoring without attention lapses.',
    impactArea: 'Safety',
    realWorldEvidence: 'Waymo safety data indicates significant reductions in bodily injury crashes compared to human driver baselines across commercial service zones.',
  },
  {
    id: 'benefit-2',
    title: 'Dynamic Traffic Flow & Congestion Relief',
    description:
      'Adaptive signal optimization and synchronized automated vehicle movement prevent stop-and-go shockwaves, smoothing traffic progression through urban choke points.',
    impactArea: 'Efficiency',
    realWorldEvidence: 'ITS deployments demonstrate 15% to 25% reductions in intersection delay compared to rigid fixed-time signal cycles.',
  },
  {
    id: 'benefit-3',
    title: 'Automated 24/7 Urban Infrastructure Monitoring',
    description:
      'Continuous computer vision tracking provides municipal traffic authorities with empirical origin-destination counts, queue metrics, and near-miss event logs.',
    impactArea: 'Urban Planning',
    realWorldEvidence: 'Smart city platforms replace manual sample counts with continuous empirical traffic matrices for infrastructure planning.',
  },
  {
    id: 'benefit-4',
    title: 'Emergency Vehicle Preemption & Response Time',
    description:
      'Real-time automated detection of emergency vehicles clears intersection right-of-way ahead of arrival, cutting critical response minutes for ambulances and fire trucks.',
    impactArea: 'Safety',
    realWorldEvidence: 'Green wave preemption can save 30 to 60 seconds per major intersection during critical medical transit.',
  },
  {
    id: 'benefit-5',
    title: 'Accessible Mobility for Non-Drivers',
    description:
      'Autonomous passenger fleets provide independent on-demand urban mobility for seniors, individuals with visual impairments, and communities underserved by transit.',
    impactArea: 'Accessibility',
    realWorldEvidence: 'Commercial robotaxi services in Phoenix and San Francisco provide thousands of daily accessible trips without private vehicle ownership.',
  },
  {
    id: 'benefit-6',
    title: 'Fuel Efficiency & Emissions Reduction',
    description:
      'Smoothing vehicle acceleration and reducing idling time at red traffic signals curtails excess fuel consumption and local tailpipe emissions.',
    impactArea: 'Efficiency',
    realWorldEvidence: 'Eco-driving algorithms and reduced intersection idling can lower urban vehicular emissions by 10% to 15%.',
  },
  {
    id: 'benefit-7',
    title: 'Data-Driven Vulnerable Road User Protection',
    description:
      'Dedicated crosswalk safety corridors prioritize pedestrians and cyclists, dynamically extending crossing intervals when large groups are detected.',
    impactArea: 'Safety',
    realWorldEvidence: 'Euro NCAP active pedestrian detection standards have proven instrumental in lowering fatal vehicle-pedestrian contact speeds.',
  },
];

export const CHALLENGES_DATA: ChallengeItem[] = [
  {
    id: 'challenge-1',
    title: 'Rare Edge Cases & The "Long Tail" of Driving',
    category: 'Technical',
    description:
      'Driving involves countless rare, unpredictable situations: unusual road debris, overturned vehicles, irregular construction signage, and chaotic human behavior that neural networks have rarely encountered in training datasets.',
    whyItMatters:
      'A system that performs with 99% accuracy is completely inadequate for safety-critical transportation; reaching five or six "nines" of reliability requires solving millions of long-tail edge scenarios.',
    transportationExample:
      'A vehicle encountering a person in an animal costume walking on a highway at night, or an officer directing traffic using non-standard hand gestures.',
    potentialMitigation:
      'Generative simulation models (e.g. NVIDIA Cosmos, Waymo SimulationCity), fleet-scale shadow mode validation, and conservative fallback stopping logic.',
  },
  {
    id: 'challenge-2',
    title: 'Adverse Weather & Optical Degradation',
    category: 'Environmental',
    description:
      'Heavy rain, blowing snow, dense fog, and optical sun glare degrade sensor performance. Rain scatter impairs LiDAR laser pulses, while wet tarmac creates blinding light reflections that obscure painted lane lines.',
    whyItMatters:
      'Transportation systems must function reliably year-round. An autonomous vehicle that shuts down in rain cannot serve as dependable public transit.',
    transportationExample:
      'Snow covering roadway lane markings and accumulating on camera lenses, blinding forward-facing perception sensors.',
    potentialMitigation:
      'Multi-modal sensor fusion incorporating imaging radar (which penetrates precipitation), sensor lens heating elements, and aerodynamic air puffers.',
  },
  {
    id: 'challenge-3',
    title: 'Sensor Physics & Hardware Latency Limits',
    category: 'Technical',
    description:
      'High-resolution perception generates multiple gigabytes of raw data per second. Deep learning neural network inference, temporal fusion, and motion planning must execute deterministically within 10 to 30 milliseconds.',
    whyItMatters:
      'At 100 km/h, a vehicle travels nearly 28 meters per second. A 100ms processing delay translates to nearly 3 meters of travel before braking commands can be executed.',
    transportationExample:
      'A high-resolution multi-camera transformer model missing a sudden pedestrian step-out because inference frame rate dropped below 20 FPS on an edge compute unit.',
    potentialMitigation:
      'Automotive-grade hardware accelerators (TensorRT, DRIVE Thor, custom NPUs) and model quantization (INT8/FP16) ensuring bounded latency budgets.',
  },
  {
    id: 'challenge-4',
    title: 'Data Privacy & Surveillance Concerns',
    category: 'Societal & Regulatory',
    description:
      'Fleets of autonomous vehicles equipped with 360° high-definition cameras continuously capture surrounding vehicles, license plates, pedestrians, and residential properties.',
    whyItMatters:
      'Massive continuous video logging raises significant citizen privacy, fourth amendment, and GDPR surveillance concerns if stored or subpoenaed without consent.',
    transportationExample:
      'Law enforcement requesting access to commercial robotaxi footage to investigate crimes occurring along city sidewalks.',
    potentialMitigation:
      'Automated on-device face and license plate blurring, ephemeral memory buffering that discards unneeded video, and strict data governance policies.',
  },
  {
    id: 'challenge-5',
    title: 'Cybersecurity & Remote Vehicle Takeover',
    category: 'Technical',
    description:
      'Connected autonomous vehicles and smart traffic signal cabinets rely on cellular V2X (Vehicle-to-Everything) links and over-the-air (OTA) software updates, opening attack vectors for malicious interference.',
    whyItMatters:
      'A remote intrusion into vehicle steering or municipal traffic controllers could cause catastrophic multi-vehicle accidents or citywide gridlock.',
    transportationExample:
      'Spoofing GPS signals (GPS spoofing) to deceive a vehicle localization stack, or injecting false emergency vehicle beacon signals into an ITS network.',
    potentialMitigation:
      'Zero-trust hardware security modules (HSM), cryptographic certificate authentication for V2X broadcasts, and physical air-gaps between infotainment and braking CAN buses.',
  },
  {
    id: 'challenge-6',
    title: 'High Infrastructure & Sensor Suite Costs',
    category: 'Technical',
    description:
      'Automotive-grade mechanical or solid-state LiDARs, high-end compute servers, and roadside smart intersection sensor nodes require substantial capital expenditure.',
    whyItMatters:
      'High per-vehicle hardware costs (often tens of thousands of dollars per robotaxi) make private consumer ownership economically unviable without commercial ride-hailing amortization.',
    transportationExample:
      'A municipality wanting to deploy adaptive smart traffic signals across 500 intersections but facing multi-million dollar sensor and fiber optic installation bills.',
    potentialMitigation:
      'Silicon photonics mass manufacturing for solid-state LiDARs and vision-centric edge compute architectures reducing reliance on expensive multi-puck LiDAR rigs.',
  },
  {
    id: 'challenge-7',
    title: 'Regulatory Approval & Legal Liability',
    category: 'Societal & Regulatory',
    description:
      'Existing legal frameworks for licensing, insurance, and accident fault were drafted around human drivers. Determining liability between the automaker, software developer, and owner remains complex.',
    whyItMatters:
      'Inconsistent state, federal, and international regulations create legal uncertainty that slows safe commercial deployment across border corridors.',
    transportationExample:
      'Determining financial and legal fault when an automated vehicle in supervised driver assistance mode fails to brake for a stationary construction vehicle.',
    potentialMitigation:
      'Standardized safety frameworks (SAE J3016, ISO 26262 ASIL-D, UNECE WP.29), mandatory black-box data logging, and explicit manufacturer liability underwriting.',
  },
  {
    id: 'challenge-8',
    title: 'Ethical Dilemmas & Unavoidable Harm Decisions',
    category: 'Societal & Regulatory',
    description:
      'In rare unavoidable collision scenarios (e.g. brake failure approaching an obstructed crosswalk), algorithms may face trade-offs between passenger protection and pedestrian injury.',
    whyItMatters:
      'Public acceptance demands transparent, ethically sound principles that do not prioritize vehicle occupants arbitrarily over vulnerable pedestrians.',
    transportationExample:
      'The classical "trolley problem" adapted to autonomous braking: swerving into a barrier vs continuing towards an occupied pedestrian crossing.',
    potentialMitigation:
      'Formal mathematical safety rules (e.g. Mobileye RSS - Responsibility-Sensitive Safety) that mandate conservative headway to ensure unavoidable collision states are never entered.',
  },
  {
    id: 'challenge-9',
    title: 'Public Trust, Acceptance & Misleading Marketing',
    category: 'Societal & Regulatory',
    description:
      'High-profile autonomous vehicle accidents and misleading commercial marketing (e.g. naming Level 2 driver assistance "Full Self-Driving") foster consumer confusion and skepticism.',
    whyItMatters:
      'When drivers overestimate system autonomy, they engage in dangerous distracted driving. Conversely, excessive public fear leads to local bans on safe commercial trials.',
    transportationExample:
      'A driver falling asleep in the driver seat of a Level 2 passenger car assuming the vehicle is fully autonomous without human supervision.',
    potentialMitigation:
      'Standardized naming conventions, robust driver monitoring cameras with infrared eye-tracking, and transparent publication of third-party audited safety records.',
  },
  {
    id: 'challenge-10',
    title: 'Interaction with Human Drivers & Pedestrians',
    category: 'Societal & Regulatory',
    description:
      'Human road users communicate through subtle social cues: eye contact, hand waves, slight head nods, and micro-movements. Autonomous vehicles lack human physical presence.',
    whyItMatters:
      'Overly timid autonomous vehicles can be bullied by aggressive human drivers at four-way stops, causing traffic stalls, while overly assertive vehicles risk collisions.',
    transportationExample:
      'An autonomous vehicle stopping at an uncontrolled crosswalk, but pedestrians refusing to cross because they cannot make eye contact with a human driver to confirm yielding.',
    potentialMitigation:
      'External visual displays (e.g. pedestrian walk icons on grilles), learned social negotiation models, and predictable, decisive vehicle kinematic signaling.',
  },
];

export const CASE_STUDY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is the primary difference between Tesla Autopilot / FSD Supervised and Waymo One?',
    options: [
      'Tesla is a fully driverless Level 4 robotaxi, while Waymo requires a licensed human driver in the driver seat.',
      'Tesla operates as a Level 2 driver assistance system requiring continuous human supervision, while Waymo operates as a commercial Level 4 driverless robotaxi without a safety driver.',
      'Tesla uses roof-mounted LiDAR sensors, while Waymo uses only optical cameras.',
      'There is no technical or regulatory difference between the two systems.',
    ],
    correctIndex: 1,
    explanation:
      'Tesla Autopilot and Full Self-Driving (Supervised) are SAE Level 2 systems where the human driver remains legally responsible and must pay attention at all times. Waymo One operates as an SAE Level 4 driverless commercial service within its operational design domains without a safety driver.',
    topic: 'Autonomy Classification',
  },
  {
    id: 2,
    question: 'Why does Waymo use a multi-modal sensor suite combining LiDAR, Radar, and Cameras?',
    options: [
      'Because LiDAR alone cannot measure physical distance accurately.',
      'To provide complementary physical sensing: LiDAR provides centimeter 3D metric depth, Radar penetrates adverse weather like fog and rain, and Cameras interpret semantic color cues like traffic signals.',
      'Solely to satisfy outdated government regulations that prohibit vision-only vehicles.',
      'To reduce the total electrical power consumption of the vehicle computing platform.',
    ],
    correctIndex: 1,
    explanation:
      'Multi-modal sensor fusion combines the physical advantages of different spectra: LiDAR gives unambiguous metric 3D point clouds in night or day, radar provides Doppler velocity and penetrates precipitation, and cameras decode chromatic information like red traffic lights and road signs.',
    topic: 'Sensor Fusion',
  },
  {
    id: 3,
    question: 'What is NVIDIA’s primary business role in the autonomous transportation ecosystem?',
    options: [
      'Operating consumer ride-hailing taxi services directly competing with Uber and Lyft.',
      'Manufacturing passenger electric vehicles sold directly to retail consumers.',
      'Providing accelerated AI computing silicon (e.g., DRIVE Thor), operating software (DRIVE OS), and digital twin simulation platforms (Omniverse) to automakers and developers.',
      'Designing highway asphalt and traffic paint markings for municipal governments.',
    ],
    correctIndex: 2,
    explanation:
      'NVIDIA functions as a platform technology provider, supplying automakers, autonomous trucking fleets, and robotaxi developers with automotive-grade AI hardware (DRIVE Orin, DRIVE Thor) and photorealistic simulation platforms (Omniverse / DRIVE Sim).',
    topic: 'Industry Ecosystem',
  },
  {
    id: 4,
    question: 'How do Occupancy Networks help an autonomous vehicle understand its surroundings?',
    options: [
      'They count the number of passengers sitting inside the vehicle cabin.',
      'They discretize 3D space into volumetric voxels, predicting occupancy probability and velocity per voxel to detect arbitrary obstacles even without known object classes.',
      'They determine whether nearby parking spaces are occupied in parking garages.',
      'They measure cellular network bandwidth between the car and cloud servers.',
    ],
    correctIndex: 1,
    explanation:
      'Occupancy Networks divide the 3D world into a grid of voxels, predicting which spaces are physically occupied and their motion vectors. This allows perception systems to avoid arbitrary road obstacles (such as overturned trash cans or fallen lumber) that were never explicitly labeled in training datasets.',
    topic: 'Computer Vision',
  },
  {
    id: 5,
    question: 'What is an "Operational Design Domain" (ODD) in autonomous vehicle engineering?',
    options: [
      'The website domain name where an autonomous vehicle company hosts its marketing page.',
      'The specific operating conditions under which an autonomous driving system is engineered and certified to function safely (e.g., geographic boundaries, weather limits, speed caps).',
      'The intellectual property patent covering a vehicle’s exterior chassis design.',
      'The physical boundary of the automotive factory where the vehicle was assembled.',
    ],
    correctIndex: 1,
    explanation:
      'An Operational Design Domain (ODD) defines the exact operational conditions under which an ADS is certified to operate—including geographic geofences, roadway types, speed limits, daytime/nighttime operation, and environmental weather constraints.',
    topic: 'Autonomous Systems',
  },
  {
    id: 6,
    question: 'How do Adaptive Traffic Signals differ from traditional Fixed-Time signal controllers?',
    options: [
      'Adaptive signals run on solar panels, whereas fixed-time signals require standard power lines.',
      'Adaptive signals use real-time perception data (vehicle queues, density, pedestrian presence) to dynamically adjust green signal timing, whereas fixed-time signals run rigid pre-programmed timers.',
      'Adaptive signals only display green lights and never turn red.',
      'Adaptive signals require human police officers to press buttons manually at every intersection.',
    ],
    correctIndex: 1,
    explanation:
      'Fixed-time signals execute rigid, pre-configured timing schedules regardless of whether vehicles are waiting. Adaptive traffic signals analyze live camera and sensor data to dynamically allocate green phase durations based on instantaneous corridor demand.',
    topic: 'Smart City ITS',
  },
  {
    id: 7,
    question: 'What is the "Dilemma Zone" when an autonomous vehicle approaches an intersection signal changing to Yellow?',
    options: [
      'The moment when a vehicle must choose between listening to radio music or GPS navigation.',
      'The spatial zone where a vehicle is neither far enough to stop comfortably before the stop line nor close enough to clear the intersection before the red phase begins at current speed.',
      'A designated parking spot for electric vehicles undergoing emergency recharging.',
      'The lane where vehicles must decide between turning left or right.',
    ],
    correctIndex: 1,
    explanation:
      'The dilemma zone is a classic transportation engineering phenomenon where an approaching driver or autonomous system must decide whether stopping distance is sufficient or whether hard braking would cause a dangerous skid past the stop line into crosswalk traffic.',
    topic: 'Traffic Engineering',
  },
  {
    id: 8,
    question: 'Why is photorealistic simulation (e.g., NVIDIA Omniverse, Waymo SimulationCity) indispensable for autonomous vehicle development?',
    options: [
      'It creates video games that passengers can play while riding inside the vehicle.',
      'It allows developers to safely validate billions of driving miles and test hazardous edge-case scenarios (severe weather, sudden pedestrian crossings) that cannot be safely reproduced on public roads.',
      'It replaces the need for any physical automotive chips or onboard computer hardware.',
      'It allows cars to drive faster than the physical speed of light in virtual reality.',
    ],
    correctIndex: 1,
    explanation:
      'Physical road testing alone cannot encounter rare high-hazard scenarios with sufficient frequency or safety. Digital twin simulation enables millions of parallel virtual miles validating sensor physics, edge-case reactions, and software regression benchmarks safely in cloud supercomputers.',
    topic: 'Simulation & Validation',
  },
  {
    id: 9,
    question: 'What is the role of an Extended Kalman Filter (EKF) in vehicle localization and tracking?',
    options: [
      'It filters engine oil and removes particulate matter from exhaust gases.',
      'It fuses noisy sensor readings (e.g., GPS coordinates, IMU accelerations, wheel odometry) to produce an optimal mathematical estimate of vehicle position and velocity over time.',
      'It generates synthetic training images for convolutional neural networks.',
      'It compresses video streams for streaming to passenger entertainment screens.',
    ],
    correctIndex: 1,
    explanation:
      'An Extended Kalman Filter (EKF) is a mathematical algorithm that combines noisy, incomplete measurements from diverse sensors (GNSS, IMU, wheel ticks) with a kinematic motion model to produce optimal real-time state estimates of vehicle pose and velocity.',
    topic: 'Sensor Fusion & State Estimation',
  },
];

export const REFERENCES_LIST: ReferenceItem[] = [
  {
    id: 'ref-waymo-safety',
    title: 'Waymo Safety Report: Human-Centered Design for Autonomous Vehicles',
    organization: 'Waymo LLC (Alphabet)',
    year: '2023',
    type: 'Safety Report',
    description:
      'Comprehensive safety documentation detailing Waymo’s 5th and 6th generation hardware architecture, operational design domains, and multi-modal collision avoidance methodologies.',
    url: 'https://waymo.com/safety/',
  },
  {
    id: 'ref-tesla-vision',
    title: 'Tesla Vision & Autopilot Safety Overview',
    organization: 'Tesla, Inc.',
    year: '2023',
    type: 'Documentation',
    description:
      'Official documentation on Tesla’s vision-only perception architecture, occupancy networks, and driver monitoring safety guidelines for Level 2 driver assistance.',
    url: 'https://www.tesla.com/autopilot',
  },
  {
    id: 'ref-nvidia-drive',
    title: 'NVIDIA DRIVE AV Platform & Omniverse Simulation Architecture',
    organization: 'NVIDIA Corporation',
    year: '2024',
    type: 'Whitepaper',
    description:
      'Technical architecture whitepaper covering NVIDIA DRIVE Thor centralized compute, DRIVE OS, TensorRT inference optimization, and photorealistic digital twin simulation.',
    url: 'https://developer.nvidia.com/drive',
  },
  {
    id: 'ref-sae-j3016',
    title: 'Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles (SAE J3016)',
    organization: 'SAE International',
    year: '2021',
    type: 'Standard',
    description:
      'The international engineering standard defining Levels 0 through 5 of vehicular driving automation, distinguishing driver assistance from fully driverless operation.',
    url: 'https://www.sae.org/standards/content/j3016_202104/',
  },
  {
    id: 'ref-nhtsa-av',
    title: 'Automated Vehicles Comprehensive Safety & Evaluation Framework',
    organization: 'National Highway Traffic Safety Administration (NHTSA)',
    year: '2022',
    type: 'Technical Report',
    description:
      'Federal guidelines on automated driving system safety validation, crash reporting, data recording, and cybersecurity integrity for automated mobility platforms.',
    url: 'https://www.nhtsa.gov/technology-innovation/automated-vehicles-safety',
  },
];
