import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SpilloverHeatmap } from '@/components/spillover/SpilloverHeatmap';
import { SpilloverEventList } from '@/components/spillover/SpilloverEventList';
import { SpilloverStats } from '@/components/spillover/SpilloverStats';
import { HotspotList } from '@/components/spillover/HotspotList';
import {
  mockSpilloverEvents,
  mockHeatmapGrid,
  mockAggregations,
  mockHotspots,
  generateMockSpilloverEvents,
  generateHeatmapGrid,
} from '@/data/spilloverMockData';
import { SpilloverHeatmapCell } from '@/types/spillover';
import { Map, List, BarChart3, RefreshCw, Download } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const SpilloverHeatmaps = () => {
  const [events, setEvents] = useState(mockSpilloverEvents);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedCell, setSelectedCell] = useState<SpilloverHeatmapCell | null>(null);

  const heatmapGrid = useMemo(() => generateHeatmapGrid(events), [events]);

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const newEvents = generateMockSpilloverEvents(150);
    setEvents(newEvents);
    setIsRefreshing(false);
    toast({
      title: 'Data Refreshed',
      description: 'Spillover event data has been updated.',
    });
  };

  const handleExportData = () => {
    const csvContent = [
      ['ID', 'Timestamp', 'Latitude', 'Longitude', 'Severity', 'Event Type', 'Vehicle Count', 'Duration', 'Street', 'Resolved'],
      ...events.map((e) => [
        e.id,
        e.timestamp.toISOString(),
        e.latitude.toFixed(6),
        e.longitude.toFixed(6),
        e.severity,
        e.eventType,
        e.vehicleCount,
        e.duration,
        e.streetName,
        e.resolved,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spillover-events-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: 'Export Complete',
      description: 'Spillover data exported to CSV.',
    });
  };

  const handleCellClick = (cell: SpilloverHeatmapCell) => {
    setSelectedCell(cell);
    if (cell.eventCount > 0) {
      toast({
        title: `Grid Cell Selected`,
        description: `${cell.eventCount} events detected in this area (Intensity: ${cell.intensity}%)`,
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Illegal Spillover Heatmaps</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Real-time monitoring of street-side spillover and illegal parking events
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleRefreshData} disabled={isRefreshing}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportData}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <SpilloverStats aggregations={mockAggregations} events={events} />

        {/* Main Content Tabs */}
        <Tabs defaultValue="heatmap" className="space-y-4">
          <TabsList>
            <TabsTrigger value="heatmap" className="gap-2">
              <Map className="w-4 h-4" />
              Heatmap View
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-2">
              <List className="w-4 h-4" />
              Event List
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="heatmap" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Heatmap */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Spillover Density Map</CardTitle>
                  <CardDescription>
                    Click on grid cells to view event details. Color intensity indicates event frequency.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-16">
                  <SpilloverHeatmap cells={heatmapGrid} onCellClick={handleCellClick} />
                </CardContent>
              </Card>

              {/* Hotspots */}
              <div className="space-y-4">
                <HotspotList hotspots={mockHotspots} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="events">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SpilloverEventList events={events} maxItems={25} />
              <SpilloverEventList
                events={events.filter((e) => !e.resolved)}
                maxItems={25}
              />
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-lg">Municipal Traffic Analytics</CardTitle>
                  <CardDescription>
                    Aggregated spillover data for traffic planning and enforcement decisions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAggregations.map((agg) => (
                      <div
                        key={agg.date}
                        className="flex items-center justify-between p-3 rounded-lg border"
                      >
                        <div>
                          <p className="font-medium">{new Date(agg.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                          <p className="text-xs text-muted-foreground">
                            Peak hour: {agg.peakHour}:00 | Avg duration: {agg.avgDuration} min
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="text-lg font-bold kpi-value">{agg.totalEvents}</p>
                            <p className="text-xs text-muted-foreground">events</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold kpi-value text-destructive">{agg.bySeverity.critical + agg.bySeverity.high}</p>
                            <p className="text-xs text-muted-foreground">critical/high</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <HotspotList hotspots={mockHotspots} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default SpilloverHeatmaps;
