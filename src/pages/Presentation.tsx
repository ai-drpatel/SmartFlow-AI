import React from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PresentationViewer } from '@/components/presentation/PresentationViewer';

const Presentation: React.FC = () => {
  usePageTitle('Presentation Mode — SmartFlow AI');

  return <PresentationViewer />;
};

export default Presentation;
