import React from 'react';
import { Activity, PlusCircle, MinusCircle, RefreshCw } from 'lucide-react';
import { DetectionEvent } from '@/types/detection';
import { getClassColor } from '@/utils/detectionColors';

interface DetectionEventStreamProps {
  events: DetectionEvent[];
}

export const DetectionEventStream: React.FC<DetectionEventStreamProps> = ({ events }) => {
  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-glass-card rounded-2xl p-4 md:p-5 border border-border-subtle shadow-xl flex flex-col h-[340px]">
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle/70 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-cyan" />
          <h4 className="text-sm font-semibold text-text-primary">
            Perception Event Stream
          </h4>
        </div>
        <span className="text-[11px] font-mono text-text-muted">
          {events.length} events
        </span>
      </div>

      <div className="flex-1 overflow-y-auto mt-3 space-y-2 pr-1">
        {events.length === 0 ? (
          <div className="text-xs text-text-muted text-center py-20">
            Perception pipeline active. Awaiting detection events...
          </div>
        ) : (
          events.map((evt) => {
            const color = evt.objectClass ? getClassColor(evt.objectClass) : null;

            return (
              <div
                key={evt.id}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-dark/70 hover:bg-surface-card border border-border-subtle/70 transition-colors text-xs"
              >
                {/* Status Icon */}
                <div className="mt-0.5 flex-shrink-0">
                  {evt.type === 'new' ? (
                    <PlusCircle size={14} className="text-emerald-400" />
                  ) : evt.type === 'lost' ? (
                    <MinusCircle size={14} className="text-red-400" />
                  ) : (
                    <RefreshCw size={14} className="text-cyan" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-text-primary leading-relaxed break-words font-medium">
                    {evt.message}
                  </p>
                  {color && (
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded border font-semibold ${color.bgBadge} ${color.textBadge}`}
                      >
                        {color.label}
                      </span>
                      {evt.confidence && (
                        <span className="font-mono text-[10px] text-cyan">
                          {(evt.confidence * 100).toFixed(0)}% Conf
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Timestamp */}
                <span className="text-[10px] font-mono text-text-muted flex-shrink-0">
                  {formatTime(evt.time)}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
