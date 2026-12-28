# Calm Background Music Prompt

The soothing music approved on 2026-12-25 for the Branding memory test reel (`DAY20_BRANDING_MEMORY_TEST_REMOTION`): soft piano over warm pads, very quiet under the voice.

**How to use:** copy a box below, change the part in [brackets], and paste it into Claude Code or Antigravity opened in this kit.

## For a new reel

```text
Make a [Remotion / Original] reel about [topic]. Use the kit's calm background music (render: music: calm) at its approved volume.
```

## For a reel that is already made

```text
Change the background music of reels/[REEL FOLDER] to the kit's calm music, at its approved volume.

- Set "music: calm" under "render:" in that reel's job.yaml.
- Do not change the picture, the voice or the sound effects.
- Keep a copy of the current video in work/backup before replacing it.
- Run the usual checks, then send me the new video to approve. Do not post it.
```

## To change the volume

```text
In reels/[REEL FOLDER], make the calm background music [20% quieter / 20% louder]. Change only the music.
```

## For a music tool outside this kit

This describes the same style. Another tool will make its own tune, not this exact track.

```text
Soothing instrumental background music for a short business video with a voiceover.
Soft felt piano playing slow, gentle broken chords over warm, airy synth pads.
66 BPM, C major, four chords repeating: Cmaj9, Am9, Fmaj9, G6.
A sparse, simple piano tune joins after the first few bars. Soft room reverb.
Calm, hopeful, trustworthy and modern. Even volume from start to finish.
No drums, no bass drops, no vocals, no sudden changes.
Fade in gently, and end on a held C major chord that rings out.
Length: [75 seconds].
```

Then keep it quiet: about 25 dB below the voice while someone speaks, and about 20 dB below in the pauses.

## What the setting does

| | |
|---|---|
| Setting | `render:` then `music: calm` in the reel's `job.yaml` |
| Approved volume | Built in. Add `bgm_volume` under `render:` only to change one reel (20% quieter = multiply by 0.8) |
| Length | Composed to fit each reel, with a soft ending on the last card |
| Works with | Original reels, Remotion reels, and reels with a `sound:` block (their sound effects stay) |
| Licence | None needed: the kit composes it in `engine/calm_music.py` |
