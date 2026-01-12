import { useState } from 'react';
import { Filter, Download, Search } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ViolationsTable } from '@/components/dashboard/ViolationsTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const mockViolations = [
  {
    id: 'VIO-2024-001',
    parkingLotId: 'PL-003',
    timestamp: '2024-12-30 14:32:15',
    violationType: 'Overcapacity',
    vehicleCount: 112,
    capacity: 100,
    emergencyImpact: false,
    evidenceType: 'video' as const,
    status: 'pending' as const,
  },
  {
    id: 'VIO-2024-002',
    parkingLotId: 'PL-001',
    timestamp: '2024-12-30 14:28:42',
    violationType: 'Emergency Obstruction',
    vehicleCount: 145,
    capacity: 150,
    emergencyImpact: true,
    evidenceType: 'multiple' as const,
    status: 'reviewed' as const,
  },
  {
    id: 'VIO-2024-003',
    parkingLotId: 'PL-002',
    timestamp: '2024-12-30 13:45:00',
    violationType: 'Compliance Failure',
    vehicleCount: 89,
    capacity: 100,
    emergencyImpact: false,
    evidenceType: 'photo' as const,
    status: 'actioned' as const,
  },
  {
    id: 'VIO-2024-004',
    parkingLotId: 'PL-003',
    timestamp: '2024-12-30 11:15:22',
    violationType: 'Overcapacity',
    vehicleCount: 108,
    capacity: 100,
    emergencyImpact: true,
    evidenceType: 'video' as const,
    status: 'actioned' as const,
  },
  {
    id: 'VIO-2024-005',
    parkingLotId: 'PL-004',
    timestamp: '2024-12-29 16:42:30',
    violationType: 'Overcapacity',
    vehicleCount: 85,
    capacity: 80,
    emergencyImpact: false,
    evidenceType: 'photo' as const,
    status: 'pending' as const,
  },
];

export const Violations = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredViolations = mockViolations.filter(v => 
    v.parkingLotId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.violationType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Violations & Evidence</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Audit-grade violation records with timestamped evidence
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Violations</p>
            <p className="text-2xl font-mono font-semibold text-foreground mt-1">{mockViolations.length}</p>
          </div>
          <div className="bg-card border border-status-critical/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">With Emergency Impact</p>
            <p className="text-2xl font-mono font-semibold text-status-critical mt-1">
              {mockViolations.filter(v => v.emergencyImpact).length}
            </p>
          </div>
          <div className="bg-card border border-status-warning/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Pending Review</p>
            <p className="text-2xl font-mono font-semibold text-status-warning mt-1">
              {mockViolations.filter(v => v.status === 'pending').length}
            </p>
          </div>
          <div className="bg-card border border-status-success/30 rounded-lg p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Actioned</p>
            <p className="text-2xl font-mono font-semibold text-status-success mt-1">
              {mockViolations.filter(v => v.status === 'actioned').length}
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by Lot ID or violation type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
        </div>

        {/* Violations Table */}
        <ViolationsTable violations={filteredViolations} />

        {/* Footer Note */}
        <div className="text-xs text-muted-foreground bg-muted/30 p-4 rounded-lg border border-border">
          <strong>Legal Notice:</strong> All violation records and associated evidence are maintained in compliance with 
          Municipal Corporation audit requirements. Evidence files are tamper-proof and digitally signed. 
          Records are retained for a minimum of 7 years as per statutory requirements.
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Violations;
