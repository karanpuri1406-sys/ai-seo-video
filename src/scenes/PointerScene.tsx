import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';
import { loadFont as loadOrbitron } from '@remotion/google-fonts/Orbitron';
import { loadFont as loadSpaceMono } from '@remotion/google-fonts/SpaceMono';
import { CyberpunkBackground } from '../components/Background';
import { GlitchText } from '../components/GlitchText';
import { HUDCorners } from '../components/HUDCorners';

const { fontFamily: orbitron } = loadOrbitron('normal', {
  weights: ['400', '700', '900'],
  subsets: ['latin'],
});
const { fontFamily: spaceMono } = loadSpaceMono('normal', {
  weights: ['400', '700'],
  subsets: ['latin'],
});

export interface BulletItem {
  text: string;
  prefix?: string; // e.g. "→" or "[!]"
}

export interface PointerSceneProps {
  sceneNumber: string;   // e.g. "#01"
  title: string;
  bullets: BulletItem[];
  accentColor?: string;
  sceneTag?: string;     // small label above number, e.g. "GEO — GENERATIVE ENGINE OPTIMIZATION"
}

const BULLET_INTERVAL = 48; // frames between each bullet appearing
const BULLETS_START = 44;   // frame at which first bullet appears

export const PointerScene: React.FC<PointerSceneProps> = ({
  sceneNumber,
  title,
  bullets,
  accentColor = '#00f5ff',
  sceneTag = '',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Number entrance ---
  const numSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const numScale = interpolate(numSpring, [0, 1], [0.4, 1]);
  const numOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Scene tag (tiny label above number) ---
  const tagOpacity = interpolate(frame, [5, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Title entrance ---
  const titleSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 20, stiffness: 180 },
  });
  const titleY = interpolate(titleSpring, [0, 1], [50, 0]);
  const titleOpacity = interpolate(frame, [12, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // --- Divider line expand ---
  const lineProgress = interpolate(frame, [28, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // --- Bullets: staggered spring per bullet ---
  const bulletAnimations = bullets.map((_, i) => {
    const startFrame = BULLETS_START + i * BULLET_INTERVAL;
    const bSpring = spring({
      frame: frame - startFrame,
      fps,
      config: { damping: 26, stiffness: 200 },
    });
    const x = interpolate(bSpring, [0, 1], [-60, 0]);
    const opacity = interpolate(frame, [startFrame, startFrame + 16], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return { x, opacity };
  });

  // Pulse on the accent decorations
  const pulse = 0.5 + Math.sin(frame * 0.1) * 0.2;

  return (
    <AbsoluteFill>
      <CyberpunkBackground variant="main" />
      <HUDCorners color={accentColor} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '70px 75px',
        }}
      >
        {/* Scene tag label */}
        {sceneTag && (
          <div
            style={{
              fontFamily: spaceMono,
              fontSize: 14,
              color: accentColor,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              opacity: tagOpacity * 0.65,
              marginBottom: 6,
              textShadow: `0 0 10px ${accentColor}`,
            }}
          >
            {sceneTag}
          </div>
        )}

        {/* Scene number */}
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 20,
            color: accentColor,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            opacity: numOpacity,
            transform: `scale(${numScale})`,
            transformOrigin: 'left center',
            marginBottom: 14,
            textShadow: `0 0 16px ${accentColor}`,
          }}
        >
          {sceneNumber}
        </div>

        {/* Main title */}
        <div
          style={{
            transform: `translateY(${titleY}px)`,
            opacity: titleOpacity,
            marginBottom: 10,
          }}
        >
          <GlitchText
            text={title}
            fontSize={66}
            color="#f0f0ff"
            fontFamily={orbitron}
            fontWeight={900}
            glitchIntensity={0.35}
            style={{
              textShadow: '0 0 20px rgba(240,240,255,0.3)',
              lineHeight: 1.08,
            }}
          />
        </div>

        {/* Neon divider line */}
        <div
          style={{
            width: `${lineProgress * 100}%`,
            height: 2,
            background: `linear-gradient(90deg, ${accentColor}, #ff00d4)`,
            boxShadow: `0 0 10px ${accentColor}, 0 0 20px rgba(255,0,212,0.4)`,
            marginBottom: 36,
            borderRadius: 2,
          }}
        />

        {/* Bullet points */}
        {bullets.map((bullet, i) => {
          const anim = bulletAnimations[i];
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 18,
                marginBottom: 22,
                transform: `translateX(${anim.x}px)`,
                opacity: anim.opacity,
              }}
            >
              {/* Diamond bullet marker */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 22,
                  height: 22,
                  marginTop: 4,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    transform: 'rotate(45deg)',
                    background: accentColor,
                    boxShadow: `0 0 8px ${accentColor}, 0 0 16px ${accentColor}`,
                    opacity: pulse,
                  }}
                />
              </div>

              {/* Bullet text */}
              <div
                style={{
                  fontFamily: spaceMono,
                  fontSize: 28,
                  color: '#c0c0df',
                  lineHeight: 1.55,
                }}
              >
                {bullet.prefix && (
                  <span
                    style={{
                      color: accentColor,
                      marginRight: 8,
                      textShadow: `0 0 10px ${accentColor}`,
                    }}
                  >
                    {bullet.prefix}
                  </span>
                )}
                {bullet.text}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* Vertical neon accent bar on left edge */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: '20%',
          width: 3,
          height: `${lineProgress * 60}%`,
          background: `linear-gradient(180deg, transparent, ${accentColor}, #ff00d4, transparent)`,
          boxShadow: `0 0 12px ${accentColor}`,
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};
