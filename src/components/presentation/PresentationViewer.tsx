import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X,
  Play,
  Sparkles,
  Radio,
  Scan,
  Brain,
  Car,
} from 'lucide-react';
import { PRESENTATION_SLIDES } from '@/data/presentationData';
import { PresentationSlide } from '@/types/presentation';

export const PresentationViewer: React.FC = () => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const totalSlides = PRESENTATION_SLIDES.length;
  const slide: PresentationSlide = PRESENTATION_SLIDES[currentIdx];

  const handleNext = useCallback(() => {
    setCurrentIdx((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setCurrentIdx((prev) => Math.max(0, prev - 1));
  }, []);

  const handleExit = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    navigate('/');
  }, [navigate]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, handleExit]);

  const progressPercent = ((currentIdx + 1) / totalSlides) * 100;

  return (
    <div className="fixed inset-0 z-50 bg-[#060A12] text-text-primary flex flex-col justify-between overflow-hidden select-none font-sans">
      {/* Top Header Bar */}
      <header className="h-16 border-b border-border-subtle/80 px-6 flex items-center justify-between bg-surface-dark/90 backdrop-blur-md flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan/15 flex items-center justify-center text-cyan font-bold font-mono text-sm">
            AG
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-wide text-text-primary">
                SmartFlow AI
              </span>
              <span className="text-xs text-text-muted hidden sm:inline">•</span>
              <span className="text-xs text-cyan hidden sm:inline">Academic Defense Presentation</span>
            </div>
            <span className="text-[10px] text-text-muted font-mono block">
              Deep Learning Capstone — Part B
            </span>
          </div>
        </div>

        {/* Center: Slide indicator & Dropdown */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-card px-3 py-1 rounded-lg border border-border-subtle text-xs font-mono">
            <span className="text-cyan font-bold">Slide {slide.slideNumber}</span>
            <span className="text-text-muted">/</span>
            <span className="text-text-secondary">{totalSlides}</span>
          </div>

          <select
            value={currentIdx}
            onChange={(e) => setCurrentIdx(Number(e.target.value))}
            className="hidden md:block bg-surface-card text-xs text-text-secondary border border-border-subtle rounded-lg px-2 py-1 focus:outline-none focus:border-cyan"
          >
            {PRESENTATION_SLIDES.map((s, i) => (
              <option key={s.id} value={i}>
                {s.slideNumber}. {s.title}
              </option>
            ))}
          </select>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-surface-card hover:bg-surface-card-hover text-text-muted hover:text-text-primary transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button
            onClick={handleExit}
            className="px-3 py-1.5 rounded-lg bg-surface-card hover:bg-red-500/20 hover:text-red-400 text-text-muted border border-border-subtle transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <X size={14} />
            Exit (Esc)
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full bg-surface-dark h-1">
        <div
          className="bg-gradient-to-r from-primary via-cyan to-emerald-400 h-1 transition-all duration-300 shadow-[0_0_8px_rgba(0,217,255,0.6)]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main Slide Canvas */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col justify-center max-w-6xl w-full mx-auto">
        <div className="bg-glass-card border border-border-subtle rounded-3xl p-6 md:p-10 shadow-2xl space-y-6 relative overflow-hidden backdrop-blur-xl">
          {/* Slide decorative background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan/5 rounded-full blur-3xl pointer-events-none" />

          {/* Slide Header */}
          <div className="border-b border-border-subtle/80 pb-4">
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan font-bold">
                PART {slide.slideNumber} • {slide.category.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-text-muted bg-surface-card px-2.5 py-0.5 rounded-full border border-border-subtle">
                SmartFlow AI System
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-text-primary tracking-tight">
              {slide.title}
            </h2>
            {slide.subtitle && (
              <p className="text-sm md:text-base text-text-secondary mt-1">
                {slide.subtitle}
              </p>
            )}
          </div>

          {/* Key Takeaway Banner */}
          <div className="bg-cyan/10 border-l-4 border-cyan p-4 rounded-r-xl">
            <span className="text-[10px] uppercase tracking-wider font-bold text-cyan block">
              Core Technical Thesis
            </span>
            <p className="text-sm font-semibold text-text-primary mt-0.5">
              {slide.keyTakeaway}
            </p>
          </div>

          {/* Slide Body: Bullets & Technical Panel Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Bullet Points (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">
                Key Technical Concepts & Observations
              </h4>
              <div className="space-y-2.5">
                {slide.bulletPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-surface-dark/70 p-3 rounded-xl border border-border-subtle/60 text-xs md:text-sm text-text-secondary leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyan/15 text-cyan text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 font-mono">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Technical Specs & Diagram Preview (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {slide.technicalDetails && slide.technicalDetails.length > 0 && (
                <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle space-y-3">
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={13} className="text-cyan" />
                    Engineering Metrics & Architecture
                  </h4>
                  <div className="space-y-2">
                    {slide.technicalDetails.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-surface-card p-2.5 rounded-lg border border-border-subtle/50 flex items-center justify-between text-xs"
                      >
                        <span className="text-text-muted font-medium">{item.label}</span>
                        <span className="text-text-primary font-mono font-bold">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contextual Visual Mini-Widget based on diagramType */}
              <div className="bg-surface-dark rounded-xl p-4 border border-border-subtle text-xs space-y-2">
                <span className="text-[10px] font-mono text-cyan uppercase tracking-wider block">
                  Interactive Context
                </span>
                {slide.diagramType === 'simulation-demo' && (
                  <div className="space-y-2">
                    <p className="text-text-secondary text-xs">
                      Live 4-way intersection simulation engine active in background.
                    </p>
                    <button
                      onClick={() => navigate('/simulation')}
                      className="w-full py-2 bg-cyan/20 border border-cyan/40 text-cyan rounded-lg font-bold text-xs hover:bg-cyan/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Play size={12} fill="currentColor" />
                      Open Full Live Simulation Engine
                    </button>
                  </div>
                )}
                {slide.diagramType === 'yolo-grid' && (
                  <div className="space-y-2">
                    <p className="text-text-secondary text-xs">
                      Inspect single-shot bounding box regression and IoU suppression.
                    </p>
                    <button
                      onClick={() => navigate('/detection')}
                      className="w-full py-2 bg-purple-500/20 border border-purple-500/40 text-purple-300 rounded-lg font-bold text-xs hover:bg-purple-500/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Scan size={12} />
                      Inspect Object Detection Module
                    </button>
                  </div>
                )}
                {slide.diagramType === 'signal-timing' && (
                  <div className="space-y-2">
                    <p className="text-text-secondary text-xs">
                      Webster delay minimization and adaptive green splits live.
                    </p>
                    <button
                      onClick={() => navigate('/traffic')}
                      className="w-full py-2 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-lg font-bold text-xs hover:bg-emerald-500/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Brain size={12} />
                      Inspect Traffic Intelligence
                    </button>
                  </div>
                )}
                {slide.diagramType === 'av-stack' && (
                  <div className="space-y-2">
                    <p className="text-text-secondary text-xs">
                      6-stage autonomous driving stack with MPC control.
                    </p>
                    <button
                      onClick={() => navigate('/autonomous')}
                      className="w-full py-2 bg-primary/20 border border-primary/40 text-primary-light rounded-lg font-bold text-xs hover:bg-primary/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Car size={12} />
                      Inspect Autonomous Vehicle
                    </button>
                  </div>
                )}
                {slide.diagramType === 'case-study' && (
                  <div className="space-y-2">
                    <p className="text-text-secondary text-xs">
                      Direct industry comparison: Tesla vs. Waymo vs. NVIDIA.
                    </p>
                    <button
                      onClick={() => navigate('/case-studies')}
                      className="w-full py-2 bg-cyan/20 border border-cyan/40 text-cyan rounded-lg font-bold text-xs hover:bg-cyan/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Radio size={12} />
                      Inspect Industry Case Studies
                    </button>
                  </div>
                )}
                {(!slide.diagramType || slide.diagramType === 'architecture' || slide.diagramType === 'cnn-pipeline' || slide.diagramType === 'qa') && (
                  <div className="p-3 bg-surface-card rounded-lg text-text-muted text-[11px] leading-relaxed">
                    Module state synchronized with global Zustand telemetry stores.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Slide Footer Note */}
          {slide.footerNote && (
            <div className="border-t border-border-subtle/60 pt-3 flex items-center justify-between text-xs text-text-muted font-mono">
              <span>{slide.footerNote}</span>
              <span className="text-cyan">SmartFlow AI • 2026</span>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation Toolbar */}
      <footer className="h-16 border-t border-border-subtle/80 px-6 flex items-center justify-between bg-surface-dark/90 backdrop-blur-md flex-shrink-0 z-10">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            currentIdx === 0
              ? 'opacity-40 cursor-not-allowed text-text-muted bg-surface-card'
              : 'bg-surface-card text-text-primary hover:bg-surface-card-hover border border-border-subtle shadow-md'
          }`}
        >
          <ChevronLeft size={16} />
          Previous Slide (←)
        </button>

        {/* Thumbnail Dots */}
        <div className="hidden sm:flex items-center gap-1.5">
          {PRESENTATION_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === currentIdx
                  ? 'bg-cyan w-6 shadow-[0_0_8px_rgba(0,217,255,0.8)]'
                  : 'bg-surface-card hover:bg-border-subtle'
              }`}
              title={`Jump to Slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentIdx === totalSlides - 1}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            currentIdx === totalSlides - 1
              ? 'opacity-40 cursor-not-allowed text-text-muted bg-surface-card'
              : 'bg-cyan text-surface-dark font-black hover:bg-cyan/90 shadow-[0_0_12px_rgba(0,217,255,0.3)]'
          }`}
        >
          Next Slide (→)
          <ChevronRight size={16} />
        </button>
      </footer>
    </div>
  );
};
