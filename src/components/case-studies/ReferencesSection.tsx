import React from 'react';
import {
  BookMarked,
  ExternalLink,
} from 'lucide-react';
import { REFERENCES_LIST } from '@/data/caseStudiesData';

export const ReferencesSection: React.FC = () => {
  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <BookMarked size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Primary Research Sources & Industry Technical References
          </h4>
        </div>
        <span className="text-xs font-mono text-text-muted">
          Verified Peer-Reviewed & Official Docs
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {REFERENCES_LIST.map((ref) => (
          <div
            key={ref.id}
            className="bg-surface-dark p-3.5 rounded-xl border border-border-subtle flex flex-col justify-between space-y-2"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-cyan bg-cyan/10 px-2 py-0.5 rounded border border-cyan/20 font-mono">
                  {ref.type} ({ref.year})
                </span>
                <span className="text-xs text-text-muted">{ref.organization}</span>
              </div>
              <h5 className="text-xs font-bold text-text-primary mt-1">{ref.title}</h5>
              <p className="text-[11px] text-text-secondary leading-relaxed">{ref.description}</p>
            </div>

            <div className="pt-2 border-t border-border-subtle/50">
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cyan hover:text-cyan-300 font-medium transition-colors"
              >
                <span>Read Official Documentation</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
