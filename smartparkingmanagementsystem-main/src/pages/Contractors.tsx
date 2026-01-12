import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ContractorChart } from '@/components/dashboard/ContractorChart';
import { ContractorScoreCard } from '@/components/dashboard/ContractorScoreCard';

const monthlyData = [
  { month: 'Jul', overcapacity: 12, emergencyObstructions: 2 },
  { month: 'Aug', overcapacity: 18, emergencyObstructions: 4 },
  { month: 'Sep', overcapacity: 15, emergencyObstructions: 1 },
  { month: 'Oct', overcapacity: 22, emergencyObstructions: 3 },
  { month: 'Nov', overcapacity: 28, emergencyObstructions: 5 },
  { month: 'Dec', overcapacity: 19, emergencyObstructions: 2 },
];

const contractors = [
  {
    contractorName: 'Delhi Parking Services Ltd.',
    contractorId: 'CON-001',
    complianceScore: 78,
    overcapacityIncidents: 8,
    emergencyIncidents: 2,
    avgResolutionTime: '24m',
    trend: 'down' as const,
    isRepeatOffender: false,
  },
  {
    contractorName: 'Metro Smart Parking Pvt.',
    contractorId: 'CON-002',
    complianceScore: 92,
    overcapacityIncidents: 2,
    emergencyIncidents: 0,
    avgResolutionTime: '12m',
    trend: 'up' as const,
    isRepeatOffender: false,
  },
  {
    contractorName: 'City Auto Solutions',
    contractorId: 'CON-003',
    complianceScore: 45,
    overcapacityIncidents: 15,
    emergencyIncidents: 4,
    avgResolutionTime: '48m',
    trend: 'down' as const,
    isRepeatOffender: true,
  },
  {
    contractorName: 'Urban Park Management',
    contractorId: 'CON-004',
    complianceScore: 85,
    overcapacityIncidents: 4,
    emergencyIncidents: 1,
    avgResolutionTime: '18m',
    trend: 'stable' as const,
    isRepeatOffender: false,
  },
];

export const Contractors = () => {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Contractor Performance</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Analytics and compliance metrics for all registered parking contractors
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ContractorChart
            data={monthlyData}
            type="bar"
            title="Overcapacity Incidents (Monthly)"
            dataKey="overcapacity"
            color="hsl(0, 84%, 55%)"
          />
          <ContractorChart
            data={monthlyData}
            type="line"
            title="Emergency Obstruction Trend"
            dataKey="emergencyObstructions"
            color="hsl(38, 92%, 50%)"
          />
        </div>

        {/* Contractor Cards */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Contractor Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contractors.map((contractor) => (
              <ContractorScoreCard key={contractor.contractorId} {...contractor} />
            ))}
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Performance Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg. Compliance Score</p>
              <p className="text-2xl font-mono font-semibold text-foreground mt-1">75</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Incidents (30d)</p>
              <p className="text-2xl font-mono font-semibold text-status-warning mt-1">29</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Repeat Offenders</p>
              <p className="text-2xl font-mono font-semibold text-status-critical mt-1">1</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg. Resolution Time</p>
              <p className="text-2xl font-mono font-semibold text-foreground mt-1">25m</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Contractors;
