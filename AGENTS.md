# Website Section Motion — Remotion

## Objective
Create a premium 12-second website section showcase using React, TypeScript and Remotion. Reveal the supplied assets in numbered order, assemble the three illustration layers, hold the complete composition for exactly two seconds, then continue their horizontal movement until they leave the canvas.

## Assets and layout
- Use `public/references/` (or copy the original `references/` directory there if necessary).
- Inspect `reference.png` and every asset before implementing.
- Read SVG viewBoxes and PNG dimensions, including transparent padding.
- Preserve original artwork, colors, proportions, perspective and transparency.
- Match the reference layout, scale, spacing and stacking order. Reveal order is not necessarily z-index order.
- Never render `reference.png` itself as a video layer or modify source assets.

## Composition
- ID: `AgentsSection`.
- Duration: 720 frames at 60 FPS (12 seconds).
- Use reference.png's native dimensions and aspect ratio; round to even dimensions for H.264 if needed.
- Clip moving artwork at the canvas boundaries.

## Timeline
| Asset / phase | Start frame | End boundary | Motion |
| --- | ---: | ---: | --- |
| 01.section-background.svg | 0 | 36 | Fade in |
| 02.corner-blur.png | 36 | 72 | Soft opacity reveal |
| 03.section-title.svg | 72 | 108 | Fade and subtle upward movement |
| 04.section-subtitle.svg | 108 | 144 | Fade and subtle upward movement |
| 05.top-layer.svg | 144 | 360 | Right to center, moving left |
| 06.mid-layer.svg | 168 | 360 | Left to center, moving right |
| 07.bottom-layer.svg | 192 | 360 | Right to center, moving left |
| Complete composition | 360 | 480 | Completely stationary |
| All three illustration layers | 480 | 720 | Continue in original directions until fully offscreen |

End boundaries are exclusive for phases; the final rendered frame is 719. Ensure the layers are fully offscreen by frame 719.

## Horizontal motion
- Top and bottom: start fully outside the right edge, move left into their reference positions, then continue left until fully outside the left edge.
- Middle: start fully outside the left edge, move right into its reference position, then continue right until fully outside the right edge.
- Each layer starts separately, but all arrive simultaneously at frame 360.
- Calculate independent start and exit offsets from actual asset bounds, final coordinates and canvas width. Do not assume a fixed travel distance.
- Keep vertical positions, scale, rotation and perspective constant throughout layer motion.
- Use smooth monotonic easing with zero velocity at the alignment point. Avoid springs, bounce, overshoot, snapping or reversing direction.
- Hold all layers at their exact reference coordinates during frames 360–479. No floating or secondary motion.
- Resume smoothly from rest at frame 480 and accelerate naturally. Keep moving in the same directions until all artwork is outside the canvas by frame 719.
- Keep background, blur, title and subtitle stationary and visible after their initial reveals, including throughout the exit.

## Implementation
- Use `AbsoluteFill`, `Img`, `staticFile`, `useCurrentFrame`, `useVideoConfig`, `interpolate` and `Easing` as appropriate.
- Drive all animation deterministically from frame values; no CSS transitions, timers or browser-dependent animations.
- Implement a reusable horizontal motion function with entrance, hold and exit phases. Clamp interpolation and ensure continuous positions and zero velocity at hold boundaries.
- Store layout coordinates, directions and timing constants centrally for easy adjustment.
- Register the composition in the existing Remotion root. Remove demo compositions if unnecessary.
- Do not modify unrelated repository files or source artwork.

## Validation
- Render a still at frame 420 and compare it visually with reference.png; correct discrepancies.
- Inspect frames 144, 168, 192, 359, 360, 420, 479, 480, 600 and 719 for correct motion, alignment and clipping.
- Verify that all three layers remain stationary during the two-second hold and are fully offscreen by frame 719.
- Run TypeScript checks and resolve errors.
- Render a preview MP4 to `out/agents-section.mp4` using H.264.
- Report composition dimensions, changed files, render command and remaining visual discrepancies. Do not claim visual verification unless performed.
