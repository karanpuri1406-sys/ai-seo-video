import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

const CYAN = '#00f5ff';
const MAGENTA = '#ff00d4';
const GRID_SIZE = 54;

// Data characters cycling for the rain effect
const RAIN_CHARS = ['0', '1', '|', '/', '\\', '█', '▓', '░', '>', '<', '{', '}', '⬡', '◈'];

type BgVariant = 'intro' | 'main' | 'outro';

interface BackgroundProps {
  variant?: BgVariant;
}

export const CyberpunkBackground: React.FC<BackgroundProps> = ({ variant = 'main' }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const scanlineY = (frame * 4) % (height + 40);

  // 18 vertical data streams
  const streams = Array.from({ length: 18 }, (_, i) => {
    const xBase = (i / 18) * width + Math.sin(i * 2.1) * 20;
    const speed = 1.5 + Math.sin(i * 1.7) * 0.8;
    const charIndex = Math.floor((frame * speed * 0.4 + i * 3) % RAIN_CHARS.length);
    const y = ((frame * speed * 2.5 + i * (height / 18)) % (height + 60)) - 30;
    const opacity = 0.12 + Math.abs(Math.sin(frame * 0.05 + i * 0.4)) * 0.12;
    return { x: xBase, y, opacity, char: RAIN_CHARS[charIndex] };
  });

  // Pulse on accent lines
  const pulseLine = 0.4 + Math.sin(frame * 0.08) * 0.2;

  // Background gradient varies slightly by variant
  const bgColor =
    variant === 'intro'
      ? 'radial-gradient(ellipse at 30% 40%, #0d0030 0%, #04000f 60%, #000008 100%)'
      : variant === 'outro'
      ? 'radial-gradient(ellipse at 70% 60%, #200010 0%, #0a0005 60%, #000008 100%)'
      : 'radial-gradient(ellipse at 50% 50%, #08001e 0%, #04000c 70%, #000005 100%)';

  return (
    <AbsoluteFill style={{ background: bgColor }}>
      {/* Grid layer */}
      <AbsoluteFill>
        <svg
          width={width}
          height={height}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Vertical grid lines */}
          {Array.from({ length: Math.ceil(width / GRID_SIZE) + 1 }, (_, i) => (
            <line
              key={`v${i}`}
              x1={i * GRID_SIZE}
              y1={0}
              x2={i * GRID_SIZE}
              y2={height}
              stroke={CYAN}
              strokeWidth={0.4}
              strokeOpacity={0.07}
            />
          ))}

          {/* Horizontal grid lines */}
          {Array.from({ length: Math.ceil(height / GRID_SIZE) + 1 }, (_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={i * GRID_SIZE}
              x2={width}
              y2={i * GRID_SIZE}
              stroke={CYAN}
              strokeWidth={0.4}
              strokeOpacity={0.07}
            />
          ))}

          {/* Brighter intersection nodes at key grid points */}
          {Array.from({ length: 6 }, (_, row) =>
            Array.from({ length: 6 }, (_, col) => {
              const nodeOpacity = 0.15 + Math.abs(Math.sin(frame * 0.06 + row * 1.3 + col * 0.9)) * 0.15;
              return (
                <circle
                  key={`n${row}-${col}`}
                  cx={(col + 1) * (width / 7)}
                  cy={(row + 1) * (height / 7)}
                  r={2}
                  fill={CYAN}
                  opacity={nodeOpacity}
                />
              );
            })
          )}

          {/* Diagonal circuit accent - two angled lines */}
          <line
            x1={0}
            y1={height * 0.55}
            x2={width * 0.3}
            y2={height * 0.3}
            stroke={CYAN}
            strokeWidth={0.6}
            strokeOpacity={0.12}
          />
          <line
            x1={width}
            y1={height * 0.45}
            x2={width * 0.7}
            y2={height * 0.7}
            stroke={MAGENTA}
            strokeWidth={0.6}
            strokeOpacity={0.12}
          />
        </svg>
      </AbsoluteFill>

      {/* Moving scanline */}
      <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: scanlineY - 2,
            width: '100%',
            height: 3,
            background: `linear-gradient(90deg, transparent 0%, ${CYAN} 20%, ${MAGENTA} 50%, ${CYAN} 80%, transparent 100%)`,
            opacity: 0.18,
          }}
        />
        {/* Secondary fainter scanline offset */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: ((frame * 4 + height * 0.5) % (height + 40)),
            width: '100%',
            height: 1,
            background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)`,
            opacity: 0.08,
          }}
        />
      </AbsoluteFill>

      {/* Data rain streams */}
      <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
        {streams.map((s, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: s.x,
              top: s.y,
              color: CYAN,
              fontSize: 11,
              opacity: s.opacity,
              fontFamily: 'monospace',
              fontWeight: 700,
              lineHeight: 1,
              userSelect: 'none',
            }}
          >
            {s.char}
          </div>
        ))}
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 48,
          right: 48,
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, ${CYAN} 20%, ${MAGENTA} 50%, ${CYAN} 80%, transparent 100%)`,
          opacity: pulseLine,
          boxShadow: `0 0 8px ${CYAN}`,
        }}
      />

      {/* Bottom accent line */}
      <div
        style={{
          position: 'absolute',
          bottom: 44,
          left: 48,
          right: 48,
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, ${MAGENTA} 20%, ${CYAN} 50%, ${MAGENTA} 80%, transparent 100%)`,
          opacity: pulseLine,
          boxShadow: `0 0 8px ${MAGENTA}`,
        }}
      />
    </AbsoluteFill>
  );
};
