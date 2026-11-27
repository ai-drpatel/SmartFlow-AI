import React from 'react';
import {
  BookOpen,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { CompanyId } from '@/types/caseStudies';

interface CaseStudiesOverviewProps {
  onSelectCompany: (id: CompanyId) => void;
  activeCompanyId: CompanyId;
}

export const CaseStudiesOverview: React.FC<CaseStudiesOverviewProps> = ({
  onSelectCompany,
  activeCompanyId,
}) => {
  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-6">
      {/* Top Banner Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 text-primary shadow-[0_0_15px_rgba(71,112,254,0.2)]">
            <BookOpen size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                Real-World Applications & Industry Case Studies
              </h2>
              <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/25">
                Industry Research
              </span>
            </div>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Discover how leading technology companies and municipal authorities apply Deep Learning, Computer Vision, and sensor architectures to urban mobility.
            </p>
          </div>
        </div>

        {/* Academic Neutrality Disclaimer Badge */}
        <div className="flex items-center gap-2 bg-surface-dark px-3 py-1.5 rounded-xl border border-border-subtle text-xs text-text-muted">
          <Shield size={14} className="text-cyan flex-shrink-0" />
          <span>Independent academic educational review — No commercial affiliation.</span>
        </div>
      </div>

      {/* 3 Prominent Company Showcase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tesla Card */}
        <div
          onClick={() => onSelectCompany('tesla')}
          className={`group p-5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeCompanyId === 'tesla'
              ? 'bg-red-500/10 border-red-500 text-text-primary shadow-[0_0_20px_rgba(239,68,68,0.2)] ring-1 ring-red-500/50'
              : 'bg-surface-dark/70 border-border-subtle hover:border-red-500/40 hover:bg-surface-dark'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-black text-sm">
                  T
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Tesla</h3>
                  <span className="text-[10px] text-red-400 font-semibold uppercase tracking-wider">
                    Vision-Centric ADAS
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card text-text-muted border border-border-subtle">
                SAE Level 2
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              Pioneering consumer driver assistance through 8 surround cameras, occupancy voxel neural networks, custom FSD silicon, and large-scale customer fleet learning.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-border-subtle/50 flex items-center justify-between text-xs font-semibold text-red-400 group-hover:text-red-300">
            <span>Explore Tesla Case Study</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Waymo Card */}
        <div
          onClick={() => onSelectCompany('waymo')}
          className={`group p-5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeCompanyId === 'waymo'
              ? 'bg-cyan/10 border-cyan text-text-primary shadow-[0_0_20px_rgba(0,217,255,0.2)] ring-1 ring-cyan/50'
              : 'bg-surface-dark/70 border-border-subtle hover:border-cyan/40 hover:bg-surface-dark'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan/20 text-cyan flex items-center justify-center font-black text-sm">
                  W
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">Waymo</h3>
                  <span className="text-[10px] text-cyan font-semibold uppercase tracking-wider">
                    Commercial Robotaxis
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card text-text-muted border border-border-subtle">
                SAE Level 4
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              Operating commercial driverless ride-hailing services using redundant multi-modal sensor suites combining 360° high-density LiDAR, imaging radar, and HDR cameras.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-border-subtle/50 flex items-center justify-between text-xs font-semibold text-cyan group-hover:text-cyan-300">
            <span>Explore Waymo Case Study</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* NVIDIA Card */}
        <div
          onClick={() => onSelectCompany('nvidia')}
          className={`group p-5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeCompanyId === 'nvidia'
              ? 'bg-emerald-500/10 border-emerald-500 text-text-primary shadow-[0_0_20px_rgba(34,197,94,0.2)] ring-1 ring-emerald-500/50'
              : 'bg-surface-dark/70 border-border-subtle hover:border-emerald-500/40 hover:bg-surface-dark'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-sm">
                  NV
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">NVIDIA</h3>
                  <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
                    Computing & Digital Twins
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-card text-text-muted border border-border-subtle">
                Tier-1 Platform
              </span>
            </div>

            <p className="text-xs text-text-secondary leading-relaxed">
              Providing accelerated automotive silicon (DRIVE Thor/Orin), DriveWorks SDKs, and NVIDIA Omniverse photorealistic digital twin simulation for global automakers.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-border-subtle/50 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
            <span>Explore NVIDIA Case Study</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </div>
  );
};
