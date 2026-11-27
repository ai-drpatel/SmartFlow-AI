export type CompanyId = 'tesla' | 'waymo' | 'nvidia';

export interface CompanyCaseStudy {
  id: CompanyId;
  name: string;
  tagline: string;
  shortDescription: string;
  primaryFocus: string;
  applicationArea: string;
  autonomyLevelDescription: string;
  brandColor: string;
  accentColor: string;
  keyTechnologies: string[];
  systemArchitecture: {
    title: string;
    description: string;
    layers: { name: string; detail: string; tech: string }[];
  };
  hardwarePlatform: {
    computeUnit: string;
    sensorSuite: string;
    powerAndPerformance: string;
  };
  educationalTakeaway: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
}

export interface CompanyComparisonDimension {
  dimension: string;
  tesla: string;
  waymo: string;
  nvidia: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
}

export interface ArchitectureStage {
  id: string;
  name: string;
  category: 'perception' | 'cognition' | 'planning' | 'actuation' | 'infrastructure';
  aiMethod: 'Deep Learning' | 'Classical Heuristic' | 'Hybrid (DL + Rules)' | 'Digital Twin / Physics Engine';
  description: string;
  avContext: string;
  trafficContext: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  category: 'Technical' | 'Environmental' | 'Societal & Regulatory';
  description: string;
  whyItMatters: string;
  transportationExample: string;
  potentialMitigation: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  impactArea: 'Safety' | 'Efficiency' | 'Accessibility' | 'Urban Planning';
  realWorldEvidence: string;
}

export interface ReferenceItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  type: 'Technical Report' | 'Documentation' | 'Whitepaper' | 'Safety Report' | 'Standard';
  description: string;
  url: string;
}
