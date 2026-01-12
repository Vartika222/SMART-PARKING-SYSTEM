import { Ambulance, Flame, Phone, MapPin, Clock, AlertTriangle } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';

const activeEmergencies = [
  {
    id: 'EMG-001',
    type: 'ambulance',
    vehicleId: 'DL-01-AMB-4521',
    location: 'Connaught Place Basement (PL-001)',
    detectedAt: '14:28:42',
    status: 'active',
    accessStatus: 'partial_block',
  },
];

const recentEmergencies = [
  {
    id: 'EMG-000',
    type: 'fire',
    vehicleId: 'DL-01-FIRE-112',
    location: 'ITO Multi-Level (PL-003)',
    detectedAt: '11:15:00',
    resolvedAt: '11:32:18',
    status: 'resolved',
    accessStatus: 'cleared',
  },
  {
    id: 'EMG-999',
    type: 'ambulance',
    vehicleId: 'DL-01-AMB-3322',
    location: 'Lajpat Nagar Central (PL-004)',
    detectedAt: '09:45:12',
    resolvedAt: '09:52:30',
    status: 'resolved',
    accessStatus: 'cleared',
  },
];

export const Emergency = () => {
  const hasActiveEmergency = activeEmergencies.length > 0;

  return (
    <DashboardLayout isEmergencyMode={hasActiveEmergency}>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Emergency Events</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time emergency vehicle detection and access monitoring
            </p>
          </div>
          {hasActiveEmergency && (
            <div className="flex items-center gap-2 px-4 py-2 bg-status-critical/10 border border-status-critical/30 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-status-critical animate-pulse-critical" />
              <span className="text-sm font-medium text-status-critical">
                {activeEmergencies.length} Active Emergency
              </span>
            </div>
          )}
        </div>

        {/* Active Emergencies */}
        {hasActiveEmergency && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-status-critical flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Active Emergencies
            </h2>
            <div className="space-y-4">
              {activeEmergencies.map((emergency) => (
                <div 
                  key={emergency.id}
                  className="bg-status-critical/5 border-2 border-status-critical/50 rounded-lg p-6 emergency-highlight animate-pulse-glow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-4 bg-status-critical/20 rounded-lg">
                        <Ambulance className="w-8 h-8 text-status-critical" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-semibold text-foreground">
                            {emergency.type === 'ambulance' ? 'Ambulance Detected' : 'Fire Vehicle Detected'}
                          </h3>
                          <span className="px-2 py-1 bg-status-critical text-primary-foreground text-xs font-bold rounded uppercase">
                            Requires Clearance
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="font-mono font-medium text-foreground">{emergency.vehicleId}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            <span>{emergency.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>Detected at {emergency.detectedAt}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="destructive" className="gap-2">
                        <Phone className="w-4 h-4" />
                        Alert Contractor
                      </Button>
                      <Button variant="outline" className="gap-2">
                        View Camera Feed
                      </Button>
                    </div>
                  </div>

                  {/* Access Status Bar */}
                  <div className="mt-6 pt-4 border-t border-status-critical/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Access Path Status</span>
                      <span className="px-3 py-1 bg-status-warning/10 text-status-warning text-sm font-medium rounded">
                        Partial Blockage Detected
                      </span>
                    </div>
                    <div className="mt-3 h-3 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-status-warning rounded-full" />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Vehicles obstructing emergency lane. Contractor notified at 14:29:00.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Emergency History */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Emergency Events</h2>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Vehicle ID</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Location</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Detected</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Resolved</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentEmergencies.map((emergency) => (
                  <tr key={emergency.id} className="border-t border-border hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {emergency.type === 'ambulance' ? (
                          <Ambulance className="w-4 h-4 text-status-critical" />
                        ) : (
                          <Flame className="w-4 h-4 text-status-warning" />
                        )}
                        <span className="text-sm capitalize">{emergency.type}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm">{emergency.vehicleId}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{emergency.location}</td>
                    <td className="px-4 py-3 text-sm font-mono">{emergency.detectedAt}</td>
                    <td className="px-4 py-3 text-sm font-mono">{emergency.resolvedAt}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-status-success/10 text-status-success text-xs font-medium rounded">
                        Resolved
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Protocol Notice */}
        <div className="bg-muted/30 border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">Emergency Response Protocol</h3>
          <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
            <li>System automatically detects emergency vehicles via ANPR cameras</li>
            <li>Contractor receives immediate SMS and app notification</li>
            <li>Clearance pathway must be established within 2 minutes</li>
            <li>All incidents are logged with video evidence for audit</li>
            <li>Repeated failures result in contractor penalty assessment</li>
          </ol>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Emergency;
