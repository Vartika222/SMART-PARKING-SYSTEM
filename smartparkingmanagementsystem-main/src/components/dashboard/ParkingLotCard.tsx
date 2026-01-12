import { Car, ArrowRight, ArrowLeft } from 'lucide-react';

type CapacityStatus = 'normal' | 'warning' | 'overcapacity';

interface ParkingLotCardProps {
  lotId: string;
  name: string;
  currentVehicles: number;
  capacity: number;
  entryCount: number;
  exitCount: number;
}

export const ParkingLotCard = ({
  lotId,
  name,
  currentVehicles,
  capacity,
  entryCount,
  exitCount
}: ParkingLotCardProps) => {
  const utilizationPercent = (currentVehicles / capacity) * 100;
  
  const getStatus = (): CapacityStatus => {
    if (utilizationPercent > 100) return 'overcapacity';
    if (utilizationPercent > 85) return 'warning';
    return 'normal';
  };

  const status = getStatus();

  const statusStyles: Record<CapacityStatus, { 
    border: string; 
    progressBg: string; 
    badge: string;
    badgeText: string;
  }> = {
    normal: {
      border: 'border-border',
      progressBg: 'bg-status-success',
      badge: 'bg-status-success/10 border-status-success/30',
      badgeText: 'text-status-success',
    },
    warning: {
      border: 'border-status-warning/30',
      progressBg: 'bg-status-warning',
      badge: 'bg-status-warning/10 border-status-warning/30',
      badgeText: 'text-status-warning',
    },
    overcapacity: {
      border: 'border-status-critical/50',
      progressBg: 'bg-status-critical',
      badge: 'bg-status-critical/10 border-status-critical/30',
      badgeText: 'text-status-critical',
    },
  };

  const styles = statusStyles[status];

  return (
    <div className={`bg-card rounded-lg border ${styles.border} p-4 ${
      status === 'overcapacity' ? 'animate-pulse-glow' : ''
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Lot {lotId}</p>
          <h3 className="text-sm font-semibold text-foreground">{name}</h3>
        </div>
        <div className={`px-2 py-1 rounded border text-xs font-medium ${styles.badge} ${styles.badgeText}`}>
          {status === 'overcapacity' && 'OVER CAPACITY'}
          {status === 'warning' && 'NEAR CAPACITY'}
          {status === 'normal' && 'NORMAL'}
        </div>
      </div>

      {/* Vehicle Count */}
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-mono font-medium text-foreground kpi-value">
          {currentVehicles}
        </span>
        <span className="text-sm text-muted-foreground">/ {capacity}</span>
      </div>

      {/* Capacity Bar */}
      <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
        <div 
          className={`h-full ${styles.progressBg} transition-all duration-500`}
          style={{ width: `${Math.min(utilizationPercent, 100)}%` }}
        />
      </div>

      {/* Entry/Exit Indicators */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded">
          <ArrowRight className="w-4 h-4 text-status-success" />
          <div>
            <p className="text-xs text-muted-foreground">Entry</p>
            <p className="text-sm font-mono font-medium text-foreground">{entryCount}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded">
          <ArrowLeft className="w-4 h-4 text-status-warning" />
          <div>
            <p className="text-xs text-muted-foreground">Exit</p>
            <p className="text-sm font-mono font-medium text-foreground">{exitCount}</p>
          </div>
        </div>
      </div>

      {/* Vehicle Grid Visualization */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground mb-2">Vehicle Distribution</p>
        <div className="grid grid-cols-10 gap-1">
          {Array.from({ length: capacity }).map((_, i) => (
            <div 
              key={i}
              className={`aspect-square rounded-sm flex items-center justify-center ${
                i < currentVehicles 
                  ? status === 'overcapacity' 
                    ? 'bg-status-critical/30' 
                    : 'bg-primary/30'
                  : 'bg-muted'
              }`}
            >
              {i < currentVehicles && (
                <Car className={`w-2 h-2 ${
                  status === 'overcapacity' ? 'text-status-critical' : 'text-primary'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
