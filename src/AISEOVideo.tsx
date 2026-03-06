import React from 'react';
// eslint-disable-next-line @typescript-eslint/no-deprecated
import { Audio, useCurrentFrame, useVideoConfig, interpolate, staticFile } from 'remotion';
import { TransitionSeries, linearTiming, springTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { wipe } from '@remotion/transitions/wipe';
import { IntroScene } from './scenes/IntroScene';
import { PointerScene } from './scenes/PointerScene';
import { OutroScene } from './scenes/OutroScene';

// === Scene durations ===
// Total target: 1200 frames = 40s @ 30fps
// With 5 transitions of 10 frames each (5 × 10 = 50 removed frames)
// Scene sum must = 1250 to yield 1200 total

export const SCENE_DURATIONS = {
  intro: 200,   // 6.67s
  scene1: 230,  // 7.67s
  scene2: 230,  // 7.67s
  scene3: 230,  // 7.67s
  scene4: 230,  // 7.67s
  outro: 130,   // 4.33s
} as const;
// Sum = 1250, total after 5×10 transitions = 1200 ✓

const TRANSITION_FRAMES = 10;

const MusicTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const fadeFrames = fps; // 1 second fade in / out

  const volume = interpolate(
    frame,
    [0, fadeFrames, durationInFrames - fadeFrames, durationInFrames],
    [0, 0.38, 0.38, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <Audio
      src={staticFile('music.mp3')}
      volume={volume}
      loop
    />
  );
};

export const AISEOVideo: React.FC = () => {
  return (
    <>
      <MusicTrack />

      <TransitionSeries>
        {/* ── Scene 0: Hook / Intro ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro} premountFor={30}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ── Scene 1: GEO — Generative Engine Optimization ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene1} premountFor={30}>
          <PointerScene
            sceneNumber="#01 / 04"
            sceneTag="GEO — GENERATIVE ENGINE OPTIMIZATION"
            title="OPTIMIZE FOR AI CITATIONS"
            accentColor="#00f5ff"
            bullets={[
              { text: "ChatGPT and Perplexity pull from sources. Be the source.", prefix: "→" },
              { text: "Put the direct answer in sentence 1. Every. Time.", prefix: "→" },
              { text: "Structure: Question → Answer → Evidence. AI crawlers reward this.", prefix: "→" },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ── Scene 2: Entity Footprint ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene2} premountFor={30}>
          <PointerScene
            sceneNumber="#02 / 04"
            sceneTag="KNOWLEDGE GRAPH — ENTITY SIGNALS"
            title="BUILD YOUR ENTITY FOOTPRINT"
            accentColor="#ff00d4"
            bullets={[
              { text: "Google's AI reads entities — not keyword strings.", prefix: "→" },
              { text: "Get mentioned: Wikipedia, news outlets, Crunchbase, LinkedIn.", prefix: "→" },
              { text: "Each mention = a node in Google's Knowledge Graph. More nodes = more trust.", prefix: "→" },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ── Scene 3: Passage-Level Indexing ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene3} premountFor={30}>
          <PointerScene
            sceneNumber="#03 / 04"
            sceneTag="PASSAGE INDEXING — PARAGRAPH-LEVEL RANKING"
            title="PASSAGE INDEXING IS REAL"
            accentColor="#f5e642"
            bullets={[
              { text: "Google ranks individual paragraphs, not just full pages.", prefix: "→" },
              { text: "One weak section tanks the whole URL's ranking.", prefix: "→" },
              { text: "Write every paragraph like it's competing on its own.", prefix: "→" },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: 'from-left' })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ── Scene 4: Semantic Vectors ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene4} premountFor={30}>
          <PointerScene
            sceneNumber="#04 / 04"
            sceneTag="VECTOR EMBEDDINGS — SEMANTIC SEARCH"
            title="VECTORS KILLED KEYWORDS"
            accentColor="#00ff88"
            bullets={[
              { text: "AI ranks by semantic meaning — not keyword frequency.", prefix: "→" },
              { text: "Co-occurring related terms outperform exact-match stuffing.", prefix: "→" },
              { text: "Topic clusters beat keyword lists. Cover the concept, not the phrase.", prefix: "→" },
            ]}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* ── Scene 5: Outro ── */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.outro} premountFor={30}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </>
  );
};
