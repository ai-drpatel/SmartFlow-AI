import React, { useState } from 'react';
import { usePageTitle } from '@/hooks/usePageTitle';
import PageHeader from '@/components/PageHeader';
import { BookOpen } from 'lucide-react';
import { CompanyId } from '@/types/caseStudies';

import { CaseStudiesOverview } from '@/components/case-studies/CaseStudiesOverview';
import { TeslaCaseStudy } from '@/components/case-studies/TeslaCaseStudy';
import { WaymoCaseStudy } from '@/components/case-studies/WaymoCaseStudy';
import { NvidiaCaseStudy } from '@/components/case-studies/NvidiaCaseStudy';
import { CompanyComparison } from '@/components/case-studies/CompanyComparison';
import { SmartCityCaseStudy } from '@/components/case-studies/SmartCityCaseStudy';
import { ArchitectureComparison } from '@/components/case-studies/ArchitectureComparison';
import { BenefitsChallenges } from '@/components/case-studies/BenefitsChallenges';
import { CaseStudyQuiz } from '@/components/case-studies/CaseStudyQuiz';
import { ReferencesSection } from '@/components/case-studies/ReferencesSection';

const CaseStudies: React.FC = () => {
  usePageTitle('Case Studies');
  const [selectedCompanyId, setSelectedCompanyId] = useState<CompanyId>('tesla');

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title="Real-World Applications"
        description="Discover how leading technology companies are using AI and Deep Learning to transform transportation."
        icon={BookOpen}
      />

      {/* Case Studies Top Overview with 3 Company Cards */}
      <CaseStudiesOverview
        onSelectCompany={(id) => setSelectedCompanyId(id)}
        activeCompanyId={selectedCompanyId}
      />

      {/* Dedicated Interactive Company Deep-Dives */}
      <div id="company-deep-dive" className="space-y-6">
        {selectedCompanyId === 'tesla' && <TeslaCaseStudy />}
        {selectedCompanyId === 'waymo' && <WaymoCaseStudy />}
        {selectedCompanyId === 'nvidia' && <NvidiaCaseStudy />}
      </div>

      {/* Cross-Company Evaluation Matrix (8 Dimensions) */}
      <CompanyComparison onSelectCompany={(id) => setSelectedCompanyId(id)} />

      {/* Smart City Traffic Management Live Case Study */}
      <SmartCityCaseStudy />

      {/* Systems Architecture Comparison (AV vs. Smart City ITS) */}
      <ArchitectureComparison />

      {/* Societal Benefits & Technical Challenges */}
      <BenefitsChallenges />

      {/* Interactive University Knowledge Check (9-Question Quiz) */}
      <CaseStudyQuiz />

      {/* Primary Technical Documentation References */}
      <ReferencesSection />
    </div>
  );
};

export default CaseStudies;
