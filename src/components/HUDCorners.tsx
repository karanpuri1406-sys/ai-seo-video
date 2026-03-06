import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface HUDCornersProps {
  color?: string;
  size?: number;
  thickness?: number;
  opacity?: number;
}

/**
 * HUD-style corner brackets — common in cyberpunk / anime UI.
 * Animate in from frame 0.
 */
export const HUDCorners: React.FC<HUDCornersProps> = ({
  color = '#00f5ff',
  size = 28,
  thickness = 2,
  opacity = 0.7,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cornerStyle = (
    top?: boolean,
    left?: boolean
  ): React.CSSProperties => ({
    position: 'absolute',
    top: top ? 60 : undefined,
    bottom: top ? undefined : 60,
    left: left ? 54 : undefined,
    right: left ? undefined : 54,
    width: size * progress,
    height: size * progress,
    borderTop: top ? `${thickness}px solid ${color}` : 'none',
    borderBottom: top ? 'none' : `${thickness}px solid ${color}`,
    borderLeft: left ? `${thickness}px solid ${color}` : 'none',
    borderRight: left ? 'none' : `${thickness}px solid ${color}`,
    opacity: opacity * progress,
    boxShadow: `0 0 6px ${color}`,
  });

  // Pulsing dot inside each corner
  const dotPulse = 0.4 + Math.sin(frame * 0.12) * 0.3;

  return (
    <>
      <div style={cornerStyle(true, true)} />
      <div style={cornerStyle(true, false)} />
      <div style={cornerStyle(false, true)} />
      <div style={cornerStyle(false, false)} />

      {/* Pulse dots at exact corners */}
      {[
        { top: 60, left: 54 },
        { top: 60, right: 54 },
        { bottom: 60, left: 54 },
        { bottom: 60, right: 54 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            ...pos,
            width: 4,
            height: 4,
            borderRadius: '50%',
            background: color,
            opacity: dotPulse * progress,
            boxShadow: `0 0 8px ${color}, 0 0 16px ${color}`,
          }}
        />
      ))}
    </>
  );
};
