import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Overview from '@/pages/Overview';
import LiveSimulation from '@/pages/LiveSimulation';
import ObjectDetection from '@/pages/ObjectDetection';
import TrafficIntelligence from '@/pages/TrafficIntelligence';
import DeepLearningLab from '@/pages/DeepLearningLab';
import AutonomousVehicles from '@/pages/AutonomousVehicles';
import CaseStudies from '@/pages/CaseStudies';
import ProjectInfo from '@/pages/ProjectInfo';
import Presentation from '@/pages/Presentation';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/presentation" element={<Presentation />} />
        <Route element={<MainLayout />}>
          <Route index element={<Overview />} />
          <Route path="/simulation" element={<LiveSimulation />} />
          <Route path="/detection" element={<ObjectDetection />} />
          <Route path="/traffic" element={<TrafficIntelligence />} />
          <Route path="/deep-learning" element={<DeepLearningLab />} />
          <Route path="/autonomous" element={<AutonomousVehicles />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/project-info" element={<ProjectInfo />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
