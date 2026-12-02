import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const holdStart = 948;
const exitStart = holdStart + 120;
const exitDuration = 264;
export const durationInFrames = exitStart + exitDuration;
const fadeStart = durationInFrames - 68;
const revealDuration = 36;
const rowFadeFrames = 12;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const stationary = {
  background: {
    file: "01.section-background.svg",
    x: 0,
    y: 0,
    start: 0,
    rise: 0,
  },
  blur: { file: "02.corner-blur.png", x: 0, y: 0, start: 36, rise: 0 },
  title: {
    file: "03.section-title.svg",
    x: 328.5,
    y: 79.5,
    start: 72,
    rise: 8,
  },
  subtitle: {
    file: "04.section-subtitle.svg",
    x: 485,
    y: 143,
    start: 108,
    rise: 6,
  },
};

const rows = {
  top: {
    file: "05.top-layer.svg",
    x: -801,
    y: 221,
    width: 3046,
    start: 144,
    direction: "left",
  },
  middle: {
    file: "06.mid-layer.svg",
    x: -882,
    y: 382,
    width: 3208,
    start: 164,
    direction: "right",
  },
  bottom: {
    file: "07.bottom-layer.svg",
    x: -801,
    y: 543,
    width: 3046,
    start: 184,
    direction: "left",
  },
} as const;

type Row = (typeof rows)[keyof typeof rows];

function horizontalPosition(frame: number, row: Row, canvasWidth: number) {
  const movesLeft = row.direction === "left";
  if (frame < holdStart) {
    return interpolate(
      frame,
      [row.start, holdStart],
      [movesLeft ? 0 : canvasWidth - row.width, row.x],
      {
        ...clamp,
        easing: Easing.bezier(0.35, 0.43, 0.88, 1),
      },
    );
  }
  if (frame < exitStart) return row.x;
  return interpolate(
    frame,
    [exitStart, durationInFrames - 1],
    [row.x, movesLeft ? canvasWidth - row.width : 0],
    {
      ...clamp,
      easing: Easing.bezier(0.08, 0, 0.6, 0.52),
    },
  );
}

function MovingRow({ row }: { row: Row }) {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const x = horizontalPosition(frame, row, width);
  return (
    <Img
      src={staticFile("references/" + row.file)}
      style={{
        position: "absolute",
        left: 0,
        top: row.y,
        width: row.width,
        opacity: interpolate(
          frame,
          [row.start - 1, row.start + rowFadeFrames - 1],
          [0, 1],
          clamp,
        ),
        translate: `${x}px 0`,
      }}
    />
  );
}

function titleBlink(frame: number) {
  const revealEnd = stationary.title.start + revealDuration;
  if (frame < revealEnd || (frame >= holdStart && frame < exitStart)) return 1;
  const elapsed = frame - (frame >= exitStart ? exitStart : revealEnd);
  const cycleFrames = (holdStart - revealEnd) / 4;
  const dimming = (1 - Math.cos((2 * Math.PI * elapsed) / cycleFrames)) / 2;
  return interpolate(dimming, [0, 1], [1, 0.22]);
}

function Reveal({ asset }: { asset: typeof stationary.title }) {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [asset.start, asset.start + revealDuration],
    [0, 1],
    {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    },
  );
  return (
    <Img
      src={staticFile("references/" + asset.file)}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        opacity:
          asset === stationary.title ? progress * titleBlink(frame) : progress,
        translate: `${asset.x}px ${asset.y + asset.rise * (1 - progress)}px`,
      }}
    />
  );
}

export function AgentsSection() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "black" }}>
      <Reveal asset={stationary.background} />
      <MovingRow row={rows.top} />
      <MovingRow row={rows.middle} />
      <MovingRow row={rows.bottom} />
      <Reveal asset={stationary.blur} />
      <Reveal asset={stationary.title} />
      <Reveal asset={stationary.subtitle} />
      <AbsoluteFill
        style={{
          backgroundColor: "black",
          opacity: interpolate(
            frame,
            [fadeStart, durationInFrames - 1],
            [0, 1],
            {
              ...clamp,
              easing: Easing.inOut(Easing.sin),
            },
          ),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
}
