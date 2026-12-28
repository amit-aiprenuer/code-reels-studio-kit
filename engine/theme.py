"""Recolour the built-in templates with a brand's `theme:` block from config.yaml.

Each hex the templates ship with is assigned a role; a brand theme supplies the colour for that role.
No theme = original warm editorial look. The chaos_stamp scene is left alone: it is meant to clash.
"""
from __future__ import annotations

import re
from html import escape

ROLE_HEXES = {
    "background": "F1E9DC F6F0E6 E7DCCB EDE7DC FBF7F0",
    "surface": "EFECE7 EFE6D8 F3ECE0 DFD3C3 F7EFE7 F6F1E9 D8C7B6 E5D3BE F2E5D5",
    "primary": "C85A24 C68B59 C87838 8CA8C4 38BDF8",
    "highlight": "F7B267 D9B89C D6A87C 6D8CAA FFD21A",
    "muted": "6B625A 5C534B 8A7E72 7A6F64 5A5047 7A6E63 574E46 6E6257 4A423A 4B423A 5B3A29 7A4B2A D6B898",
    "headline": "1A1613 141210 1D1916 1F1B18 2C1A11 17191E 14171D 070A0F",
    "text": "1E1915 2E2722 1A1411 1E422E 1E222B 0F1116",
    "on_dark": "F9F5EE FAF6EE FAF5EC F5E6D3 F5EFE6 F4EDE2 D6CEC4",
}
# rgb() triples used for translucent text, borders and shadows -> role
ROLE_RGBS = {
    "text": "45,36,28 30,25,21 34,24,15 32,22,12 45,30,15 24,18,12 15,24,38",
    "headline": "24,20,17 10,14,22 18,22,30",
    "surface": "180,145,110",
}


def apply_theme(html: str, theme: dict | None) -> str:
    if not theme:
        return html
    hexes = {h: theme[r] for r, hs in ROLE_HEXES.items() if r in theme for h in hs.split()}
    html = re.sub(
        r"#([0-9A-Fa-f]{6})\b",
        lambda m: hexes.get(m.group(1).upper(), m.group(0)),
        html,
    )
    rgbs = {t: theme[r] for r, ts in ROLE_RGBS.items() if r in theme for t in ts.split()}

    def _rgba(m: re.Match) -> str:
        hx = rgbs.get(re.sub(r"\s", "", m.group(1)))
        if not hx:
            return m.group(0)
        return "rgba(" + ", ".join(str(int(hx[i : i + 2], 16)) for i in (1, 3, 5)) + ","

    return re.sub(r"rgba\((\s*\d+\s*,\s*\d+\s*,\s*\d+)\s*,", _rgba, html)


FOLLOW_SNIPPET = """
<div id="follow-line" style="position:absolute;top:__TOP__px;left:0;right:0;z-index:40;display:none;align-items:center;justify-content:center;gap:22px;font-size:42px;font-weight:800;color:__TEXT__">
  <span style="padding:16px 38px;border-radius:99px;background:__BG__;color:__FG__">Follow</span><span>__LINE__</span>
</div>
<script>
(() => {
  const inner = window.render, el = document.getElementById('follow-line');
  window.render = (t) => {
    inner(t);
    const last = (AUDIO.beats || []).slice(-1)[0] || { start: 0 };
    const at = last.start + (window.DUR - last.start) * 0.42;
    const p = Math.max(0, Math.min(1, (t - at) / 0.4)), e = 1 - Math.pow(1 - p, 3);
    el.style.display = p > 0 ? 'flex' : 'none';
    el.style.opacity = e;
    el.style.transform = `translateY(${(1 - e) * 40}px)`;
  };
  window.render(0);
})();
</script>
"""


def add_follow(html: str, brand_cfg: dict | None, dark: bool = False, top: int = 1440) -> str:
    """Show "Follow ..." near the end of the last beat, in every Original template. Call before filling in the config JSON."""
    brand_cfg = brand_cfg or {}
    line = brand_cfg.get("follow_line")
    if not line:
        return html
    th = brand_cfg.get("theme") or {}
    snip = (
        FOLLOW_SNIPPET.replace("__TEXT__", th.get("on_dark", "#F9F5EE") if dark else th.get("text", "#1E1915"))
        .replace("__TOP__", str(top))
        .replace("__BG__", th.get("primary", brand_cfg.get("accent", "#C85A24")))
        .replace("__FG__", th.get("headline", "#FFFFFF"))
        .replace("__LINE__", escape(line))
    )
    assert "</body>" in html, "template has no </body>"
    return html.replace("</body>", snip + "</body>", 1)
