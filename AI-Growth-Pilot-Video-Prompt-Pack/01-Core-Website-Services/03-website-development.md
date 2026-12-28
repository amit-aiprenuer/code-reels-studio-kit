# Website Development — standalone Claude Code video prompt

Create one 60-second AI Growth Pilot service explainer about **Website Development**. Example: **Harbour Dental Studio (dental clinic)**, a fictional business used only for demonstration. This file is self-contained; use it directly in Claude Code with access to the existing project and video skill.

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

**Voiceover:** Your website is often your first business interaction. Is it creating confidence or sending customers elsewhere?

**Visual direction:** Mobile visitor lands on dated site, hesitates; match-cut to a clean mobile service page with a visible booking button.

## Scene 2 | 07–17s — Problem / why it matters

**Voiceover:** Slow loading, outdated layouts and confusing mobile navigation can damage credibility and lead to missed enquiries.

**Visual direction:** Show loading placeholder, cramped page and a hidden contact button; use illustrative interfaces, not fabricated speed scores.

## Scene 3 | 17–27s — Plain-language education

**Voiceover:** A good website is a fast, responsive, easy-to-use digital experience that helps customers find information and take the next step.

**Visual direction:** Animate desktop, tablet and phone layouts reflowing; map the journey from service page to enquiry form.

## Scene 4 | 27–41s — AI Growth Pilot solution

**Voiceover:** Hi, I’m Amit, founder of AI Growth Pilot. We build modern responsive websites with search-friendly architecture, conversion-focused forms, WhatsApp integration and AI-powered assistance where appropriate.

**Visual direction:** Build the UI layer by layer: layout, service page, navigation, form, mobile view, approved integrations and confirmation screen.

## Scene 5 | 41–55s — Illustrative before-and-after

**Voiceover:** Imagine Harbour Dental Studio replacing an outdated page with a clear mobile-friendly website, easy service navigation and a simple appointment request. Visitors now have a clearer path to contact the clinic.

**Visual direction:** Before/after on the same phone and desktop; show a synthetic appointment request confirmation, not an actual patient booking.

## Scene 6 | 55–60s — Call to action

**Voiceover:** Don’t just get online. Build a website that works for your business.

**Visual direction:** Use the official brand logo reveal and website URL. Hold the service-specific CTA: “Turn visits into opportunities”. Use a restrained final motion and an unobtrusive audio signature.

## Full voiceover (record as one natural take)

Your website is often your first business interaction. Is it creating confidence or sending customers elsewhere? Slow loading, outdated layouts and confusing mobile navigation can damage credibility and lead to missed enquiries. A good website is a fast, responsive, easy-to-use digital experience that helps customers find information and take the next step. Hi, I’m Amit, founder of AI Growth Pilot. We build modern responsive websites with search-friendly architecture, conversion-focused forms, WhatsApp integration and AI-powered assistance where appropriate. Imagine Harbour Dental Studio replacing an outdated page with a clear mobile-friendly website, easy service navigation and a simple appointment request. Visitors now have a clearer path to contact the clinic. Don’t just get online. Build a website that works for your business.

Approximate word count: 120. Fit to one minute with natural delivery and the actual recorded audio; adjust scene timing, not the meaning.

## Service-specific asset checklist

Original responsive clinic UI, neutral clinic photos, form, confirmation state, mobile navigation.

## Output naming

Use service slug `website-development`. Suggested outputs: `out/website-development-vertical.mp4`, `out/website-development-website.mp4`, `out/website-development-square.mp4` (optional), `out/website-development-captions.srt`, `out/website-development-poster.png`. Preserve existing project conventions if different.
