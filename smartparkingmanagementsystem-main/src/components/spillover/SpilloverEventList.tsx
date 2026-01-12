import { SpilloverEvent } from '@/types/spillover';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MapPin, Clock, Car, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

interface SpilloverEventListProps {
  events: SpilloverEvent[];
  maxItems?: number;
}

const getSeverityColor = (severity: SpilloverEvent['severity']) => {
  switch (severity) {
    case 'critical':
      return 'bg-destructive text-destructive-foreground';
    case 'high':
      return 'bg-[hsl(var(--status-warning))] text-white';
    case 'medium':
      return 'bg-[hsl(38_92%_50%)] text-white';
    case 'low':
      return 'bg-[hsl(var(--status-success))] text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getEventTypeLabel = (type: SpilloverEvent['eventType']) => {
  switch (type) {
    case 'illegal_parking':
      return 'Illegal Parking';
    case 'queue_formation':
      return 'Queue Formation';
    case 'double_parking':
      return 'Double Parking';
    case 'sidewalk_blocking':
      return 'Sidewalk Blocking';
    default:
      return type;
  }
};

export const SpilloverEventList = ({ events, maxItems = 20 }: SpilloverEventListProps) => {
  const displayedEvents = events.slice(0, maxItems);

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[hsl(var(--status-warning))]" />
          Recent Spillover Events
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px]">
          <div className="space-y-2 px-4 pb-4">
            {displayedEvents.map((event) => (
              <div
                key={event.id}
                className="p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getSeverityColor(event.severity)} variant="secondary">
                      {event.severity.toUpperCase()}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">{event.id}</span>
                  </div>
                  <Badge variant={event.resolved ? 'outline' : 'destructive'}>
                    {event.resolved ? 'Resolved' : 'Active'}
                  </Badge>
                </div>

                <p className="text-sm font-medium mb-2">{getEventTypeLabel(event.eventType)}</p>

                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate">{event.streetName}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{format(event.timestamp, 'HH:mm, MMM d')}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Car className="w-3 h-3" />
                    <span>{event.vehicleCount} vehicle(s)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{event.duration} min duration</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
