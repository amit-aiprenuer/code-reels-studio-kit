# Motion playbook

What we learned from the clips in `C:\AIGrowthPilot\AI Video Editor\References`, and the reusable moves built from it.

- Code: `remotion/src/kit/motion.tsx`
- One example scene per move: `remotion/src/lab/MotionLab.tsx` (compositions `Lab-<Name>`, or `MotionLab` for all)
- Video of every move with its name on screen: `brand_preview/motion_lab.mp4`

Only movement, timing and layout ideas come from the references. Their logos, footage, people, artwork and wording are not used and must not be copied into a reel.

## Rules that make it feel like the references

1. **Fast travel, soft landing.** The measured moves cover most of their distance in 3 to 5 frames (0.10 to 0.17 s), overshoot a little, and are still by about 15 to 18 frames. Use `snap` for this and `glide` for large cards and camera moves. A slow, even ease looks like a slideshow.
2. **Turn one thing into the next.** A card becomes a button, the button becomes a result (`MorphBox`). Prefer this to a cut whenever the next idea grows out of the last.
3. **Every new phrase changes the picture.** The cuts measured in the edited clips come 1 to 5 s apart in most places, on the end of a phrase. Within a shot, something new arrives with the word being spoken.
4. **One hero at a time.** Large empty margins, one object, one accent colour. When a new hero arrives, the old one blurs, shrinks or leaves.
5. **Blur only while moving.** Blur in proportion to speed, none once landed (`speedBlur`).
6. **Two type voices.** A small serif italic lead-in, then one huge bold word. Never two huge words at once.
7. **Accent colour on arrival.** New letters arrive in blue or cyan and cool to navy in about 10 frames (`SoftText`).
8. **Show the action.** A cursor clicks the thing, then the thing reacts 2 to 4 frames later.
9. **Hold the result.** After it lands, leave the finished state still for at least 0.5 s so it can be read.
10. **Rounded boxes only.** Any colour behind text has curved corners and even room around the letters. Use `MarkBox`; no square rectangles.

## Which move for which line

| The line says | Use | Notes |
|---|---|---|
| A hook or a claim in one word | `HeadlinePair` | `mark` adds the rounded highlight box (`MarkBox`). One per reel, two at most |
| A number | `Odometer` | Start it on the word before the number. Numbers over 10 need a source |
| "Stop doing this", the old way | `StrikeOut` | Let the list be read first, then strike |
| It happened / it failed | `Pill` | `good` is cyan with a tick, `bad` is red with a cross |
| Click, send, done | `MorphBox` + `Cursor` | Two or three shapes |
| "Out of all of these, this one" | Search scene in the lab | Moving list, lens, blur, best match |
| One thing leads to several | `Connector` + `Pill` | Draw the line first, then the card |
| Going through a list of cards | `FocusRing` | About 13 frames per stop, or on each spoken word |
| "It is made of these parts" | `ExplodedLayers` | Three to five layers |
| Scale, "every day", "every frame" | `FrameWall` | Card must be recognisable when tiny |
| Before and after | `WipeBar` | The bar carries the accent colour |
| A turning point, high energy | `Swarm`, `HalftoneBurst` | Dark scene. Put the burst exactly on the cut. Once per reel |
| Personal or founder story | `Cascade` + `ColourRoom` | Dark, quiet. One cyan italic word per line |
| Typing a prompt | `GlowEdge` | Dark scene |
| An offer or the comment keyword | `HangingTag` | Flip to the keyword as it is spoken |
| A small icon needs to appear | `DotDraw` | Simple line paths only, never the logo |

Captions: **Standing rule: text only at the top.** Set `captionStyle: 'none'` in the `ReelDef`: no word-by-word captions at the bottom. The headline carries the key words, and the frame makes the picture slightly bigger and moves it down into that space. Put full-screen backgrounds inside a scene in `<Full>` or `<Fill bg=... />` (`kit/lift.tsx`), or a gap shows at the top. Because the headline is the only text, change it on every key phrase so the story is clear with the sound off.

## What each reference taught

| Clip | Style | Taken from it |
|---|---|---|
| `m1.mp4` (56 s) | Presenter below, live UI card above | Rolling digits, search and best match, struck-out list, goal tree, word-box captions, comment-then-message ending |
| `m2.mp4` (14 s) | Dark red studio, loud kinetic type | Halftone burst on the cut, word in a box, letters overshooting their size |
| `m3.mp4` (10 s) | White, phone-style UI | Dots growing into an icon, card rising with blur, camera easing back between ideas |
| `m4.mp4` (11 s) | One small widget on a plain background | Shape morphs, letters settling along the box, background colour changing with the subject |
| `SaveClip...mp4` (30 s) | Night-time founder diary | Cascading words, one accent word per line, light changing with each list item |
| `snapgram...lakew...mp4` (41 s) | White studio, seated presenter | Serif lead-in plus huge word with a bright wipe, status pills, photo scenes with slow push-in |
| `snapgram...tyyx...mp4` (89 s) | Product tutorial, constantly transforming | Hanging tag, frame wall, exploded layers, arrow swarm, wipe bar, glowing prompt card, focus ring |

### Measured timings

| Move | Travel | Landing |
|---|---|---|
| Huge word wiping in (`lakew`, 1.5 s) | 0.17 s | Position overshoots, settles in 0.05 to 0.14 s |
| Button widening (`tyyx`, 63.5 s) | 0.15 s | Position springs for 0.5 s |
| Card collapsing to a button (`m4`, 2.4 s) | read by eye: about 4 frames | Height springs for 0.6 s |
| Digits rolling (`m1`, 8.3 s) | read by eye: about 0.7 s, braking hard | No overshoot |

The remaining timings were matched by eye from frame-by-frame sheets, not measured.

## Not possible in code alone

These use filmed or 3D-rendered material. Supply the footage or image, or leave them out:
- a real presenter cut out in front of type (needs a clip with a transparent background)
- inflated 3D lettering, soft pouches, glass and photo-real props
- photographic desk and office scenes
