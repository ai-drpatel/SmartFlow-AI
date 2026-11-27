import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { LabOverview } from '@/components/lab/LabOverview';
import { LabModuleNavigation } from '@/components/lab/LabModuleNavigation';
import { CNNExplorer } from '@/components/lab/CNNExplorer/CNNExplorer';
import { YOLOExplorer } from '@/components/lab/YOLOExplorer/YOLOExplorer';
import { DetectionFundamentals } from '@/components/lab/ObjectDetectionLab/DetectionFundamentals';
import { LaneDetectionLab } from '@/components/lab/LaneDetection/LaneDetectionLab';
import { PedestrianLab } from '@/components/lab/PedestrianRecognition/PedestrianLab';
import { TrafficSignLab } from '@/components/lab/TrafficSignRecognition/TrafficSignLab';
import { SensorFusionLab } from '@/components/lab/SensorFusion/SensorFusionLab';
import { TrainingLifecycle } from '@/components/lab/ModelTraining/TrainingLifecycle';
import { useLabStore } from '@/stores/labStore';

const DeepLearningLab: React.FC = () => {
  usePageTitle('Deep Learning Lab');
  const activeModuleId = useLabStore((s) => s.activeModuleId);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Deep Learning Laboratory"
        description="Explore how AI perceives, understands, and makes decisions in intelligent transportation systems."
        icon={FlaskConical}
      />

      {/* Lab Overview Dashboard (Connection status, progress, metrics) */}
      <LabOverview />

      {/* Curriculum Navigator Tabs */}
      <LabModuleNavigation />

      {/* Active Interactive Learning Module */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModuleId}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {activeModuleId === 'cnn-explorer' && <CNNExplorer />}
          {activeModuleId === 'yolo-pipeline' && <YOLOExplorer />}
          {activeModuleId === 'detection-fundamentals' && <DetectionFundamentals />}
          {activeModuleId === 'lane-detection' && <LaneDetectionLab />}
          {activeModuleId === 'pedestrian-recognition' && <PedestrianLab />}
          {activeModuleId === 'traffic-signs' && <TrafficSignLab />}
          {activeModuleId === 'sensor-fusion' && <SensorFusionLab />}
          {activeModuleId === 'training-lifecycle' && <TrainingLifecycle />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DeepLearningLab;
