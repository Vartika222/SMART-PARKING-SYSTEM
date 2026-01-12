import { useMemo } from 'react';
import { SpilloverHeatmapCell } from '@/types/spillover';

interface SpilloverHeatmapProps {
  cells: SpilloverHeatmapCell[];
  gridSize?: number;
  onCellClick?: (cell: SpilloverHeatmapCell) => void;
}

const getHeatColor = (intensity: number): string => {
  if (intensity === 0) return 'hsl(var(--muted) / 0.3)';
  if (intensity < 20) return 'hsl(142 71% 45% / 0.5)'; // green
  if (intensity < 40) return 'hsl(60 92% 50% / 0.6)'; // yellow
  if (intensity < 60) return 'hsl(38 92% 50% / 0.7)'; // orange
  if (intensity < 80) return 'hsl(15 84% 55% / 0.8)'; // red-orange
  return 'hsl(0 84% 55% / 0.9)'; // red
};

export const SpilloverHeatmap = ({
  cells,
  gridSize = 20,
  onCellClick,
}: SpilloverHeatmapProps) => {
  const gridCells = useMemo(() => {
    return cells.map((cell) => ({
      ...cell,
      color: getHeatColor(cell.intensity),
    }));
  }, [cells]);

  return (
    <div className="relative aspect-square w-full max-w-[500px] mx-auto">
      {/* Grid overlay */}
      <div
        className="grid gap-0.5 w-full h-full bg-muted/20 rounded-lg overflow-hidden p-1"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {gridCells.map((cell) => (
          <button
            key={`${cell.x}-${cell.y}`}
            onClick={() => onCellClick?.(cell)}
            className="rounded-sm transition-all duration-200 hover:ring-2 hover:ring-primary hover:z-10 focus:outline-none focus:ring-2 focus:ring-primary"
            style={{ backgroundColor: cell.color }}
            title={`Events: ${cell.eventCount} | Intensity: ${cell.intensity}%`}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="absolute -bottom-10 left-0 right-0 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <span>Low</span>
        <div className="flex gap-0.5">
          <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'hsl(142 71% 45% / 0.5)' }} />
          <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'hsl(60 92% 50% / 0.6)' }} />
          <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'hsl(38 92% 50% / 0.7)' }} />
          <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'hsl(15 84% 55% / 0.8)' }} />
          <div className="w-4 h-3 rounded-sm" style={{ backgroundColor: 'hsl(0 84% 55% / 0.9)' }} />
        </div>
        <span>High</span>
      </div>
    </div>
  );
};
