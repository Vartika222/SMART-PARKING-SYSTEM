import { AlertTriangle, Ambulance, Flame, FileWarning, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

type AlertSeverity = 'critical' | 'warning' | 'info';
type AlertType = 'overcapacity' | 'ambulance' | 'fire' | 'compliance';

interface AlertCardProps {
  type: AlertType;
  severity: AlertSeverity;
  parkingLotId: string;
  timestamp: string;
  description: string;
  onViewEvidence?: () => void;
}

const alertConfig: Record<AlertType, { icon: typeof AlertTriangle; label: string }> = {
  overcapacity: { icon: AlertTriangle, label: 'Overcapacity Detected' },
  ambulance: { icon: Ambulance, label: 'Ambulance Obstruction' },
  fire: { icon: Flame, label: 'Fire Access Blocked' },
  compliance: { icon: FileWarning, label: 'Contractor Non-Compliance' },
};

const severityStyles: Record<AlertSeverity, { border: string; bg: string; iconBg: string; iconColor: string }> = {
  critical: {
    border: 'border-status-critical/50',
    bg: 'bg-status-critical/5',
    iconBg: 'bg-status-critical/20',
    iconColor: 'text-status-critical',
  },
  warning: {
    border: 'border-status-warning/50',
    bg: 'bg-status-warning/5',
    iconBg: 'bg-status-warning/20',
    iconColor: 'text-status-warning',
  },
  info: {
    border: 'border-status-info/50',
    bg: 'bg-status-info/5',
    iconBg: 'bg-status-info/20',
    iconColor: 'text-status-info',
  },
};

export const AlertCard = ({
  type,
  severity,
  parkingLotId,
  timestamp,
  description,
  onViewEvidence
}: AlertCardProps) => {
  const { icon: Icon, label } = alertConfig[type];
  const styles = severityStyles[severity];

  return (
    <div className={`rounded-lg border ${styles.border} ${styles.bg} p-4`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${styles.iconBg}`}>
          <Icon className={`w-4 h-4 ${styles.iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-foreground truncate">
              {label}
            </h4>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {timestamp}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Lot ID: {parkingLotId}
          </p>
          <p className="text-sm text-foreground/80 mt-2">
            {description}
          </p>
          {onViewEvidence && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="mt-3 h-7 px-2 text-xs text-primary hover:text-primary/80"
              onClick={onViewEvidence}
            >
              View Evidence
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
