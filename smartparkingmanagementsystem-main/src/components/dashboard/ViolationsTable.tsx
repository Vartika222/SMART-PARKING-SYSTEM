import { Download, Eye, Image, Video, FileAudio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Violation {
  id: string;
  parkingLotId: string;
  timestamp: string;
  violationType: string;
  vehicleCount: number;
  capacity: number;
  emergencyImpact: boolean;
  evidenceType: 'photo' | 'video' | 'audio' | 'multiple';
  status: 'pending' | 'reviewed' | 'actioned';
}

interface ViolationsTableProps {
  violations: Violation[];
}

const evidenceIcons = {
  photo: Image,
  video: Video,
  audio: FileAudio,
  multiple: Eye,
};

export const ViolationsTable = ({ violations }: ViolationsTableProps) => {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Lot ID
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Timestamp
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Violation Type
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide text-center">
              Vehicles / Capacity
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide text-center">
              Emergency Impact
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide text-center">
              Evidence
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide text-center">
              Status
            </TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground uppercase tracking-wide text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {violations.map((violation) => {
            const EvidenceIcon = evidenceIcons[violation.evidenceType];
            const isOverCapacity = violation.vehicleCount > violation.capacity;
            
            return (
              <TableRow key={violation.id} className="hover:bg-muted/30">
                <TableCell className="font-mono text-sm">
                  {violation.parkingLotId}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {violation.timestamp}
                </TableCell>
                <TableCell>
                  <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                    violation.violationType === 'Overcapacity'
                      ? 'bg-status-critical/10 text-status-critical'
                      : violation.violationType === 'Emergency Obstruction'
                      ? 'bg-status-warning/10 text-status-warning'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {violation.violationType}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <span className={`font-mono text-sm ${
                    isOverCapacity ? 'text-status-critical font-semibold' : 'text-foreground'
                  }`}>
                    {violation.vehicleCount}
                  </span>
                  <span className="text-muted-foreground"> / </span>
                  <span className="text-muted-foreground">{violation.capacity}</span>
                </TableCell>
                <TableCell className="text-center">
                  {violation.emergencyImpact ? (
                    <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-status-critical/10 text-status-critical">
                      YES
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">No</span>
                  )}
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <EvidenceIcon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground capitalize">
                      {violation.evidenceType}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                    violation.status === 'actioned'
                      ? 'bg-status-success/10 text-status-success'
                      : violation.status === 'reviewed'
                      ? 'bg-status-info/10 text-status-info'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {violation.status.charAt(0).toUpperCase() + violation.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
