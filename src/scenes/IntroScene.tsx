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

// Typewriter helper - slices string by character count based on frame
function typewrite(text: string, frame: number, startFrame: number, speed = 1.5): string {
  const chars = Math.floor(Math.max(0, frame - startFrame) * speed);
  return text.slice(0, chars);
}

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // === HEADING: "AI REWROTE SEO" ===
  // Spring entrance from frame 15
  const headingSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 160 },
  });
  const headingY = interpolate(headingSpring, [0, 1], [60, 0]);
  const headingOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // === SUB TEXT ===
  const subSpring = spring({
    frame: frame - 50,
    fps,
    config: { damping: 22, stiffness: 140 },
  });
  const subY = interpolate(subSpring, [0, 1], [30, 0]);
  const subOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // === CALL LINE — typewriter ===
  const callText = typewrite('Most marketers are still playing the old game.', frame, 80, 1.8);

  // === Divider line ===
  const lineProgress = interpolate(frame, [38, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // === Blinking cursor for typewriter ===
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;
  const callFullText = 'Most marketers are still playing the old game.';
  const typewriterDone = callText.length >= callFullText.length;

  // === Logo / tag at bottom ===
  const tagOpacity = interpolate(frame, [130, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <CyberpunkBackground variant="intro" />
      <HUDCorners color={CYAN} />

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
        {/* Small label above heading */}
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 17,
            color: CYAN,
            letterSpacing: '0.45em',
            textTransform: 'uppercase',
            opacity: headingOpacity,
            marginBottom: 18,
            textShadow: `0 0 12px ${CYAN}`,
          }}
        >
          {'// AI_SEO_INTELLIGENCE //'}
        </div>

        {/* Main heading */}
        <div
          style={{
            transform: `translateY(${headingY}px)`,
            opacity: headingOpacity,
            marginBottom: 10,
          }}
        >
          <GlitchText
            text="AI REWROTE SEO."
            fontSize={100}
            color="#f0f0ff"
            fontFamily={orbitron}
            fontWeight={900}
            glitchIntensity={0.6}
            style={{
              textShadow: `0 0 20px rgba(240,240,255,0.4), 0 0 40px rgba(0,245,255,0.2)`,
              textAlign: 'center',
            }}
          />
        </div>

        {/* Neon divider */}
        <div
          style={{
            width: `${lineProgress * 420}px`,
            height: 2,
            background: `linear-gradient(90deg, ${CYAN}, ${MAGENTA}, ${CYAN})`,
            boxShadow: `0 0 12px ${CYAN}, 0 0 24px ${MAGENTA}`,
            marginBottom: 28,
            borderRadius: 2,
          }}
        />

        {/* Sub headline */}
        <div
          style={{
            transform: `translateY(${subY}px)`,
            opacity: subOpacity,
            fontFamily: orbitron,
            fontSize: 46,
            color: MAGENTA,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textShadow: `0 0 18px ${MAGENTA}, 0 0 40px rgba(255,0,212,0.3)`,
            marginBottom: 32,
            textAlign: 'center',
          }}
        >
          MOST PEOPLE HAVEN'T NOTICED YET.
        </div>

        {/* Typewriter call-out */}
        <div
          style={{
            fontFamily: spaceMono,
            fontSize: 25,
            color: '#9090b8',
            maxWidth: 680,
            lineHeight: 1.6,
            textAlign: 'center',
            minHeight: 48,
          }}
        >
          {callText}
          {!typewriterDone && cursorVisible && (
            <span style={{ color: CYAN, opacity: 0.9 }}>▌</span>
          )}
        </div>
      </AbsoluteFill>

      {/* Bottom tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: spaceMono,
          fontSize: 16,
          color: CYAN,
          letterSpacing: '0.3em',
          opacity: tagOpacity * 0.6,
          textTransform: 'uppercase',
        }}
      >
        4 THINGS THE TOP 1% KNOW ABOUT AI SEO
      </div>
    </AbsoluteFill>
  );
};
