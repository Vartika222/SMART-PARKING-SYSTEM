import { useState, useEffect } from 'react';
import { Car, Users, AlertTriangle, Ambulance, Bell } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { ParkingLotCard } from '@/components/dashboard/ParkingLotCard';
import { AlertCard } from '@/components/dashboard/AlertCard';
import { useAlertNotifications, showAlertNotification, type Alert } from '@/hooks/useAlertNotifications';
import { Button } from '@/components/ui/button';

// Realistic mock data
const parkingLots = [
  { lotId: 'PL-001', name: 'Connaught Place Basement', currentVehicles: 145, capacity: 150, entryCount: 23, exitCount: 18 },
  { lotId: 'PL-002', name: 'Rajiv Chowk Metro', currentVehicles: 89, capacity: 100, entryCount: 12, exitCount: 8 },
  { lotId: 'PL-003', name: 'ITO Multi-Level', currentVehicles: 112, capacity: 100, entryCount: 15, exitCount: 5 },
  { lotId: 'PL-004', name: 'Lajpat Nagar Central', currentVehicles: 67, capacity: 80, entryCount: 9, exitCount: 11 },
];

const initialAlerts: Alert[] = [
  {
    type: 'overcapacity',
    severity: 'critical',
    parkingLotId: 'PL-003',
    timestamp: '14:32:15',
    description: 'ITO Multi-Level exceeded capacity by 12 vehicles. Immediate action required.',
  },
  {
    type: 'ambulance',
    severity: 'critical',
    parkingLotId: 'PL-001',
    timestamp: '14:28:42',
    description: 'Emergency vehicle detected at entry. Clearance pathway required.',
  },
  {
    type: 'compliance',
    severity: 'warning',
    parkingLotId: 'PL-002',
    timestamp: '13:45:00',
    description: 'Contractor failed to report hourly status update.',
  },
];

// Simulated incoming alerts for demo
const simulatedAlerts: Alert[] = [
  {
    type: 'fire',
    severity: 'critical',
    parkingLotId: 'PL-004',
    timestamp: new Date().toLocaleTimeString('en-GB'),
    description: 'Fire access lane blocked at Lajpat Nagar Central. Immediate clearance required.',
  },
  {
    type: 'overcapacity',
    severity: 'warning',
    parkingLotId: 'PL-002',
    timestamp: new Date().toLocaleTimeString('en-GB'),
    description: 'Rajiv Chowk Metro approaching capacity limit (89%).',
  },
];

export const LiveMonitor = () => {
  const [isEmergencyMode] = useState(true);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  
  // Hook to auto-show notifications when new alerts arrive
  useAlertNotifications(alerts, notificationsEnabled);
  
  // Simulate incoming alerts for demo purposes
  const simulateNewAlert = () => {
    const randomAlert = simulatedAlerts[Math.floor(Math.random() * simulatedAlerts.length)];
    const newAlert = {
      ...randomAlert,
      timestamp: new Date().toLocaleTimeString('en-GB'),
    };
    setAlerts(prev => [newAlert, ...prev]);
  };
  
  const totalVehicles = parkingLots.reduce((sum, lot) => sum + lot.currentVehicles, 0);
  const totalCapacity = parkingLots.reduce((sum, lot) => sum + lot.capacity, 0);
  const emergencyVehicles = 1; // Active emergency vehicle
  
  const getCapacityStatus = () => {
    const percentage = (totalVehicles / totalCapacity) * 100;
    if (percentage > 95) return { label: 'Critical', variant: 'critical' as const };
    if (percentage > 80) return { label: 'High', variant: 'warning' as const };
    return { label: 'Normal', variant: 'success' as const };
  };
  
  const capacityStatus = getCapacityStatus();

  return (
    <DashboardLayout isEmergencyMode={isEmergencyMode}>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Live Parking Monitor</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time capacity and enforcement status across all monitored facilities
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Last Updated</p>
            <p className="text-sm font-mono text-foreground">Just now</p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Vehicles Inside"
            value={totalVehicles}
            subtitle="Across all monitored lots"
            icon={Car}
            variant="info"
          />
          <KPICard
            title="Approved Capacity"
            value={totalCapacity}
            subtitle="Combined limit"
            icon={Users}
            variant="default"
          />
          <KPICard
            title="Capacity Status"
            value={capacityStatus.label}
            subtitle={`${Math.round((totalVehicles / totalCapacity) * 100)}% utilized`}
            icon={AlertTriangle}
            variant={capacityStatus.variant}
          />
          <KPICard
            title="Emergency Vehicles"
            value={emergencyVehicles}
            subtitle="Active in monitored zones"
            icon={Ambulance}
            variant="critical"
            isAnimated={emergencyVehicles > 0}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parking Lot Visualization */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Parking Facility Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {parkingLots.map((lot) => (
                <ParkingLotCard key={lot.lotId} {...lot} />
              ))}
            </div>
          </div>

          {/* Real-Time Alerts Panel */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Active Alerts</h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                  className={notificationsEnabled ? 'text-status-success' : 'text-muted-foreground'}
                >
                  <Bell className="h-4 w-4 mr-1" />
                  {notificationsEnabled ? 'On' : 'Off'}
                </Button>
                <span className="px-2 py-1 bg-status-critical/10 text-status-critical text-xs font-medium rounded">
                  {alerts.length} Active
                </span>
              </div>
            </div>
            
            {/* Simulate Alert Button for Demo */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={simulateNewAlert}
              className="w-full border-dashed"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Simulate New Alert
            </Button>
            
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {alerts.map((alert, index) => (
                <AlertCard 
                  key={`${alert.parkingLotId}-${alert.timestamp}-${index}`} 
                  {...alert} 
                  onViewEvidence={() => console.log('View evidence')}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LiveMonitor;
