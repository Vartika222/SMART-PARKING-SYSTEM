import { SpilloverEvent, SpilloverAggregation, SpilloverHotspot, SpilloverHeatmapCell } from '@/types/spillover';

// Delhi coordinates centered around municipal areas
const BASE_LAT = 28.6139;
const BASE_LNG = 77.2090;

const streetNames = [
  'Connaught Place',
  'Karol Bagh Main Road',
  'Chandni Chowk',
  'Lajpat Nagar Market',
  'Sarojini Nagar',
  'Khan Market',
  'Nehru Place',
  'Rajouri Garden',
  'Dwarka Sector 12',
  'Greater Kailash',
];

const lotIds = ['LOT-001', 'LOT-002', 'LOT-003', 'LOT-004', 'LOT-005'];

const eventTypes: SpilloverEvent['eventType'][] = [
  'illegal_parking',
  'queue_formation',
  'double_parking',
  'sidewalk_blocking',
];

const severities: SpilloverEvent['severity'][] = ['low', 'medium', 'high', 'critical'];

// Generate random events for the past 7 days
export const generateMockSpilloverEvents = (count: number = 150): SpilloverEvent[] => {
  const events: SpilloverEvent[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const hoursAgo = Math.random() * 168; // 7 days in hours
    const timestamp = new Date(now.getTime() - hoursAgo * 60 * 60 * 1000);

    events.push({
      id: `SPL-${String(i + 1).padStart(5, '0')}`,
      timestamp,
      latitude: BASE_LAT + (Math.random() - 0.5) * 0.1,
      longitude: BASE_LNG + (Math.random() - 0.5) * 0.1,
      severity: severities[Math.floor(Math.random() * severities.length)],
      eventType: eventTypes[Math.floor(Math.random() * eventTypes.length)],
      vehicleCount: Math.floor(Math.random() * 8) + 1,
      duration: Math.floor(Math.random() * 120) + 5,
      lotId: lotIds[Math.floor(Math.random() * lotIds.length)],
      streetName: streetNames[Math.floor(Math.random() * streetNames.length)],
      resolved: Math.random() > 0.3,
    });
  }

  return events.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

// Generate heatmap grid data
export const generateHeatmapGrid = (events: SpilloverEvent[], gridSize: number = 20): SpilloverHeatmapCell[] => {
  const cells: SpilloverHeatmapCell[] = [];
  const latRange = 0.1;
  const lngRange = 0.1;

  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      const cellLat = BASE_LAT - latRange / 2 + (x / gridSize) * latRange;
      const cellLng = BASE_LNG - lngRange / 2 + (y / gridSize) * lngRange;
      const cellLatRange = latRange / gridSize;
      const cellLngRange = lngRange / gridSize;

      const cellEvents = events.filter(
        (e) =>
          e.latitude >= cellLat &&
          e.latitude < cellLat + cellLatRange &&
          e.longitude >= cellLng &&
          e.longitude < cellLng + cellLngRange
      );

      const intensity = Math.min(100, cellEvents.length * 15);

      cells.push({
        x,
        y,
        intensity,
        eventCount: cellEvents.length,
        latitude: cellLat,
        longitude: cellLng,
      });
    }
  }

  return cells;
};

// Generate aggregation data for the past 7 days
export const generateAggregationData = (): SpilloverAggregation[] => {
  const aggregations: SpilloverAggregation[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    aggregations.push({
      date: date.toISOString().split('T')[0],
      totalEvents: Math.floor(Math.random() * 30) + 10,
      avgDuration: Math.floor(Math.random() * 45) + 15,
      peakHour: Math.floor(Math.random() * 12) + 8,
      hotspotCount: Math.floor(Math.random() * 5) + 2,
      bySeverity: {
        low: Math.floor(Math.random() * 10) + 2,
        medium: Math.floor(Math.random() * 8) + 3,
        high: Math.floor(Math.random() * 5) + 1,
        critical: Math.floor(Math.random() * 3),
      },
      byType: {
        illegal_parking: Math.floor(Math.random() * 12) + 5,
        queue_formation: Math.floor(Math.random() * 8) + 2,
        double_parking: Math.floor(Math.random() * 6) + 1,
        sidewalk_blocking: Math.floor(Math.random() * 4) + 1,
      },
    });
  }

  return aggregations;
};

// Generate hotspot data
export const generateHotspots = (): SpilloverHotspot[] => {
  return streetNames.slice(0, 6).map((name, i) => ({
    id: `HS-${String(i + 1).padStart(3, '0')}`,
    latitude: BASE_LAT + (Math.random() - 0.5) * 0.08,
    longitude: BASE_LNG + (Math.random() - 0.5) * 0.08,
    name,
    eventFrequency: Math.floor(Math.random() * 25) + 5,
    avgSeverity: Math.random() * 3 + 1,
    lastEvent: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
  }));
};

// Export pre-generated data
export const mockSpilloverEvents = generateMockSpilloverEvents(150);
export const mockHeatmapGrid = generateHeatmapGrid(mockSpilloverEvents);
export const mockAggregations = generateAggregationData();
export const mockHotspots = generateHotspots();
