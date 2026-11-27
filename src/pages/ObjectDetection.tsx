import React, { useState, useEffect } from 'react';
import { ScanSearch } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { useDetectionStore } from '@/stores/detectionStore';
import { DetectionToolbar } from '@/components/detection/DetectionToolbar';
import { SimulationDetectionViewport } from '@/components/detection/SimulationDetectionViewport';
import { ImageUploadWorkspace } from '@/components/detection/ImageUploadWorkspace';
import { DetectionMetricsGrid } from '@/components/detection/DetectionMetricsGrid';
import { ConfidenceDistributionPanel } from '@/components/detection/ConfidenceDistributionPanel';
import { ObjectDistributionChart } from '@/components/detection/ObjectDistributionChart';
import { DetectionTimelineChart } from '@/components/detection/DetectionTimelineChart';
import { DetectionEventStream } from '@/components/detection/DetectionEventStream';
import { YOLOPipeline } from '@/components/visualization/YOLOPipeline';
import { CNNFeatureVisualization } from '@/components/visualization/CNNFeatureVisualization';
import {
  DetectedObject,
  DetectionEvent,
  DetectionStats,
  DetectionTimelinePoint,
} from '@/types/detection';

const defaultStats: DetectionStats = {
  total: 0,
  byClass: {
    car: 0,
    bus: 0,
    truck: 0,
    motorcycle: 0,
    autorickshaw: 0,
    pedestrian: 0,
    bicycle: 0,
    traffic_light: 0,
    traffic_sign: 0,
  },
  vehiclesTotal: 0,
  pedestriansTotal: 0,
  infrastructureTotal: 0,
  avgConfidence: 0.94,
  minConfidence: 0.88,
  maxConfidence: 0.98,
};

const ObjectDetection: React.FC = () => {
  usePageTitle('Object Detection');

  const { mode, filterConfig } = useDetectionStore();

  const [activeDetections, setActiveDetections] = useState<DetectedObject[]>([]);
  const [stats, setStats] = useState<DetectionStats>(defaultStats);
  const [events, setEvents] = useState<DetectionEvent[]>([]);
  const [timeline, setTimeline] = useState<DetectionTimelinePoint[]>([]);

  // Update rolling timeline every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = `${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      setTimeline((prev) => {
        const next = [
          ...prev,
          {
            time: timeStr,
            total: stats.total,
            vehicles: stats.vehiclesTotal,
            pedestrians: stats.pedestriansTotal,
          },
        ];
        if (next.length > 20) next.shift(); // keep last 20 frames
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [stats]);

  const handleStatsUpdate = (newStats: DetectionStats) => {
    setStats(newStats);
  };

  const handleEventUpdate = (newEvent: DetectionEvent) => {
    setEvents((prev) => {
      const next = [newEvent, ...prev];
      if (next.length > 50) next.pop(); // cap at 50
      return next;
    });
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        title="AI Object Detection & Computer Vision"
        description="Real-time multi-class object detection and tracking perception pipeline powered by YOLO architecture principles."
        icon={ScanSearch}
      />

      {/* Interactive Detection Controls & Class Filter Toolbar */}
      <DetectionToolbar />

      {/* Main Detection Viewport Area */}
      {mode === 'simulation' ? (
        <SimulationDetectionViewport
          filterConfig={filterConfig}
          onStatsUpdate={handleStatsUpdate}
          onEventUpdate={handleEventUpdate}
          onDetectionsChange={setActiveDetections}
        />
      ) : (
        <ImageUploadWorkspace />
      )}

      {/* Live Detection KPI Grid */}
      <DetectionMetricsGrid stats={stats} />

      {/* Analytics Row: Confidence Distribution + Class Breakdown + Timeline Dynamics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ConfidenceDistributionPanel
          stats={stats}
          detections={activeDetections}
        />
        <ObjectDistributionChart stats={stats} />
        <DetectionTimelineChart timeline={timeline} />
      </div>

      {/* Detection Event Stream */}
      <DetectionEventStream events={events} />

      {/* Interactive YOLO Architecture Pipeline Visualization */}
      <YOLOPipeline />

      {/* Interactive CNN Feature Extraction & Activation Hierarchy Visualization */}
      <CNNFeatureVisualization />
    </div>
  );
};

export default ObjectDetection;
