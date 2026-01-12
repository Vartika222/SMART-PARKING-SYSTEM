import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

type KPIVariant = 'default' | 'success' | 'warning' | 'critical' | 'info';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: KPIVariant;
  isAnimated?: boolean;
}

const variantStyles: Record<KPIVariant, { border: string; iconBg: string; iconColor: string; valueBg?: string }> = {
  default: {
    border: 'border-border',
    iconBg: 'bg-muted',
    iconColor: 'text-foreground',
  },
  success: {
    border: 'border-status-success/30',
    iconBg: 'bg-status-success/10',
    iconColor: 'text-status-success',
  },
  warning: {
    border: 'border-status-warning/30',
    iconBg: 'bg-status-warning/10',
    iconColor: 'text-status-warning',
  },
  critical: {
    border: 'border-status-critical/30',
    iconBg: 'bg-status-critical/10',
    iconColor: 'text-status-critical',
    valueBg: 'bg-status-critical/5',
  },
  info: {
    border: 'border-status-info/30',
    iconBg: 'bg-status-info/10',
    iconColor: 'text-status-info',
  },
};

export const KPICard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = 'default',
  isAnimated = false 
}: KPICardProps) => {
  const styles = variantStyles[variant];

  return (
    <div className={`bg-card rounded-lg border ${styles.border} p-5 ${
      isAnimated ? 'animate-pulse-glow' : ''
    } ${styles.valueBg || ''}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-kpi-label uppercase tracking-wide">
            {title}
          </p>
          <p className="text-4xl font-mono font-medium text-kpi-value kpi-value">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${styles.iconBg}`}>
          <Icon className={`w-6 h-6 ${styles.iconColor}`} />
        </div>
      </div>
    </div>
  );
};
