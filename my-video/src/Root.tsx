import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AgentsSection, durationInFrames } from "./Composition";

const heroHoldFrames = 108;
const sectionStart = 360;
// Native Y coordinate of the agents section in the full-page capture.
const sectionTop = 2135;

function BrowserToolbar() {
  return (
    <div
      style={{
        height: 42,
        display: "grid",
        gridTemplateColumns: "1fr 440px 1fr",
        alignItems: "center",
        background: "linear-gradient(#f7f5f2, #e6e2de)",
        boxShadow: "inset 0 -1px #cec9c4",
        padding: "0 16px",
      }}
    >
      <div style={{ display: "flex", gap: 8 }}>
        {["#e57c71", "#e7bb67", "#89b58c"].map((color) => (
          <span
            key={color}
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: color,
            }}
          />
        ))}
      </div>
      <div
        style={{
          backgroundColor: "#fbfaf9",
          border: "1px solid #d6d1cc",
          borderRadius: 7,
          textAlign: "center",
          lineHeight: "24px",
          font: "500 14px/24px Arial, sans-serif",
          color: "#57524e",
        }}
      >
        xulux
      </div>
    </div>
  );
}

function WebsiteIntro() {
  const frame = useCurrentFrame();
  const scrollY = interpolate(
    frame,
    [heroHoldFrames, sectionStart],
    [0, sectionTop],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.sin),
    },
  );
  const cameraEase = {
    easing: Easing.inOut(Easing.sin),
    extrapolateRight: "clamp",
  } as const;
  const angle = interpolate(
    frame,
    [0, heroHoldFrames, 195, 270, sectionStart - 1],
    [6, 6, 26, 26, 0],
    cameraEase,
  );
  const scale = interpolate(
    frame,
    [0, heroHoldFrames, 195, 270, sectionStart - 1],
    [0.81, 0.81, 0.75, 0.75, 1.01],
    cameraEase,
  );
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        perspective: 1900,
        background:
          "radial-gradient(ellipse at 32% 28%, #574940 0%, #302a28 48%, #171719 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -42,
          width: "100%",
          borderRadius: 13,
          overflow: "hidden",
          transformOrigin: "50% 52.7%",
          transform: `rotateY(${-angle}deg) rotateX(${angle * 0.16}deg) scale(${scale})`,
          boxShadow:
            "0 0 0 1px #e0d9d3, 3px 2px 0 1px #a59c94, 6px 4px 0 1px #675f59, 9px 6px 0 1px #413c39, 18px 34px 48px #0e0b0a88",
        }}
      >
        <BrowserToolbar />
        <div
          style={{ height: 730, overflow: "hidden", backgroundColor: "black" }}
        >
          <div
            style={{
              height: sectionTop,
              flexShrink: 0,
              overflow: "hidden",
              translate: `0 ${-scrollY}px`,
            }}
          >
            <Img
              src={staticFile("references/whole-site-reference.png")}
              style={{ display: "block", width: "100%" }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function WebsiteShowcase() {
  return (
    <>
      <Sequence name="Hero and page scroll" durationInFrames={sectionStart}>
        <WebsiteIntro />
      </Sequence>
      <Sequence name="Agents section" from={sectionStart}>
        <AgentsSection />
      </Sequence>
    </>
  );
}

export const RemotionRoot = () => (
  <Composition
    id="AgentsSection"
    component={WebsiteShowcase}
    width={1440}
    height={730}
    durationInFrames={sectionStart + durationInFrames}
    fps={60}
  />
);
