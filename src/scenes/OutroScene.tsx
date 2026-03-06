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

const CYAN = '#00f5ff';
const MAGENTA = '#ff00d4';
const YELLOW = '#f5e642';

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line 1 entrance
  const line1Spring = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const line1Y = interpolate(line1Spring, [0, 1], [50, 0]);
  const line1Opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 2 entrance
  const line2Spring = spring({ frame: frame - 20, fps, config: { damping: 18, stiffness: 150 } });
  const line2Y = interpolate(line2Spring, [0, 1], [40, 0]);
  const line2Opacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Divider
  const lineProgress = interpolate(frame, [35, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // CTA entrance
  const ctaSpring = spring({ frame: frame - 55, fps, config: { damping: 22, stiffness: 170 } });
  const ctaScale = interpolate(ctaSpring, [0, 1], [0.6, 1]);
  const ctaOpacity = interpolate(frame, [55, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // CTA box glow pulse
  const glowPulse = 0.6 + Math.sin(frame * 0.14) * 0.3;

  // Bottom follow line
  const followOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CyberpunkBackground variant="outro" />
      <HUDCorners color={MAGENTA} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 70px',
          textAlign: 'center',
        }}
      >
        {/* Main statement line 1 */}
        <div
          style={{
            transform: `translateY(${line1Y}px)`,
            opacity: line1Opacity,
            marginBottom: 8,
          }}
        >
          <GlitchText
            text="THE ALGORITHM"
            fontSize={84}
            color="#f0f0ff"
            fontFamily={orbitron}
            fontWeight={900}
            glitchIntensity={0.55}
            style={{
              textShadow: '0 0 30px rgba(240,240,255,0.35)',
              textAlign: 'center',
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            transform: `translateY(${line2Y}px)`,
            opacity: line2Opacity,
            marginBottom: 16,
          }}
        >
          <GlitchText
            text="LEARNED TO THINK."
            fontSize={84}
            color={CYAN}
            fontFamily={orbitron}
            fontWeight={900}
            glitchIntensity={0.4}
            style={{
              textShadow: `0 0 20px ${CYAN}, 0 0 40px rgba(0,245,255,0.4)`,
              textAlign: 'center',
              display: 'block',
            }}
          />
        </div>

        {/* Divider */}
        <div
          style={{
            width: `${lineProgress * 380}px`,
            height: 2,
            background: `linear-gradient(90deg, ${MAGENTA}, ${CYAN}, ${MAGENTA})`,
            boxShadow: `0 0 14px ${CYAN}`,
            marginBottom: 32,
            borderRadius: 2,
          }}
        />

        {/* Subline */}
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 27,
            color: '#8888aa',
            marginBottom: 40,
            letterSpacing: '0.04em',
            opacity: line2Opacity,
          }}
        >
          Adapt now — or lose ground to those who did.
        </div>

        {/* CTA button */}
        <div
          style={{
            transform: `scale(${ctaScale})`,
            opacity: ctaOpacity,
          }}
        >
          <div
            style={{
              fontFamily: orbitron,
              fontSize: 26,
              fontWeight: 700,
              color: '#000008',
              background: `linear-gradient(135deg, ${CYAN}, ${MAGENTA})`,
              padding: '18px 48px',
              borderRadius: 4,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              boxShadow: `0 0 20px ${CYAN}, 0 0 40px rgba(0,245,255,${glowPulse * 0.4}), 0 0 80px rgba(255,0,212,0.2)`,
            }}
          >
            FOLLOW FOR MORE AI SEO
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 62,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: spaceMono,
          fontSize: 15,
          color: YELLOW,
          letterSpacing: '0.3em',
          opacity: followOpacity * 0.55,
          textTransform: 'uppercase',
        }}
      >
        // AI_SEO_INTELLIGENCE — EVERY WEEK //
      </div>
    </AbsoluteFill>
  );
};
