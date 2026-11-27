import React, { useState, useRef, useEffect } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Cpu,
  CheckCircle2,
  AlertCircle,
  Table,
} from 'lucide-react';
import { useDetectionStore } from '@/stores/detectionStore';
import {
  ImageInferenceEngine,
  InferenceResult,
} from '@/engine/detection/ImageInferenceEngine';
import { DetectionOverlayCanvas } from '@/components/detection/DetectionOverlayCanvas';
import { getClassColor } from '@/utils/detectionColors';

// 4 realistic SVG-based traffic test images encoded as Data URLs
const SAMPLE_TRAFFIC_IMAGES = [
  {
    id: 'sample-intersection',
    name: 'Urban Intersection',
    desc: 'Dense 4-way crossing with mixed vehicles and signals',
    url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="%231e293b"/><rect x="0" y="160" width="640" height="160" fill="%230f172a"/><rect x="240" y="0" width="160" height="480" fill="%230f172a"/><rect x="290" y="180" width="40" height="60" rx="6" fill="%2300D9FF"/><rect x="350" y="240" width="45" height="80" rx="8" fill="%233B82F6"/><rect x="180" y="190" width="30" height="40" rx="4" fill="%23FB923C"/><rect x="120" y="210" width="20" height="35" rx="3" fill="%23FACC15"/><circle cx="210" cy="140" r="8" fill="%2322C55E"/><circle cx="430" cy="340" r="8" fill="%2322C55E"/><rect x="410" y="120" width="14" height="35" fill="%23EF4444"/><text x="20" y="40" fill="%2394a3b8" font-size="16" font-family="sans-serif">Sample 1: Urban Intersection (Synthetic Benchmark)</text></svg>',
  },
  {
    id: 'sample-highway',
    name: 'Multi-Lane Highway',
    desc: 'High-speed highway corridor with freight trucks & sedans',
    url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="%23182438"/><rect x="40" y="0" width="560" height="480" fill="%230b111e"/><line x1="220" y1="0" x2="220" y2="480" stroke="%23cbd5e1" stroke-dasharray="15,15" stroke-width="2"/><line x1="400" y1="0" x2="400" y2="480" stroke="%23cbd5e1" stroke-dasharray="15,15" stroke-width="2"/><rect x="100" y="140" width="55" height="110" rx="6" fill="%23A855F7"/><rect x="260" y="220" width="45" height="75" rx="6" fill="%2300D9FF"/><rect x="460" y="80" width="50" height="80" rx="6" fill="%233B82F6"/><rect x="270" y="60" width="25" height="45" rx="4" fill="%23FACC15"/><text x="20" y="40" fill="%2394a3b8" font-size="16" font-family="sans-serif">Sample 2: Highway Corridor</text></svg>',
  },
  {
    id: 'sample-mumbai',
    name: 'Mumbai City Street',
    desc: 'Indian urban corridor with auto-rickshaws, bikes & pedestrians',
    url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="%23223046"/><rect x="0" y="100" width="640" height="300" fill="%23121a29"/><rect x="120" y="180" width="36" height="50" rx="5" fill="%23FB923C"/><rect x="220" y="160" width="36" height="50" rx="5" fill="%23FB923C"/><rect x="320" y="210" width="22" height="40" rx="3" fill="%23FACC15"/><rect x="420" y="150" width="45" height="75" rx="6" fill="%2300D9FF"/><circle cx="530" cy="120" r="9" fill="%2322C55E"/><circle cx="560" cy="130" r="9" fill="%2322C55E"/><text x="20" y="40" fill="%2394a3b8" font-size="16" font-family="sans-serif">Sample 3: Mumbai Street Flow (LHT / 3-Wheelers)</text></svg>',
  },
  {
    id: 'sample-pedestrian',
    name: 'Pedestrian Crosswalk',
    desc: 'Active crosswalk with pedestrians, bicycles and waiting cars',
    url: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="%231a2332"/><rect x="0" y="120" width="640" height="240" fill="%230f172a"/><g fill="%23ffffff" opacity="0.8"><rect x="260" y="120" width="16" height="240"/><rect x="290" y="120" width="16" height="240"/><rect x="320" y="120" width="16" height="240"/><rect x="350" y="120" width="16" height="240"/></g><circle cx="280" cy="180" r="10" fill="%2322C55E"/><circle cx="330" cy="240" r="10" fill="%2322C55E"/><circle cx="340" cy="160" r="10" fill="%23EC4899"/><rect x="140" y="190" width="50" height="80" rx="6" fill="%2300D9FF"/><text x="20" y="40" fill="%2394a3b8" font-size="16" font-family="sans-serif">Sample 4: Pedestrian Zebra Crosswalk</text></svg>',
  },
];

export const ImageUploadWorkspace: React.FC = () => {
  const { filterConfig } = useDetectionStore();

  const [currentImageSrc, setCurrentImageSrc] = useState<string>(SAMPLE_TRAFFIC_IMAGES[0].url);
  const [inferenceResult, setInferenceResult] = useState<InferenceResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [displaySize, setDisplaySize] = useState({ width: 640, height: 480 });

  // Run inference whenever the image or filters change
  useEffect(() => {
    const img = imageRef.current;
    if (!img) return;

    const processImage = () => {
      setIsProcessing(true);
      setErrorMsg(null);

      // Measure container size
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const w = Math.round(rect.width) || 640;
        const h = Math.round((w / (img.naturalWidth || 640)) * (img.naturalHeight || 480)) || 480;
        setDisplaySize({ width: w, height: h });
      }

      ImageInferenceEngine.runInference(img, filterConfig)
        .then((result) => {
          setInferenceResult(result);
          setIsProcessing(false);
        })
        .catch((err) => {
          setErrorMsg(err.message || 'Inference execution failed');
          setIsProcessing(false);
        });
    };

    if (img.complete) {
      processImage();
    } else {
      img.onload = processImage;
    }
  }, [currentImageSrc, filterConfig]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate image format
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Unsupported image format. Please upload JPG, PNG, or WEBP.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setCurrentImageSrc(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      {/* Sample Image Quick Selector & Upload Input */}
      <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
            <ImageIcon size={16} className="text-primary" /> Test Images & Image Upload
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Select a sample benchmark scene or upload your own road traffic photo (JPG, PNG, WEBP).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Benchmark Samples */}
          {SAMPLE_TRAFFIC_IMAGES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => setCurrentImageSrc(sample.url)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                currentImageSrc === sample.url
                  ? 'bg-primary/20 text-primary-light border-primary/50 shadow-sm'
                  : 'bg-surface-dark hover:bg-surface-card text-text-secondary border-border-subtle'
              }`}
            >
              {sample.name}
            </button>
          ))}

          {/* File Upload Button */}
          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan/15 hover:bg-cyan/25 text-cyan border border-cyan/40 cursor-pointer transition-colors shadow-sm">
            <Upload size={14} /> Upload Image
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Main Image Workspace Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Image Viewport with YOLO Bounding Boxes */}
        <div className="lg:col-span-2 space-y-3">
          <div
            ref={containerRef}
            className="relative w-full rounded-2xl overflow-hidden border border-border-subtle bg-[#0a101d] shadow-2xl flex items-center justify-center min-h-[380px]"
          >
            {/* Base Image */}
            <img
              ref={imageRef}
              src={currentImageSrc}
              alt="Detection workspace"
              className="w-full h-auto block select-none pointer-events-none"
            />

            {/* Bounding Box Overlay Layer */}
            {inferenceResult && (
              <DetectionOverlayCanvas
                detections={inferenceResult.detections}
                filterConfig={filterConfig}
                width={displaySize.width}
                height={displaySize.height}
              />
            )}

            {/* Corner Tech Accents */}
            <div className="hud-corner-tl m-2 pointer-events-none" />
            <div className="hud-corner-tr m-2 pointer-events-none" />
            <div className="hud-corner-bl m-2 pointer-events-none" />
            <div className="hud-corner-br m-2 pointer-events-none" />

            {/* Inference Badge */}
            <div className="absolute top-3 left-3 bg-surface-card/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border-subtle flex items-center gap-2 text-xs">
              <Cpu size={14} className="text-primary-light" />
              <span className="font-semibold text-text-primary">
                Edge Vision Pipeline (640×640)
              </span>
              <span className="text-[10px] bg-primary/20 text-primary-light px-1.5 py-0.5 rounded font-mono">
                {inferenceResult ? `${inferenceResult.inferenceTimeMs}ms` : 'Ready'}
              </span>
            </div>

            {/* Loading Indicator */}
            {isProcessing && (
              <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center">
                <div className="flex items-center gap-3 bg-surface-card px-4 py-2 rounded-xl border border-border-subtle shadow-xl text-sm">
                  <div className="w-4 h-4 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
                  <span>Decoding Anchors & Running NMS...</span>
                </div>
              </div>
            )}
          </div>

          {/* Performance & Latency Breakdown Bar */}
          {inferenceResult && (
            <div className="bg-glass-card rounded-xl p-3 border border-border-subtle flex flex-wrap items-center justify-between text-xs gap-3">
              <div className="flex items-center gap-4 text-text-secondary">
                <span>
                  Preprocess: <b className="font-mono text-text-primary">{inferenceResult.preprocessTimeMs}ms</b>
                </span>
                <span>
                  Inference: <b className="font-mono text-text-primary">{inferenceResult.inferenceTimeMs}ms</b>
                </span>
                <span>
                  NMS: <b className="font-mono text-text-primary">{inferenceResult.nmsTimeMs}ms</b>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-text-muted">
                  Candidates: <span className="font-mono text-text-secondary">{inferenceResult.rawBoxesCount}</span>
                </span>
                <span className="text-text-muted">
                  Kept: <span className="font-mono font-bold text-cyan">{inferenceResult.filteredBoxesCount}</span>
                </span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2">
              <AlertCircle size={15} />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Right Col: Detected Objects Inspector Table */}
        <div className="bg-glass-card rounded-2xl p-4 border border-border-subtle flex flex-col h-[460px]">
          <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70 flex-shrink-0">
            <div className="flex items-center gap-2">
              <Table size={16} className="text-cyan" />
              <h4 className="text-sm font-semibold text-text-primary">Detected Objects</h4>
            </div>
            <span className="text-xs font-mono text-cyan">
              {inferenceResult?.detections.length || 0} objects
            </span>
          </div>

          <div className="flex-1 overflow-y-auto mt-3 space-y-2 pr-1">
            {!inferenceResult || inferenceResult.detections.length === 0 ? (
              <div className="text-xs text-text-muted text-center py-16">
                No objects detected with current confidence and filter settings.
              </div>
            ) : (
              inferenceResult.detections.map((det) => {
                const color = getClassColor(det.class);

                return (
                  <div
                    key={det.id}
                    className="p-2.5 rounded-xl bg-surface-dark/70 hover:bg-surface-card border border-border-subtle/70 transition-colors text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: color.stroke }}
                        />
                        <span className="font-bold text-text-primary">{det.label}</span>
                        <span className="font-mono text-[10px] text-text-muted">{det.id}</span>
                      </div>

                      <span className="font-mono font-semibold text-cyan">
                        {(det.confidence * 100).toFixed(0)}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-text-muted font-mono">
                      <span>
                        Box: [{det.bbox.x}, {det.bbox.y}, {det.bbox.w}, {det.bbox.h}]
                      </span>
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 size={11} /> NMS Kept
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
