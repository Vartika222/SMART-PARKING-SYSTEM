import { AlertTriangle, TrendingDown, TrendingUp, Clock } from 'lucide-react';

interface ContractorScoreCardProps {
  contractorName: string;
  contractorId: string;
  complianceScore: number;
  overcapacityIncidents: number;
  emergencyIncidents: number;
  avgResolutionTime: string;
  trend: 'up' | 'down' | 'stable';
  isRepeatOffender?: boolean;
}

export const ContractorScoreCard = ({
  contractorName,
  contractorId,
  complianceScore,
  overcapacityIncidents,
  emergencyIncidents,
  avgResolutionTime,
  trend,
  isRepeatOffender = false,
}: ContractorScoreCardProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-status-success';
    if (score >= 60) return 'text-status-warning';
    return 'text-status-critical';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-status-success/10 border-status-success/30';
    if (score >= 60) return 'bg-status-warning/10 border-status-warning/30';
    return 'bg-status-critical/10 border-status-critical/30';
  };

  return (
    <div className={`bg-card rounded-lg border p-5 ${
      isRepeatOffender ? 'border-status-critical/50' : 'border-border'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{contractorName}</h3>
          <p className="text-xs text-muted-foreground">ID: {contractorId}</p>
        </div>
        {isRepeatOffender && (
          <div className="flex items-center gap-1 px-2 py-1 bg-status-critical/10 rounded border border-status-critical/30">
            <AlertTriangle className="w-3 h-3 text-status-critical" />
            <span className="text-xs font-medium text-status-critical">Repeat Offender</span>
          </div>
        )}
      </div>

      {/* Compliance Score */}
      <div className="flex items-center gap-4 mb-5">
        <div className={`w-16 h-16 rounded-lg border flex items-center justify-center ${getScoreBg(complianceScore)}`}>
          <span className={`text-2xl font-mono font-semibold ${getScoreColor(complianceScore)}`}>
            {complianceScore}
          </span>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">Compliance Score</p>
          <div className="flex items-center gap-1 mt-1">
            {trend === 'up' && <TrendingUp className="w-4 h-4 text-status-success" />}
            {trend === 'down' && <TrendingDown className="w-4 h-4 text-status-critical" />}
            <span className={`text-xs ${
              trend === 'up' ? 'text-status-success' : 
              trend === 'down' ? 'text-status-critical' : 
              'text-muted-foreground'
            }`}>
              {trend === 'up' && 'Improving'}
              {trend === 'down' && 'Declining'}
              {trend === 'stable' && 'Stable'}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="px-3 py-2 bg-muted/50 rounded">
          <p className="text-xs text-muted-foreground">Overcapacity</p>
          <p className={`text-lg font-mono font-medium ${
            overcapacityIncidents > 5 ? 'text-status-critical' : 'text-foreground'
          }`}>
            {overcapacityIncidents}
          </p>
        </div>
        <div className="px-3 py-2 bg-muted/50 rounded">
          <p className="text-xs text-muted-foreground">Emergency</p>
          <p className={`text-lg font-mono font-medium ${
            emergencyIncidents > 2 ? 'text-status-critical' : 'text-foreground'
          }`}>
            {emergencyIncidents}
          </p>
        </div>
        <div className="px-3 py-2 bg-muted/50 rounded">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> Avg Time
          </p>
          <p className="text-lg font-mono font-medium text-foreground">
            {avgResolutionTime}
          </p>
        </div>
      </div>
    </div>
  );
};
