import { SpilloverAggregation, SpilloverEvent } from '@/types/spillover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface SpilloverStatsProps {
  aggregations: SpilloverAggregation[];
  events: SpilloverEvent[];
}

const SEVERITY_COLORS = {
  critical: 'hsl(0, 84%, 55%)',
  high: 'hsl(15, 84%, 55%)',
  medium: 'hsl(38, 92%, 50%)',
  low: 'hsl(142, 71%, 45%)',
};

const TYPE_COLORS = [
  'hsl(217, 91%, 60%)',
  'hsl(280, 65%, 60%)',
  'hsl(340, 75%, 55%)',
  'hsl(45, 93%, 47%)',
];

export const SpilloverStats = ({ aggregations, events }: SpilloverStatsProps) => {
  // Calculate totals
  const totalEvents = events.length;
  const activeEvents = events.filter((e) => !e.resolved).length;
  const avgDuration = Math.round(events.reduce((sum, e) => sum + e.duration, 0) / events.length);

  // Severity distribution for pie chart
  const severityData = Object.entries(
    events.reduce(
      (acc, e) => {
        acc[e.severity] = (acc[e.severity] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    )
  ).map(([name, value]) => ({ name, value }));

  // Event type distribution
  const typeData = Object.entries(
    events.reduce(
      (acc, e) => {
        acc[e.eventType] = (acc[e.eventType] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    )
  ).map(([name, value]) => ({
    name: name.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
    value,
  }));

  // Daily trend data
  const dailyData = aggregations.map((a) => ({
    date: new Date(a.date).toLocaleDateString('en-US', { weekday: 'short' }),
    events: a.totalEvents,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Summary Stats */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold kpi-value">{totalEvents}</div>
          <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Active Events</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold kpi-value text-destructive">{activeEvents}</div>
          <p className="text-xs text-muted-foreground mt-1">Require attention</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Avg Duration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold kpi-value">{avgDuration} min</div>
          <p className="text-xs text-muted-foreground mt-1">Per event</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Resolution Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold kpi-value text-[hsl(var(--status-success))]">
            {Math.round(((totalEvents - activeEvents) / totalEvents) * 100)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">Events resolved</p>
        </CardContent>
      </Card>

      {/* Daily Trend Chart */}
      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Daily Spillover Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={dailyData}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="events" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Severity Distribution */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">By Severity</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={severityData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={60}
              >
                {severityData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={SEVERITY_COLORS[entry.name as keyof typeof SEVERITY_COLORS] || 'hsl(var(--muted))'}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Event Type Distribution */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">By Event Type</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={typeData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={60}
              >
                {typeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={TYPE_COLORS[index % TYPE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};
