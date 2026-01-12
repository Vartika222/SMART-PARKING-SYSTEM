import { useState } from 'react';
import { Calendar, Download, Filter, Search } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const logEntries = [
  { timestamp: '2024-12-30 14:32:15', type: 'VIOLATION', severity: 'high', message: 'Overcapacity detected at PL-003 (112/100)', user: 'SYSTEM' },
  { timestamp: '2024-12-30 14:28:42', type: 'EMERGENCY', severity: 'critical', message: 'Ambulance DL-01-AMB-4521 detected at PL-001', user: 'SYSTEM' },
  { timestamp: '2024-12-30 14:29:00', type: 'NOTIFICATION', severity: 'info', message: 'Contractor CON-001 notified via SMS', user: 'SYSTEM' },
  { timestamp: '2024-12-30 13:45:00', type: 'COMPLIANCE', severity: 'medium', message: 'Hourly status report missing from CON-002', user: 'SYSTEM' },
  { timestamp: '2024-12-30 12:00:00', type: 'SYNC', severity: 'info', message: 'All parking lot data synchronized', user: 'SYSTEM' },
  { timestamp: '2024-12-30 11:32:18', type: 'EMERGENCY', severity: 'info', message: 'Emergency event EMG-000 resolved', user: 'OPERATOR-102' },
  { timestamp: '2024-12-30 11:15:00', type: 'EMERGENCY', severity: 'critical', message: 'Fire vehicle DL-01-FIRE-112 detected at PL-003', user: 'SYSTEM' },
  { timestamp: '2024-12-30 10:00:00', type: 'AUDIT', severity: 'info', message: 'Daily system health check completed', user: 'SYSTEM' },
];

const getSeverityStyle = (severity: string) => {
  switch (severity) {
    case 'critical': return 'text-status-critical bg-status-critical/10';
    case 'high': return 'text-status-warning bg-status-warning/10';
    case 'medium': return 'text-status-warning bg-status-warning/10';
    default: return 'text-status-info bg-status-info/10';
  }
};

const getTypeStyle = (type: string) => {
  switch (type) {
    case 'EMERGENCY': return 'text-status-critical';
    case 'VIOLATION': return 'text-status-warning';
    case 'COMPLIANCE': return 'text-status-warning';
    default: return 'text-muted-foreground';
  }
};

export const HistoricalLogs = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = logEntries.filter(log =>
    log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Historical Logs</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Complete audit trail of system events and actions
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Date Range
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter by Type
          </Button>
        </div>

        {/* Log Entries */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="divide-y divide-border">
            {filteredLogs.map((log, index) => (
              <div key={index} className="px-4 py-3 hover:bg-muted/30 flex items-start gap-4">
                <div className="w-40 flex-shrink-0">
                  <span className="text-xs font-mono text-muted-foreground">{log.timestamp}</span>
                </div>
                <div className="w-24 flex-shrink-0">
                  <span className={`text-xs font-semibold uppercase ${getTypeStyle(log.type)}`}>
                    {log.type}
                  </span>
                </div>
                <div className="w-20 flex-shrink-0">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${getSeverityStyle(log.severity)}`}>
                    {log.severity.toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <span className="text-sm text-foreground">{log.message}</span>
                </div>
                <div className="w-28 flex-shrink-0 text-right">
                  <span className="text-xs text-muted-foreground">{log.user}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredLogs.length} of {logEntries.length} entries
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HistoricalLogs;
