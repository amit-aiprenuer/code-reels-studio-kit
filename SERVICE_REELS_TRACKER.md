# Service reels: one per script, over a minute each, new motion moves (Remotion)

Requested 2026-12-24. Work in order, one at a time. For each: read the script in detail, research it, enlarge it, build it with `remotion/MOTION_PLAYBOOK.md`, send it for approval, then start the next.

Folder: `AI-Growth-Pilot-Video-Prompt-Pack/01-Core-Website-Services/`

| # | Script | Reel | Status |
|---|---|---|---|
| 01 | `01-branding.md` | `reels/DAY38_BRANDING_REMOTION` | Approved 2026-12-24; updated version in the newer style, replaces DAY22 (older one kept) |
| 02 | `02-graphic-design.md` | `reels/DAY23_GRAPHIC_DESIGN_ONE_SECOND_TEST_REMOTION` | Approved 2026-12-24 |
| 03 | `03-website-development.md` | `reels/DAY24_WEBSITE_TOOTHACHE_TEST_REMOTION` | Approved 2026-12-24 |
| 04 | `04-local-seo.md` | `reels/DAY25_LOCAL_SEO_REMOTION` | Approved 2026-12-24 |
| 05 | `05-seo-geo-aeo-aio-sxo.md` | `reels/DAY26_SEO_GEO_AEO_REMOTION` | Approved 2026-12-24 |
| 06 | `06-online-reputation-management.md` | `reels/DAY27_REPUTATION_REMOTION` | Approved 2026-12-24, final sent |
| 07 | `07-content-marketing.md` | `reels/DAY28_CONTENT_MARKETING_REMOTION` | Approved 2026-12-24 |
| 08 | `08-social-media-management.md` | `reels/DAY29_SOCIAL_MEDIA_REMOTION` | Approved 2026-12-24 |
| 09 | `09-video-editing.md` | `reels/DAY30_VIDEO_EDITING_REMOTION` | Approved 2026-12-24 |
| 10 | `10-influencer-marketing.md` | `reels/DAY31_INFLUENCER_REMOTION` | Approved 2026-12-24 |
| 11 | `11-social-media-marketing.md` | `reels/DAY32_SOCIAL_ADS_REMOTION` | Approved 2026-12-24 before the final video was seen; final sent, watching for changes |
| 12 | `12-lead-generation.md` | `reels/DAY33_LEAD_GENERATION_REMOTION` | Approved 2026-12-24 before the final video was seen; final sent, watching for changes |
| 13 | `13-e-commerce-marketing.md` | `reels/DAY34_ECOMMERCE_REMOTION` | Approved 2026-12-24 before the final video was seen; final sent, watching for changes |
| 14 | `14-whatsapp-marketing.md` | `reels/DAY35_WHATSAPP_REMOTION` | Approved 2026-12-24 before the final video was seen; final sent, watching for changes |
| 15 | `15-email-marketing.md` | `reels/DAY36_EMAIL_REMOTION` | Approved 2026-12-24 before the final video was seen; final sent, watching for changes |
| 16 | `16-ai-automation.md` | `reels/DAY37_AI_AUTOMATION_REMOTION` | Approved 2026-12-24, final |

## Notes for the next reels

- Shared scene parts are in `remotion/src/kit/service.tsx` (headlines on spoken words, step bar, comment box, "Illustrative example" label).
- Pauses and extra sounds: add `pauses` and `cues` to `job.yaml`, then run `python engine/pace_voice.py reels/<ID>` before building the scenes.
- `qa.json` can fail on `masked_share` even with a clean mix: the mastering compressor lifts quiet syllables and the check counts them as background. On DAY23 the voice alone scored 0.169 and the full mix 0.171, while the music and effects measured about 33 dB below the voice.
- **Script first (from 04 on):** keep the pack script's lines, order, visual directions and call to action; enlarge by explaining them. Outside facts are about 5% of the reel, one short fact at most.

- **Sound (from 04 on):** add a `sound:` block to `job.yaml` (`bpm`, one `energy` number per beat, and `design` rows `[beat, "word", effect, offset, gain]`, one per animation). The build then composes original music and effects with `engine/sound_design.py`. Reels without the block keep the old sound.
- Check the real balance with `python engine/mix_check.py <scratch folder> DAY25`: aim for music about 17 dB under the voice while speaking, 12 dB under in pauses, and "under 6 dB" below 0.12. Use this in place of the `masked_share` result.
- **Smooth scenes:** set `flow: true` in the reel's `index.tsx` for soft fades, share one moving background driven by the reel clock (see `LocalSeo/city.tsx`), and put `out` on `Heads` so headlines never overlap during a fade.
- `sound.mood`: `warm` (default) or `bright`; alternate them so neighbouring reels do not share the same music.
- **Calm music (approved 2026-12-25):** `render: {music: calm}` swaps in the soft piano track at its approved volume, on any reel. Prompts: `CALM_MUSIC_PROMPT.md`.
- Phone copies must stay under 30 MB: encode the final to `work/preview/` at about 1650k video for a reel under two minutes, and send that file.
- Check outside figures on the original page, not in search summaries or blogs, before the voice is made.

- Voice level: `pace_voice.py` now raises a quiet AI voice to the usual level (the 3.1 voice model records about 8 dB lower), so music and effects keep their balance.

## Other reels brought up to the newer style

| Reel | Folder | Status |
|---|---|---|
| Lead reply (was DAY21) | `reels/DAY39_LEAD_REPLY_REMOTION` | Updated version sent 2026-12-25, waiting for approval; replaces DAY21 (older one kept) |

## Update to all 20 reels (DAY20 to DAY39), 2026-12-25

Calm music at the approved volume, rounded highlight box, no 2026. Phone copies: `work/preview/DAYnn_updated_phone.mp4`. Earlier versions: `work/backup/before_2027_update/`. DAY23, 26 and 34 had loud peaks limited after the build (a rebuild would need this again). Status: sent, waiting for approval.

## Top-only captions on all 20 reels (DAY20 to DAY39), 2026-12-25

Headline at the top is the only caption; picture slightly bigger and lower; same sound as the update above (copied, not rebuilt, so the peak fixes stay). Phone copies: `work/preview/DAYnn_top_captions_phone.mp4`. Versions before this: `work/backup/before_top_captions/`. Replaces the update above. Status: sent, waiting for approval.
