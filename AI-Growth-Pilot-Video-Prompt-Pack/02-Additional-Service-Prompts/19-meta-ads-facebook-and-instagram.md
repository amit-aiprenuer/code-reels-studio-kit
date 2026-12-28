# Meta Ads — Facebook and Instagram — standalone Claude Code video prompt

Create one 60-second AI Growth Pilot service explainer about **Meta Ads — Facebook and Instagram**. Example: **Orchard Home Styling (interior studio)**, a fictional business used only for demonstration. This file is self-contained; use it directly in Claude Code with access to the existing project and video skill.

# AI Growth Pilot — master production rules

## Objective and voice
Produce a distinct premium 60-second customer-education and service-marketing video for the named service. Audience: local and small/mid-sized businesses in Canada and the US. Use simple English, conversational pacing, concrete examples and confident but non-exaggerated language. Explain the problem, what the service means, why it matters, the offerings, and a believable before/after example. Use the brand exactly as **AI Growth Pilot** (spoken as “A I Growth Pilot”). Founder name: **Amit** (A-M-I-T); never add a surname, spell his name out on screen, or call him a different name. Say “Hi, I’m Amit, founder of AI Growth Pilot.” at the start of the solution section. Use approved footage/voice of Amit if supplied; do not invent his likeness or clone his voice without approved assets. Otherwise deliver voiceover text and a clearly marked audio placeholder, not fake narration. Use the official brand assets already in the repository, without redesigning the logo. If the brand kit is missing, flag it and use neutral temporary layout tokens, not an invented official palette.

## Implementation brief for Claude Code
- Inspect the repository, existing video skill, assets, package scripts, conventions and rendering support first. Respect existing working architecture. Prefer existing framework; if absent, build modular Remotion + React + TypeScript compositions.
- Use a reusable ServiceExplainer composition, configurable scene data, motion components (kinetic typography, split screen, match cuts, diagrams, realistic mockups, captions, end card), brand tokens, audio and aspect-specific responsive layouts. Keep content outside components. Add the current service as its own configuration and unique composition; do not overwrite other services. If a shared engine already exists, extend rather than rebuild it.
- 60 seconds at 30 FPS (1,800 frames), vertical 1080×1920 primary, landscape 1920×1080 for website, square 1080×1080 optional if the project supports it. Independently reflow each layout; no blind cropping. Export MP4 H.264/AAC, thumbnail/poster (JPG or PNG) and synchronised SRT. Use clear service-specific output paths.
- Begin with the exact scene narration in the service prompt. Record/generate through approved voice assets only; align timings to the actual recording. The suggested six-scene bands are 0–7, 7–17, 17–27, 27–41, 41–55, 55–60 seconds. Rebalance as needed for natural delivery and trim redundant language only if necessary, retaining founder introduction, examples and meaning. Do not speed up unnaturally. Include final captions/voice script reflecting any edit.
- Make the first two seconds visually compelling. Use high-end original cinematic direction: realistic mockups, controlled depth, tasteful typography, responsive composition, subtle textures, smooth spring/eased transitions, clean negative space. Avoid generic slides, random particles, robots, noisy gradients, dense lists and stock-only montages. Each scene must demonstrate what the narration means.
- All on-screen words should serve comprehension. Use short headings and labels; do not duplicate full captions as headings. Keep captions at two lines max, high contrast, away from edge and social UI overlays (preview actual safe areas). Use muted sound design and properly licensed/original music underneath narration (never let it overpower speech). Provide clean narration or audio-placeholder variant if licensing/voice is unavailable.
- Use local approved assets or original generated assets supported by the configured tools; otherwise procedural original illustrations/mockups and a list of missing assets. Do not claim assets were produced if unavailable. Use distinct concept interfaces, not exact proprietary UI replicas; product/company names only where factual. Do not copy existing creative or use third-party logos without permission. Use fake businesses and fictional sample data only; no real personal information.
- Every example is a hypothetical transformation, not a client case study. Label it clearly on screen from the example's first appearance: “Illustrative example”. Show the same object/business before and after; do not invent results, testimonials, rankings, customer counts, ROI or percentage gains, guarantees or screenshots of real results. Paid ads and search placement are not guaranteed. Include relevant permission/consent, disclosures, safe escalation or opt-out when shown. Confirm service scope with the owner before publishing.
- End card: official AI Growth Pilot logo, service-specific CTA, www.aigrowthpilot.ca. In the website version, the video should complement a View Reel action and not pretend to contain clickable controls. Hold end card long enough to read. Do not use an unrelated ad CTA.

## Deliver and validate
1. Source code, unique scene config, service-specific assets, final narration and timed captions, render commands and README.
2. Render vertical MP4 and landscape MP4; optional square if supported. Provide poster/thumbnail and SRT. If dependencies are missing, deliver working source and identify exactly which output was blocked, without claiming it exists.
3. Inspect preview frames at scene boundaries and movement-heavy points and watch rendered output with audio. Verify duration, captions synced, legibility, no overlaps or clipping, correct logo, name and URL, visible example qualification, accurate service scope, original/licensed assets, appropriate sound, consistent before/after, and distinct layouts.
4. Report paths, completed checks, missing assets/approvals and any changes to the narration. Do not publish externally without instruction.


# Service-specific storytelling and shot directions

## Scene 1 | 00–07s — Hook

**Voiceover:** Your ideal customer might not be searching yet. What would make them stop scrolling and discover your business?

**Visual direction:** An original interior makeover creative appears in an illustrative social feed, clearly marked sponsored.

## Scene 2 | 07–17s — Problem / why it matters

**Voiceover:** Boosting random posts without a clear offer, audience or measurement plan can make advertising difficult to improve.

**Visual direction:** Show a disconnected boosted post and untracked enquiry form; no spend claims.

## Scene 3 | 17–27s — Plain-language education

**Voiceover:** Meta advertising uses creative campaigns on Facebook and Instagram to introduce relevant offers and help people take the next step.

**Visual direction:** Animate creative → audience → placement → landing page or approved lead form → learn.

## Scene 4 | 27–41s — AI Growth Pilot solution

**Voiceover:** Hi, I’m Amit, founder of AI Growth Pilot. We help plan Meta campaigns, develop creative variants, set appropriate audience and placement strategies, and monitor meaningful conversion events.

**Visual direction:** Show multiple original ad concepts, objective selection, audience parameters, consented tracking and test plan.

## Scene 5 | 41–55s — Illustrative before-and-after

**Voiceover:** Imagine Orchard Home Styling replacing random promotion with a coordinated campaign showing its design work and inviting consultation requests, with each creative connected to a measurable enquiry path.

**Visual direction:** Before: unrelated posts. After: matched ad variants and consultation form; show synthetic event labels, not fabricated results.

## Scene 6 | 55–60s — Call to action

**Voiceover:** Advertise with creativity, relevance and direction.

**Visual direction:** Use the official brand logo reveal and website URL. Hold the service-specific CTA: “Make the right impression”. Use a restrained final motion and an unobtrusive audio signature.

## Full voiceover (record as one natural take)

Your ideal customer might not be searching yet. What would make them stop scrolling and discover your business? Boosting random posts without a clear offer, audience or measurement plan can make advertising difficult to improve. Meta advertising uses creative campaigns on Facebook and Instagram to introduce relevant offers and help people take the next step. Hi, I’m Amit, founder of AI Growth Pilot. We help plan Meta campaigns, develop creative variants, set appropriate audience and placement strategies, and monitor meaningful conversion events. Imagine Orchard Home Styling replacing random promotion with a coordinated campaign showing its design work and inviting consultation requests, with each creative connected to a measurable enquiry path. Advertise with creativity, relevance and direction.

Approximate word count: 116. Fit to one minute with natural delivery and the actual recorded audio; adjust scene timing, not the meaning.

## Service-specific asset checklist

Original interiors, vertical ad, feed/carousel mockups, consultation form, campaign experiment plan.

## Output naming

Use service slug `meta-ads-facebook-and-instagram`. Suggested outputs: `out/meta-ads-facebook-and-instagram-vertical.mp4`, `out/meta-ads-facebook-and-instagram-website.mp4`, `out/meta-ads-facebook-and-instagram-square.mp4` (optional), `out/meta-ads-facebook-and-instagram-captions.srt`, `out/meta-ads-facebook-and-instagram-poster.png`. Preserve existing project conventions if different.
