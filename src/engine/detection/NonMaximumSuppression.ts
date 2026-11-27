import { BoundingBox, DetectedObject } from '@/types/detection';

/**
 * Calculates Intersection over Union (IoU) between two bounding boxes.
 */
export function calculateIoU(a: BoundingBox, b: BoundingBox): number {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.w, b.x + b.w);
  const y2 = Math.min(a.y + a.h, b.y + b.h);

  const intersectionWidth = Math.max(0, x2 - x1);
  const intersectionHeight = Math.max(0, y2 - y1);
  const intersectionArea = intersectionWidth * intersectionHeight;

  const areaA = a.w * a.h;
  const areaB = b.w * b.h;
  const unionArea = areaA + areaB - intersectionArea;

  if (unionArea <= 0) return 0;
  return intersectionArea / unionArea;
}

/**
 * Non-Maximum Suppression (NMS)
 * Filters redundant overlapping candidate detections based on IoU threshold.
 */
export function applyNMS(
  detections: DetectedObject[],
  iouThreshold: number = 0.45
): DetectedObject[] {
  if (detections.length <= 1) return detections;

  // Group by class to suppress within class
  const classGroups = new Map<string, DetectedObject[]>();
  for (const det of detections) {
    if (!classGroups.has(det.class)) {
      classGroups.set(det.class, []);
    }
    classGroups.get(det.class)!.push(det);
  }

  const keptDetections: DetectedObject[] = [];

  for (const [_, group] of classGroups.entries()) {
    // Sort descending by confidence score
    group.sort((a, b) => b.confidence - a.confidence);

    const active = [...group];

    while (active.length > 0) {
      const best = active.shift()!;
      keptDetections.push(best);

      // Remove overlapping boxes exceeding IoU threshold
      for (let i = active.length - 1; i >= 0; i--) {
        const iou = calculateIoU(best.bbox, active[i].bbox);
        if (iou >= iouThreshold) {
          active.splice(i, 1);
        }
      }
    }
  }

  return keptDetections;
}
