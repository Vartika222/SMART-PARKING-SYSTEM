import { Bell, Database, Monitor, Shield, Users, Wifi } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export const Settings = () => {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">System Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Configure system parameters and notification preferences
          </p>
        </div>

        {/* Settings Sections */}
        <div className="grid gap-6">
          {/* System Status */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-status-success/10 rounded-lg">
                <Monitor className="w-5 h-5 text-status-success" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">System Status</h2>
                <p className="text-sm text-muted-foreground">Current operational status</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-status-success" />
                  <span className="text-sm font-medium text-foreground">ANPR Cameras</span>
                </div>
                <p className="text-xs text-muted-foreground">12/12 Online</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-status-success" />
                  <span className="text-sm font-medium text-foreground">Database</span>
                </div>
                <p className="text-xs text-muted-foreground">Connected, 23ms latency</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-status-success" />
                  <span className="text-sm font-medium text-foreground">SMS Gateway</span>
                </div>
                <p className="text-xs text-muted-foreground">Operational</p>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Notification Settings</h2>
                <p className="text-sm text-muted-foreground">Configure alert preferences</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">Emergency Vehicle Alerts</p>
                  <p className="text-xs text-muted-foreground">Instant notification when emergency vehicles detected</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">Overcapacity Alerts</p>
                  <p className="text-xs text-muted-foreground">Alert when parking lot exceeds 90% capacity</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">Contractor Compliance Alerts</p>
                  <p className="text-xs text-muted-foreground">Notify when contractors miss reporting deadlines</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-foreground">Daily Summary Reports</p>
                  <p className="text-xs text-muted-foreground">Email digest of daily operations</p>
                </div>
                <Switch />
              </div>
            </div>
          </div>

          {/* Capacity Thresholds */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-status-warning/10 rounded-lg">
                <Database className="w-5 h-5 text-status-warning" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Capacity Thresholds</h2>
                <p className="text-sm text-muted-foreground">Define alert trigger points</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-status-success/30 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Normal</p>
                <p className="text-2xl font-mono font-semibold text-status-success">0-85%</p>
              </div>
              <div className="p-4 border border-status-warning/30 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Warning</p>
                <p className="text-2xl font-mono font-semibold text-status-warning">85-100%</p>
              </div>
              <div className="p-4 border border-status-critical/30 rounded-lg">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Critical</p>
                <p className="text-2xl font-mono font-semibold text-status-critical">&gt;100%</p>
              </div>
            </div>
          </div>

          {/* User Access */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">User Access</h2>
                  <p className="text-sm text-muted-foreground">Manage operator permissions</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Manage Users</Button>
            </div>
            <div className="text-sm text-muted-foreground">
              <p>4 active operators • 2 administrators • 1 read-only auditor</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
