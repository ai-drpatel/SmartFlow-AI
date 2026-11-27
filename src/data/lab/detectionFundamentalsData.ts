import { CandidateBox, IoUComparison } from '@/types/lab';

export const DEMO_CANDIDATE_BOXES: CandidateBox[] = [
  // Car cluster (Primary + 2 redundant candidates)
  {
    id: 'box-car-1',
    class: 'car',
    confidence: 0.94,
    x: 80,
    y: 120,
    w: 130,
    h: 80,
    color: '#00D9FF',
    isPrimary: true,
  },
  {
    id: 'box-car-2',
    class: 'car',
    confidence: 0.78,
    x: 75,
    y: 115,
    w: 140,
    h: 88,
    color: '#00D9FF',
    isPrimary: false,
  },
  {
    id: 'box-car-3',
    class: 'car',
    confidence: 0.46,
    x: 85,
    y: 125,
    w: 120,
    h: 75,
    color: '#00D9FF',
    isPrimary: false,
  },

  // Bus cluster (Primary + 1 redundant candidate)
  {
    id: 'box-bus-1',
    class: 'bus',
    confidence: 0.91,
    x: 270,
    y: 80,
    w: 160,
    h: 110,
    color: '#3B82F6',
    isPrimary: true,
  },
  {
    id: 'box-bus-2',
    class: 'bus',
    confidence: 0.62,
    x: 260,
    y: 85,
    w: 175,
    h: 105,
    color: '#3B82F6',
    isPrimary: false,
  },

  // Motorcycle (isolated high-confidence)
  {
    id: 'box-moto-1',
    class: 'motorcycle',
    confidence: 0.88,
    x: 480,
    y: 170,
    w: 70,
    h: 70,
    color: '#F59E0B',
    isPrimary: true,
  },
  {
    id: 'box-moto-2',
    class: 'motorcycle',
    confidence: 0.38,
    x: 475,
    y: 165,
    w: 78,
    h: 80,
    color: '#F59E0B',
    isPrimary: false,
  },

  // Pedestrian cluster (crosswalk)
  {
    id: 'box-ped-1',
    class: 'pedestrian',
    confidence: 0.89,
    x: 180,
    y: 250,
    w: 45,
    h: 90,
    color: '#EF4444',
    isPrimary: true,
  },
  {
    id: 'box-ped-2',
    class: 'pedestrian',
    confidence: 0.71,
    x: 175,
    y: 245,
    w: 52,
    h: 98,
    color: '#EF4444',
    isPrimary: false,
  },
  {
    id: 'box-ped-3',
    class: 'pedestrian',
    confidence: 0.35,
    x: 190,
    y: 255,
    w: 40,
    h: 80,
    color: '#EF4444',
    isPrimary: false,
  },
];

export const DEMO_IOU_COMPARISONS: IoUComparison[] = [
  {
    boxAId: 'box-car-1',
    boxBId: 'box-car-2',
    boxAName: 'Car Candidate #1 (Conf 0.94)',
    boxBName: 'Car Candidate #2 (Conf 0.78)',
    intersectionArea: 9350,
    unionArea: 13370,
    iou: 0.70,
    verdict: 'suppress',
  },
  {
    boxAId: 'box-car-1',
    boxBId: 'box-car-3',
    boxAName: 'Car Candidate #1 (Conf 0.94)',
    boxBName: 'Car Candidate #3 (Conf 0.46)',
    intersectionArea: 8400,
    unionArea: 11000,
    iou: 0.76,
    verdict: 'suppress',
  },
  {
    boxAId: 'box-bus-1',
    boxBId: 'box-bus-2',
    boxAName: 'Bus Candidate #1 (Conf 0.91)',
    boxBName: 'Bus Candidate #2 (Conf 0.62)',
    intersectionArea: 15400,
    unionArea: 20575,
    iou: 0.75,
    verdict: 'suppress',
  },
  {
    boxAId: 'box-car-1',
    boxBId: 'box-ped-1',
    boxAName: 'Car #1 (Conf 0.94)',
    boxBName: 'Pedestrian #1 (Conf 0.89)',
    intersectionArea: 0,
    unionArea: 14450,
    iou: 0.00,
    verdict: 'keep',
  },
];

export const DETECTION_METRICS_INFO = [
  {
    term: 'Intersection over Union (IoU)',
    formula: '\\text{IoU} = \\frac{\\text{Area of Overlap}}{\\text{Area of Union}} = \\frac{|A \\cap B|}{|A \\cup B|}',
    explanation:
      'Quantifies bounding box overlap between two candidate boxes or between a prediction and ground-truth label. IoU ranges from 0.0 (zero overlap) to 1.0 (identical alignment). An IoU ≥ 0.5 is standard benchmark criteria for a true positive.',
  },
  {
    term: 'Non-Maximum Suppression (NMS)',
    formula: '\\mathcal{S} = \\text{argmax}(C), \\quad \\text{drop if } \\text{IoU}(\\mathcal{S}, b_i) \\ge \\tau_{IoU}',
    explanation:
      'Iterative post-processing that eliminates duplicate boxes predicting the same object. Highest confidence candidate is selected; candidates with IoU exceeding the suppression threshold are discarded.',
  },
  {
    term: 'Precision vs. Recall',
    formula: '\\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}',
    explanation:
      'Precision measures accuracy of positive detections (avoids phantom false alarms). Recall measures completeness of detections (ensures no real pedestrian or vehicle is missed by safety systems).',
  },
  {
    term: 'Mean Average Precision (mAP)',
    formula: '\\text{mAP} = \\frac{1}{N_{classes}} \\sum_{c=1}^{N_{classes}} \\int_0^1 P_c(R) \\, dR',
    explanation:
      'The gold standard benchmark metric in autonomous object detection. Calculated as the area under the Precision-Recall curve averaged across all object categories. mAP@0.5 uses 50% IoU; mAP@0.5:0.95 averages across 10 IoU thresholds from 0.50 to 0.95.',
  },
];
