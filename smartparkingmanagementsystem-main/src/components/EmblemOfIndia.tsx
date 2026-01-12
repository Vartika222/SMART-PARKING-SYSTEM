import React from 'react';

interface EmblemOfIndiaProps {
  className?: string;
  size?: number;
}

export const EmblemOfIndia: React.FC<EmblemOfIndiaProps> = ({ className = '', size = 40 }) => {
  return (
    <svg
      viewBox="0 0 100 120"
      width={size}
      height={size * 1.2}
      className={className}
      fill="currentColor"
    >
      {/* Base/Abacus */}
      <ellipse cx="50" cy="110" rx="35" ry="6" opacity="0.9" />
      <rect x="15" y="100" width="70" height="12" rx="2" />
      
      {/* Dharma Chakra (Wheel) */}
      <circle cx="50" cy="85" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="50" cy="85" r="3" />
      {[...Array(24)].map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="85"
          x2={50 + Math.cos((i * 15 * Math.PI) / 180) * 9}
          y2={85 + Math.sin((i * 15 * Math.PI) / 180) * 9}
          stroke="currentColor"
          strokeWidth="0.8"
        />
      ))}
      
      {/* Bull (Left) */}
      <g transform="translate(20, 70) scale(0.4)">
        <ellipse cx="15" cy="25" rx="12" ry="8" />
        <ellipse cx="5" cy="22" rx="5" ry="4" />
        <rect x="8" y="30" width="3" height="10" rx="1" />
        <rect x="18" y="30" width="3" height="10" rx="1" />
      </g>
      
      {/* Horse (Right) */}
      <g transform="translate(60, 70) scale(0.4)">
        <ellipse cx="15" cy="25" rx="12" ry="8" />
        <ellipse cx="25" cy="18" rx="5" ry="6" />
        <rect x="8" y="30" width="3" height="10" rx="1" />
        <rect x="18" y="30" width="3" height="10" rx="1" />
      </g>
      
      {/* Central Lion Capital */}
      {/* Back Lions (simplified) */}
      <ellipse cx="35" cy="50" rx="10" ry="14" />
      <ellipse cx="65" cy="50" rx="10" ry="14" />
      
      {/* Central/Front Lion */}
      <ellipse cx="50" cy="45" rx="15" ry="18" />
      
      {/* Lion Heads */}
      <circle cx="35" cy="35" r="8" />
      <circle cx="65" cy="35" r="8" />
      <circle cx="50" cy="28" r="10" />
      
      {/* Manes */}
      <ellipse cx="50" cy="22" rx="8" ry="5" opacity="0.8" />
      <ellipse cx="35" cy="30" rx="6" ry="4" opacity="0.8" />
      <ellipse cx="65" cy="30" rx="6" ry="4" opacity="0.8" />
      
      {/* Lion facial features - Front Lion */}
      <circle cx="47" cy="26" r="1.5" fill="hsl(var(--background))" />
      <circle cx="53" cy="26" r="1.5" fill="hsl(var(--background))" />
      <ellipse cx="50" cy="30" rx="2" ry="1.5" fill="hsl(var(--background))" />
      
      {/* Crown/Top ornament */}
      <ellipse cx="50" cy="14" rx="6" ry="3" />
      <ellipse cx="50" cy="10" rx="3" ry="2" />
    </svg>
  );
};
