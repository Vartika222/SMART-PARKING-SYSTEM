// Spillover Event Types for Illegal Parking Detection

export interface SpilloverEvent {
  id: string;
  timestamp: Date;
  latitude: number;
  longitude: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  eventType: 'illegal_parking' | 'queue_formation' | 'double_parking' | 'sidewalk_blocking';
  vehicleCount: number;
  duration: number; // minutes
  lotId: string;
  streetName: string;
  resolved: boolean;
  imageUrl?: string;
}

export interface SpilloverHeatmapCell {
  x: number;
  y: number;
  intensity: number; // 0-100
  eventCount: number;
  latitude: number;
  longitude: number;
}

export interface SpilloverAggregation {
  date: string;
  totalEvents: number;
  avgDuration: number;
  peakHour: number;
  hotspotCount: number;
  bySeverity: {
    low: number;
    medium: number;
    high: number;
    critical: number;
  };
  byType: {
    illegal_parking: number;
    queue_formation: number;
    double_parking: number;
    sidewalk_blocking: number;
  };
}

export interface SpilloverHotspot {
  id: string;
  latitude: number;
  longitude: number;
  name: string;
  eventFrequency: number;
  avgSeverity: number;
  lastEvent: Date;
}
