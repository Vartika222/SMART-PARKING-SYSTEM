import { SpilloverHotspot } from '@/types/spillover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

interface HotspotListProps {
  hotspots: SpilloverHotspot[];
}

const getSeverityLabel = (avgSeverity: number): { label: string; className: string } => {
  if (avgSeverity >= 3.5) return { label: 'Critical', className: 'bg-destructive text-destructive-foreground' };
  if (avgSeverity >= 2.5) return { label: 'High', className: 'bg-[hsl(var(--status-warning))] text-white' };
  if (avgSeverity >= 1.5) return { label: 'Medium', className: 'bg-[hsl(38_92%_50%)] text-white' };
  return { label: 'Low', className: 'bg-[hsl(var(--status-success))] text-white' };
};

export const HotspotList = ({ hotspots }: HotspotListProps) => {
  const sortedHotspots = [...hotspots].sort((a, b) => b.eventFrequency - a.eventFrequency);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          Top Spillover Hotspots
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedHotspots.map((hotspot, index) => {
            const severity = getSeverityLabel(hotspot.avgSeverity);
            return (
              <div
                key={hotspot.id}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-muted-foreground" />
                      <span className="text-sm font-medium">{hotspot.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Last event: {format(hotspot.lastEvent, 'HH:mm, MMM d')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-lg font-bold kpi-value">{hotspot.eventFrequency}</div>
                    <p className="text-xs text-muted-foreground">events/week</p>
                  </div>
                  <Badge className={severity.className} variant="secondary">
                    {severity.label}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
