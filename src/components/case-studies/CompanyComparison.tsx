import React, { useState } from 'react';
import { GitCompare } from 'lucide-react';
import { COMPANY_COMPARISON_DATA } from '@/data/caseStudiesData';
import { CompanyId } from '@/types/caseStudies';

interface CompanyComparisonProps {
  onSelectCompany: (id: CompanyId) => void;
}

export const CompanyComparison: React.FC<CompanyComparisonProps> = ({ onSelectCompany }) => {
  const [highlightedCompany, setHighlightedCompany] = useState<CompanyId | 'all'>('all');

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <GitCompare size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Industry Comparison: Tesla vs. Waymo vs. NVIDIA
          </h4>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-text-muted hidden sm:inline">Highlight:</span>
          {(['all', 'tesla', 'waymo', 'nvidia'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setHighlightedCompany(c)}
              className={`px-2.5 py-1 rounded text-xs capitalize font-medium border transition-all ${
                highlightedCompany === c
                  ? 'bg-cyan text-surface-dark border-cyan font-bold shadow-[0_0_8px_rgba(0,217,255,0.3)]'
                  : 'bg-surface-dark border-border-subtle text-text-muted hover:text-text-primary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-border-subtle text-text-muted uppercase text-[10px] tracking-wider">
              <th className="py-3 px-3 w-1/4">Evaluation Dimension</th>
              <th
                onClick={() => onSelectCompany('tesla')}
                className={`py-3 px-3 w-1/4 cursor-pointer transition-colors ${
                  highlightedCompany === 'tesla' || highlightedCompany === 'all'
                    ? 'text-red-400 font-bold bg-red-500/5'
                    : 'text-text-muted opacity-50'
                }`}
              >
                Tesla (Vision-First)
              </th>
              <th
                onClick={() => onSelectCompany('waymo')}
                className={`py-3 px-3 w-1/4 cursor-pointer transition-colors ${
                  highlightedCompany === 'waymo' || highlightedCompany === 'all'
                    ? 'text-cyan font-bold bg-cyan/5'
                    : 'text-text-muted opacity-50'
                }`}
              >
                Waymo (Sensor Fusion)
              </th>
              <th
                onClick={() => onSelectCompany('nvidia')}
                className={`py-3 px-3 w-1/4 cursor-pointer transition-colors ${
                  highlightedCompany === 'nvidia' || highlightedCompany === 'all'
                    ? 'text-emerald-400 font-bold bg-emerald-500/5'
                    : 'text-text-muted opacity-50'
                }`}
              >
                NVIDIA (AI Platform)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle/50 text-text-secondary leading-relaxed">
            {COMPANY_COMPARISON_DATA.map((row, idx) => (
              <tr key={idx} className="hover:bg-surface-dark/40 transition-colors">
                <td className="py-3 px-3 font-semibold text-text-primary text-[11px]">
                  {row.dimension}
                </td>
                <td
                  className={`py-3 px-3 text-[11px] ${
                    highlightedCompany === 'tesla' || highlightedCompany === 'all'
                      ? 'bg-red-500/5 text-text-primary'
                      : 'opacity-40'
                  }`}
                >
                  {row.tesla}
                </td>
                <td
                  className={`py-3 px-3 text-[11px] ${
                    highlightedCompany === 'waymo' || highlightedCompany === 'all'
                      ? 'bg-cyan/5 text-text-primary'
                      : 'opacity-40'
                  }`}
                >
                  {row.waymo}
                </td>
                <td
                  className={`py-3 px-3 text-[11px] ${
                    highlightedCompany === 'nvidia' || highlightedCompany === 'all'
                      ? 'bg-emerald-500/5 text-text-primary'
                      : 'opacity-40'
                  }`}
                >
                  {row.nvidia}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
