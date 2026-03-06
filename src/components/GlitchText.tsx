import React from 'react';
import { useCurrentFrame } from 'remotion';

interface GlitchTextProps {
  text: string;
  fontSize: number;
  color?: string;
  fontFamily?: string;
  fontWeight?: number | string;
  glitchIntensity?: number;
  style?: React.CSSProperties;
}

/**
 * Text with cyberpunk glitch effect.
 * Glitch is fully frame-driven — no CSS animations.
 */
export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize,
  color = '#e8e8ff',
  fontFamily,
  fontWeight = 900,
  glitchIntensity = 0.5,
  style,
}) => {
  const frame = useCurrentFrame();

  // Pseudo-random glitch gate using two overlapping sin waves
  const rawGlitch =
    Math.sin(frame * 0.31) *
    Math.sin(frame * 7.13 + 0.8) *
    glitchIntensity;

  const isGlitching = Math.abs(rawGlitch) > 0.25;

  const offsetX = isGlitching ? rawGlitch * 8 : 0;
  const offsetXB = isGlitching
    ? Math.sin(frame * 5.7 + 1.5) * glitchIntensity * -5
    : 0;

  // Clip path slices for chromatic aberration feel
  const sliceY1 = 15 + Math.floor(Math.abs(Math.sin(frame * 0.42)) * 30);
  const sliceH = 10 + Math.floor(Math.abs(Math.sin(frame * 0.78)) * 15);

  const base: React.CSSProperties = {
    fontSize,
    fontFamily,
    fontWeight,
    lineHeight: 1.05,
    letterSpacing: '0.03em',
    display: 'block',
    ...style,
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Cyan aberration layer */}
      {isGlitching && (
        <div
          aria-hidden
          style={{
            ...base,
            color: '#00f5ff',
            position: 'absolute',
            top: 0,
            left: 0,
            transform: `translateX(${offsetX}px)`,
            opacity: 0.55,
            clipPath: `polygon(0 ${sliceY1}%, 100% ${sliceY1}%, 100% ${sliceY1 + sliceH}%, 0 ${sliceY1 + sliceH}%)`,
            pointerEvents: 'none',
          }}
        >
          {text}
        </div>
      )}

      {/* Magenta aberration layer */}
      {isGlitching && (
        <div
          aria-hidden
          style={{
            ...base,
            color: '#ff00d4',
            position: 'absolute',
            top: 0,
            left: 0,
            transform: `translateX(${offsetXB}px)`,
            opacity: 0.45,
            clipPath: `polygon(0 ${sliceY1 + sliceH + 5}%, 100% ${sliceY1 + sliceH + 5}%, 100% ${sliceY1 + sliceH * 2 + 5}%, 0 ${sliceY1 + sliceH * 2 + 5}%)`,
            pointerEvents: 'none',
          }}
        >
          {text}
        </div>
      )}

      {/* Main text */}
      <div style={{ ...base, color }}>{text}</div>
    </div>
  );
};
