import React, { useState } from 'react';
import {
  Octagon,
  Info,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { TRAFFIC_SIGNS_LIST } from '@/data/lab/trafficSignData';
import { TrafficSignItem } from '@/types/lab';

export const TrafficSignLab: React.FC = () => {
  const [selectedSignId, setSelectedSignId] = useState<string>('sign-stop');

  const selectedSign: TrafficSignItem =
    TRAFFIC_SIGNS_LIST.find((s) => s.id === selectedSignId) || TRAFFIC_SIGNS_LIST[0];

  return (
    <div className="space-y-6">
      {/* Title Card */}
      <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse shadow-[0_0_8px_#a855f7]" />
              <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                Module 06 — Sign Classification & GTSRB
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-text-primary mt-1">
              Traffic Sign Recognition & Classification Lab
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Explore the two-stage process distinguishing full-frame Object Detection from localized Deep CNN Sign Classification.
            </p>
          </div>

          <Link
            to="/detection"
            className="px-3.5 py-1.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-medium flex items-center gap-1.5 transition-all self-start md:self-auto"
          >
            <span>Inspect Perception Feed</span>
            <ExternalLink size={13} />
          </Link>
        </div>

        {/* 6-Stage Conceptual Recognition Pipeline Flow */}
        <div className="mt-6 pt-5 border-t border-border-subtle/70">
          <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Two-Stage Perception Pipeline: Detection → Cropping → CNN Classification
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              { step: 1, name: 'Camera Frame', detail: '1080p Full View' },
              { step: 2, name: 'Sign Detection', detail: 'YOLO Locates BBox' },
              { step: 3, name: 'Sign Crop', detail: 'Isolate 32×32 Patch' },
              { step: 4, name: 'Preprocessing', detail: 'Histogram Equalization' },
              { step: 5, name: 'Deep CNN', detail: 'LeNet / ResNet-18' },
              { step: 6, name: 'Predicted Class', detail: 'Softmax Probability' },
            ].map((p, idx) => (
              <div
                key={idx}
                className="bg-surface-dark p-2.5 rounded-xl border border-border-subtle flex flex-col justify-between h-18 text-center"
              >
                <div className="text-[10px] font-bold text-purple-400 uppercase">
                  Step 0{p.step}
                </div>
                <div className="text-xs font-bold text-text-primary">{p.name}</div>
                <div className="text-[10px] text-text-muted">{p.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Grid & Sign Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Sign Catalog Grid (7 cols) */}
        <div className="lg:col-span-7 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Octagon size={18} className="text-purple-400" />
              <h4 className="text-base font-bold text-text-primary">
                Interactive Traffic Sign Catalog
              </h4>
            </div>
            <span className="text-xs text-text-muted">
              Select sign to simulate CNN inference
            </span>
          </div>

          {/* Interactive Sign Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {TRAFFIC_SIGNS_LIST.map((sign) => {
              const isSelected = sign.id === selectedSignId;
              return (
                <button
                  key={sign.id}
                  onClick={() => setSelectedSignId(sign.id)}
                  className={`p-3 rounded-xl border text-center transition-all duration-200 flex flex-col items-center justify-between h-32 ${
                    isSelected
                      ? 'bg-purple-500/15 border-purple-400 text-text-primary shadow-[0_0_15px_rgba(168,85,247,0.25)] ring-1 ring-purple-400/50'
                      : 'bg-surface-dark/70 border-border-subtle text-text-secondary hover:border-purple-400/40 hover:text-text-primary'
                  }`}
                >
                  {/* Category Pill */}
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      sign.category === 'Regulatory'
                        ? 'bg-red-500/20 text-red-400'
                        : sign.category === 'Warning'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {sign.category}
                  </span>

                  {/* Visual Sign Icon / Shape */}
                  <div className="my-1.5 flex items-center justify-center">
                    {sign.shape === 'Octagon' && (
                      <div className="w-10 h-10 bg-red-600 rounded-sm flex items-center justify-center text-[10px] font-black text-white border-2 border-white shadow">
                        STOP
                      </div>
                    )}
                    {sign.shape === 'Circle' && sign.id === 'sign-speed-50' && (
                      <div className="w-10 h-10 rounded-full border-4 border-red-600 bg-white flex items-center justify-center text-xs font-black text-black shadow">
                        50
                      </div>
                    )}
                    {sign.shape === 'Circle' && sign.id === 'sign-no-entry' && (
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center shadow">
                        <div className="w-6 h-1.5 bg-white rounded" />
                      </div>
                    )}
                    {sign.shape === 'Circle' && sign.category === 'Mandatory' && (
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-base font-bold shadow">
                        {sign.id === 'sign-turn-left' ? '←' : '→'}
                      </div>
                    )}
                    {sign.shape === 'Triangle' && (
                      <div className="w-10 h-10 flex items-center justify-center text-amber-400 text-lg font-bold">
                        ▲
                      </div>
                    )}
                  </div>

                  {/* Sign Name */}
                  <div className="text-xs font-semibold truncate w-full">
                    {sign.name.split('(')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Localization vs Classification Explanatory Callout */}
          <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <span className="font-bold text-cyan uppercase text-[10px] tracking-wider block">
                Object Detection (Where is it?)
              </span>
              <p className="text-text-secondary text-[11px] leading-relaxed">
                Scans full camera frame ($1920\times1080$), outputs bounding box $[x, y, w, h]$ locating the sign regardless of background clutter.
              </p>
            </div>
            <div className="space-y-1">
              <span className="font-bold text-purple-400 uppercase text-[10px] tracking-wider block">
                Image Classification (What is it?)
              </span>
              <p className="text-text-secondary text-[11px] leading-relaxed">
                Takes cropped $32\times32$ sign patch, passes through classifier CNN, and yields Softmax distribution across 43 GTSRB classes.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Selected Sign Detail & Softmax Probabilities (5 cols) */}
        <div className="lg:col-span-5 bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
            <div className="flex items-center gap-2">
              <Info size={16} className="text-purple-400" />
              <h4 className="text-base font-bold text-text-primary">
                Classifier Inference Breakdown
              </h4>
            </div>
            <span className="text-xs font-mono text-purple-400">Softmax Head</span>
          </div>

          {/* Sign Details Header */}
          <div className="bg-surface-dark rounded-xl p-4 border border-purple-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300 uppercase">
                {selectedSign.category} Sign
              </span>
              <span className="text-[11px] text-text-muted font-mono">
                {selectedSign.datasetFrequency}
              </span>
            </div>
            <div className="text-base font-bold text-text-primary">{selectedSign.name}</div>
            <p className="text-xs text-text-secondary leading-relaxed">{selectedSign.meaning}</p>
          </div>

          {/* Autonomous Vehicle Action Rule */}
          <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-1">
            <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
              Autonomous Vehicle Driving Action Rule
            </div>
            <p className="text-xs font-medium text-emerald-300 leading-relaxed">
              {selectedSign.avAction}
            </p>
          </div>

          {/* Simulated Softmax Probabilities */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider">
              Predicted Softmax Probabilities ($P(c)$)
            </div>

            <div className="space-y-2">
              {selectedSign.simulatedPredictions.map((pred, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={idx === 0 ? 'text-text-primary font-bold' : 'text-text-muted'}>
                      {pred.label}
                    </span>
                    <span className={idx === 0 ? 'text-purple-400 font-bold' : 'text-text-muted'}>
                      {(pred.probability * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-dark h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        idx === 0 ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.4)]' : 'bg-surface-card'
                      }`}
                      style={{ width: `${pred.probability * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="text-[11px] text-text-muted italic flex items-center gap-1.5 pt-2 border-t border-border-subtle/60">
            <Sparkles size={12} className="text-purple-400 flex-shrink-0" />
            <span>Illustrative educational probabilities modeling German Traffic Sign Recognition Benchmark (GTSRB).</span>
          </div>
        </div>
      </div>
    </div>
  );
};
