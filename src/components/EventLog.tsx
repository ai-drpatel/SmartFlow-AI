import React from 'react';
import { Activity } from 'lucide-react';
import SectionCard from '@/components/SectionCard';
import type { SystemEvent } from '@/types';
import { cn } from '@/utils/cn';

interface EventLogProps {
  events: SystemEvent[];
  maxItems?: number;
  title?: string;
}

const dotColors: Record<string, string> = {
  info: 'bg-cyan',
  success: 'bg-traffic-green',
  warning: 'bg-traffic-amber',
  error: 'bg-traffic-red',
};

const EventLog: React.FC<EventLogProps> = ({
  events,
  maxItems = 6,
  title = 'System Events',
}) => {
  const displayedEvents = events.slice(0, maxItems);

  return (
    <SectionCard title={title} icon={Activity} iconColor="text-cyan">
      {displayedEvents.length === 0 ? (
        <p className="text-sm text-text-muted py-4 text-center">No events recorded</p>
      ) : (
        <div className="space-y-0">
          {displayedEvents.map((event, idx) => (
            <div
              key={event.id}
              className={cn(
                'flex items-start gap-3 py-3',
                idx < displayedEvents.length - 1 && 'border-b border-border-subtle/50'
              )}
            >
              <span
                className={cn(
                  'w-2 h-2 rounded-full mt-1.5 flex-shrink-0',
                  dotColors[event.type] ?? 'bg-text-muted'
                )}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary leading-relaxed">{event.message}</p>
                <p className="text-xs text-text-muted mt-0.5">{event.source}</p>
              </div>
              <span className="text-xs text-text-muted font-mono flex-shrink-0">
                {event.timestamp}
              </span>
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  );
};

export default EventLog;
