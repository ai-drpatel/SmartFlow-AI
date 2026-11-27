import { YOLOPipelineStep } from '@/types/lab';

export const YOLO_PIPELINE_STEPS: YOLOPipelineStep[] = [
  {
    id: 'yolo-input',
    stepNumber: 1,
    title: '1. Raw Input Image',
    subtitle: 'Camera Sensor Frame Acquisition',
    tensorShape: 'RGB [1920 × 1080 × 3]',
    description:
      'High-definition camera frames are captured from forward-facing or roadside ITS video streams at 30 to 60 frames per second.',
    technicalDetails: [
      'Raw camera pixels stream into the edge perception computer as uint8 RGB values.',
      'Input aspect ratios vary between 16:9, 4:3, or custom panoramic vehicular lens configurations.',
      'Perception pipelines must handle motion blur, daylight glare, and variable lighting.'
    ],
    keyConcept: 'Perception begins with unstructured photometric camera signals.',
    stageGroup: 'Input',
  },
  {
    id: 'yolo-resize',
    stepNumber: 2,
    title: '2. Image Resizing & Normalization',
    subtitle: 'Letterbox Padding & Value Scaling',
    tensorShape: 'Tensor [1, 3, 640, 640] float32',
    description:
      'The raw image is scaled to a standard square dimension (640×640) using letterbox padding. This preserves original aspect ratios without stretching vehicles or distortion.',
    technicalDetails: [
      'Gray padding (value 114) is applied symmetrically to fill remaining borders.',
      'Dimensions are aligned to multiples of 32 (backbone downsampling stride constraint).',
      'Pixel values scaled from integer [0, 255] to floating-point range [0.0, 1.0].'
    ],
    keyConcept: 'Uniform tensor sizing allows predictable high-speed matrix multiplications on GPU Tensor Cores.',
    stageGroup: 'Input',
  },
  {
    id: 'yolo-backbone',
    stepNumber: 3,
    title: '3. CNN Backbone Network',
    subtitle: 'CSPDarknet Hierarchical Feature Extractor',
    tensorShape: 'Multi-Stage Feature Blocks',
    description:
      'A deep convolutional backbone composed of Cross-Stage Partial (CSP) residual blocks processes the tensor. Gradients split and merge across stages to maximize learning efficiency while minimizing redundant computation.',
    technicalDetails: [
      'Utilizes SiLU (Sigmoid Linear Unit) non-linear activation functions.',
      'Skip connections prevent vanishing gradient problems during deep backward passes.',
      'Downsamples spatial dimensions through progressive strided convolutions without pooling bottlenecks.'
    ],
    keyConcept: 'CSP architecture reduces computational FLOPs by 20% while retaining high localization fidelity.',
    stageGroup: 'Backbone',
  },
  {
    id: 'yolo-feature-extraction',
    stepNumber: 4,
    title: '4. Multi-Scale Feature Extraction',
    subtitle: 'Hierarchical Spatial Representation Levels',
    tensorShape: 'P3 [80×80], P4 [40×40], P5 [20×20]',
    description:
      'The backbone extracts three distinct spatial scales: P3 (stride 8, fine details), P4 (stride 16, intermediate features), and P5 (stride 32, high-level semantic context).',
    technicalDetails: [
      'Scale P3 (80×80): High spatial resolution for small distant objects (pedestrians, bicycles).',
      'Scale P4 (40×40): Balanced scale for standard urban vehicles (cars, auto-rickshaws).',
      'Scale P5 (20×20): Large receptive field for massive objects (buses, multi-axle freight trucks).'
    ],
    keyConcept: 'Multi-scale representations solve the scale variance problem in roadway scenes.',
    stageGroup: 'Backbone',
  },
  {
    id: 'yolo-neck',
    stepNumber: 5,
    title: '5. Neck / Feature Fusion Network',
    subtitle: 'PANet / BiFPN Bidirectional Pyramid Fusion',
    tensorShape: 'Fused Multi-Scale Feature Tensors',
    description:
      'The feature neck aggregates rich semantic information from deep layers with precise spatial localization cues from early layers through top-down and bottom-up paths.',
    technicalDetails: [
      'Fuses low-level edge features with high-level object semantics via lateral concatenation.',
      'Path Aggregation Network (PANet) shortens information paths between lower and top feature levels.',
      'Spatial Pyramid Pooling Fast (SPPF) expands receptive fields without degrading inference speed.'
    ],
    keyConcept: 'Feature fusion ensures small pedestrians retain fine edge boundaries while large trucks maintain category context.',
    stageGroup: 'Neck',
  },
  {
    id: 'yolo-detection-head',
    stepNumber: 6,
    title: '6. Decoupled Detection Head',
    subtitle: 'Independent Regression & Classification Branches',
    tensorShape: 'Anchor-Free Convolutional Head Output',
    description:
      'Modern YOLO models employ decoupled heads where bounding box regression and categorical classification are computed by separate parallel convolutional branches.',
    technicalDetails: [
      'Eliminates gradient conflicts between locating object boundaries and recognizing object classes.',
      'Anchor-free architecture directly predicts center point offsets and boundary distances.',
      'Uses Task-Aligned Assigner to dynamically select optimal anchor candidates during training.'
    ],
    keyConcept: 'Decoupled heads improve detection mAP by 1.5–2.0% compared to coupled predecessors.',
    stageGroup: 'Head',
  },
  {
    id: 'yolo-raw-predictions',
    stepNumber: 7,
    title: '7. Bounding Box & Class Predictions',
    subtitle: 'Dense Candidate Grid Activation',
    tensorShape: '[1, 84, 8400] Raw Candidate Predictions',
    description:
      'The model generates dense predictions across all three grid scales, outputting 8,400 candidate bounding boxes for every 640×640 image frame simultaneously.',
    technicalDetails: [
      '80×80 scale produces 6,400 candidates; 40×40 produces 1,600 candidates; 20×20 produces 400 candidates.',
      'Each candidate vector contains 4 box offsets $[x, y, w, h]$ and 80 class probability logits.',
      'A single forward inference pass computes all 8,400 candidates in approximately 8 to 15 milliseconds.'
    ],
    keyConcept: 'Dense grid prediction gives YOLO its signature real-time single-shot inference speed.',
    stageGroup: 'Head',
  },
  {
    id: 'yolo-confidence-filtering',
    stepNumber: 8,
    title: '8. Confidence Threshold Filtering',
    subtitle: 'Low-Probability Candidate Gating',
    tensorShape: '[K, 84] Gated Candidates (K ≪ 8400)',
    description:
      'Candidates with confidence scores below the minimum threshold (e.g., confidence < 0.50) are discarded, removing background noise, faint shadows, and low-probability false activations.',
    technicalDetails: [
      'Filters out 98% of empty grid cells in a fast vectorised threshold operation.',
      'Prevents unnecessary computation in downstream geometric suppression algorithms.',
      'User-adjustable threshold controls precision versus recall trade-off.'
    ],
    keyConcept: 'Confidence gating rapidly isolates potential physical targets from empty roadway tarmac.',
    stageGroup: 'Post-Processing',
  },
  {
    id: 'yolo-nms',
    stepNumber: 9,
    title: '9. Non-Maximum Suppression (NMS)',
    subtitle: 'Redundant Candidate Elimination via IoU',
    tensorShape: '[M, 6] Clean Detections (M ≤ K)',
    description:
      'Multiple overlapping boxes frequently fire on the same vehicle. NMS greedily retains the candidate with highest confidence and suppresses any neighboring box having IoU ≥ threshold (e.g. IoU ≥ 0.45).',
    technicalDetails: [
      'Iterative algorithm: selects highest scoring candidate, calculates pairwise IoU against remainder.',
      'Suppresses duplicate boxes belonging to the same object class.',
      'Ensures exactly one unambiguous bounding box per detected physical vehicle or pedestrian.'
    ],
    keyConcept: 'NMS converts noisy multi-box clusters into clean, distinct physical entities.',
    stageGroup: 'Post-Processing',
  },
  {
    id: 'yolo-final-objects',
    stepNumber: 10,
    title: '10. Final Detected Objects',
    subtitle: 'Spatial Perception Output for AV & ITS',
    tensorShape: 'Active Objects Array [x, y, w, h, class, conf, id]',
    description:
      'Final filtered detections are mapped back from normalized 640×640 coordinate space to camera pixel coordinates and streamed to vehicle path planners and traffic signal optimizers.',
    technicalDetails: [
      'Output objects receive persistent tracking IDs (e.g. TRK-042) across consecutive video frames.',
      'Coordinates feed 3D ground projection, velocity estimation, and obstacle avoidance systems.',
      'End-to-end pipeline latency typically remains between 12ms and 25ms on automotive edge accelerators.'
    ],
    keyConcept: 'Perception outputs serve as the trusted real-time spatial foundation for autonomous navigation.',
    stageGroup: 'Post-Processing',
  },
];
