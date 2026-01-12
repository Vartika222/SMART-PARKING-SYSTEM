import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { AlertTriangle, Ambulance, Flame, ClipboardX } from 'lucide-react';

export type AlertType = 'overcapacity' | 'ambulance' | 'fire' | 'compliance';
export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface Alert {
  type: AlertType;
  severity: AlertSeverity;
  parkingLotId: string;
  timestamp: string;
  description: string;
}

const alertConfig = {
  overcapacity: { icon: AlertTriangle, label: 'Overcapacity Detected' },
  ambulance: { icon: Ambulance, label: 'Ambulance Obstruction' },
  fire: { icon: Flame, label: 'Fire Access Blocked' },
  compliance: { icon: ClipboardX, label: 'Contractor Non-Compliance' },
};

export const showAlertNotification = (alert: Alert) => {
  const config = alertConfig[alert.type];
  const Icon = config.icon;

  if (alert.severity === 'critical') {
    toast.error(config.label, {
      description: alert.description,
      duration: 8000,
      icon: <Icon className="h-5 w-5" />,
      action: {
        label: 'View Details',
        onClick: () => console.log('View alert details:', alert),
      },
    });
  } else if (alert.severity === 'warning') {
    toast.warning(config.label, {
      description: alert.description,
      duration: 6000,
      icon: <Icon className="h-5 w-5" />,
    });
  } else {
    toast.info(config.label, {
      description: alert.description,
      duration: 5000,
      icon: <Icon className="h-5 w-5" />,
    });
  }
};

export const useAlertNotifications = (alerts: Alert[], enabled = true) => {
  const previousAlertsRef = useRef<string[]>([]);

  useEffect(() => {
    if (!enabled) return;

    // Create unique IDs for current alerts
    const currentAlertIds = alerts.map(
      (a) => `${a.type}-${a.parkingLotId}-${a.timestamp}`
    );

    // Find new alerts that weren't in previous state
    const newAlerts = alerts.filter((alert, index) => {
      const alertId = currentAlertIds[index];
      return !previousAlertsRef.current.includes(alertId);
    });

    // Show notifications for new alerts
    newAlerts.forEach((alert, index) => {
      // Stagger notifications to avoid overwhelming the user
      setTimeout(() => {
        showAlertNotification(alert);
      }, index * 500);
    });

    // Update previous alerts reference
    previousAlertsRef.current = currentAlertIds;
  }, [alerts, enabled]);

  return { showAlertNotification };
};

export default useAlertNotifications;
