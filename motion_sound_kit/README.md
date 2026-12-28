# Motion and sound kit

Animations, sound effects, AI voice and calm music from the AI Growth Pilot reel kit, ready to add to another Remotion project. Watch `preview.mp4` first (with sound).

## What is inside

| Folder | What it holds |
|---|---|
| `src/` | 19 animations, a sound player and a demo of everything |
| `public/sfx/` | 30 sound effects (22 here, 8 simpler ones in `classic/`) |
| `public/music/` | `calm_piano.mp3` (the approved calm music), 3 brand tracks, 2 logo sounds |
| `voice/` | Script to AI voiceover, with the time of every word; 6 voice samples |
| `make/` | Code that made the effects and the calm music, to change or lengthen them |
| `MOTION_PLAYBOOK.md` | Which animation to use for which line |

The sounds and music were made in code, so there is nothing to license. Fonts (DM Sans, Playfair Display) load free from Google Fonts. Remotion itself is free for individuals and small companies: https://www.remotion.dev/docs/license/pricing

## The easy way: let Claude add it

Copy the whole `motion_sound_kit` folder into your other project, open that project in Claude Code and paste:

```text
Add the motion_sound_kit folder to this Remotion project. Read motion_sound_kit/README.md and follow "Add it by hand".
Do not change or overwrite any of my existing files except to register the demo. If something with the same name exists, ask me first.
Then render the MotionSoundDemo composition, check that it has sound, and show it to me.
```

## Add it by hand

1. Copy `src/` to `<your project>/src/motion_sound_kit/`.
2. Copy `public/` to `<your project>/public/motion_sound_kit/`.
3. In the project, run `npx remotion add @remotion/google-fonts @remotion/media`.
4. Register the demo inside your Root component:

```tsx
import {DEMO_FRAMES, MotionSoundDemo} from './motion_sound_kit';

<Composition id="MotionSoundDemo" component={MotionSoundDemo} durationInFrames={DEMO_FRAMES} width={1080} height={1920} fps={30} />
```

Built and tested on Remotion 4.0.551, for vertical 1080 x 1920 video at 30 fps. Other sizes need the positions adjusted.

## Use it

```tsx
import {CalmMusic, Pill, Sfx} from './motion_sound_kit';

<CalmMusic />
<Pill at={20} tone="good">Booked</Pill>
<Sfx move="Pill" at={20} />          {/* the matching sound */}
<Sfx name="success" at={45} />       {/* or choose one */}
```

`at` is the frame where it starts (30 frames = 1 second). `volume={0.8}` on `Sfx` makes a sound 20% quieter.

### Matching sound for each animation

| Animation | Sound |
|---|---|
| `SoftText` | `tick` |
| `HeadlinePair` | `whoosh` |
| `MarkBox` | `pop` |
| `Odometer` | `count` |
| `Cascade` | `air` |
| `MorphBox` | `slide` |
| `FocusRing` | `tick` |
| `StrikeOut` | `clash` |
| `Pill` | `ding` |
| `Connector` | `draw` |
| `DotDraw` | `shimmer` |
| `ExplodedLayers` | `drop` |
| `HangingTag` | `fly` |
| `GlowEdge` | `typelong` |
| `HalftoneBurst` | `thud` |
| `WipeBar` | `whoosh` |
| `FrameWall` | `riser` |
| `Swarm` | `fly` |
| `ColourRoom` | `air` |

All sound names: air, whoosh, fly, slide, riser, pop, drop, tap, tick, type, typelong, count, draw, ding, reply, clash, error, thud, shimmer, success, camera, doorbell, and classic/chime, classic/error, classic/impact, classic/ping, classic/pop, classic/sparkle, classic/typing, classic/whoosh.

## Change the colours

Edit `C` at the top of `src/theme.tsx`. A few demo scenes and gradients also use their own shades of blue.

## Make an AI voiceover

Needs Python 3.10 or newer, FFmpeg, and a free Gemini key from https://aistudio.google.com/apikey

1. Run `pip install -r requirements.txt`.
2. Copy `.env.example` to `.env` and put your key in it. Never share `.env`. This folder does not contain a key.
3. Write one spoken line per row in a text file, then run `python voice/say.py script.txt my_voice`.

You get `voice.wav` and `voice.json` (when each word is spoken, in seconds). A frame is seconds x 30, so animations and sounds can land on a word. Add `--voice Kore` for another voice; samples are in `voice/samples/`. The first run downloads a speech model.

## Longer calm music

`python make/make_effects.py 120` makes a 120-second version and rebuilds the effects.
