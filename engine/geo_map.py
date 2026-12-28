"""Free Satellite + Terrain Plate Generator (NASA Blue Marble / EOX Sentinel-2 + AWS Terrain).

Usage: python engine/geo_map.py <slug> <W> <S> <E> <N> [zoom]
Writes: engine/geo/<slug>/{albedo.jpg, height.bin, meta.json}
"""
from __future__ import annotations

import io
import json
import math
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
UA = {"User-Agent": "code-reels-studio-map/1.0"}
S2 = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"
BM = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_NextGeneration/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg"
DEM = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"


def px(lon: float, lat: float, z: int) -> tuple[float, float]:
    n = 2 ** z * 256
    return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n


def mosaic(tmpl: str, z: int, W: float, S: float, E: float, N: float) -> Image.Image:
    (x0, y0), (x1, y1) = px(W, N, z), px(E, S, z)
    tx0, ty0, tx1, ty1 = int(x0 // 256), int(y0 // 256), int(x1 // 256), int(y1 // 256)

    def one(xy: tuple[int, int]):
        u = tmpl.format(z=z, x=xy[0], y=xy[1])
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r:
            b = r.read()
        return xy, Image.open(io.BytesIO(b)).convert("RGB")

    im = Image.new("RGB", ((tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256))
    with ThreadPoolExecutor(6) as ex:
        for (x, y), t in ex.map(one, [(x, y) for y in range(ty0, ty1 + 1) for x in range(tx0, tx1 + 1)]):
            im.paste(t, ((x - tx0) * 256, (y - ty0) * 256))
    return im.crop((int(x0 - tx0 * 256), int(y0 - ty0 * 256), int(x1 - tx0 * 256), int(y1 - ty0 * 256)))


def make(name: str, W: float, S: float, E: float, N: float, z: int = 8) -> dict:
    src = BM if z <= 8 else S2
    out = HERE / "geo" / name
    if (out / "meta.json").exists():
        return json.loads((out / "meta.json").read_text(encoding="utf-8"))
    out.mkdir(parents=True, exist_ok=True)
    img = mosaic(src, z, W, S, E, N)
    dem = mosaic(DEM, min(z - 1, 14), W, S, E, N).resize(img.size, Image.BICUBIC)
    t = np.asarray(dem, np.float64)
    h = (t[..., 0] * 256 + t[..., 1] + t[..., 2] / 256 - 32768).astype(np.float32)
    a = (np.asarray(img, np.float32) / 255) ** 2.2
    lum = (a * [0.2126, 0.7152, 0.0722]).sum(-1, keepdims=True)
    a = np.clip((lum + (a - lum) * 0.85) * [1.06, 1.0, 0.9] * 0.95, 0, 1) ** 1.1 * 1.06
    sea = (h <= 0)[..., None]
    a = np.where(sea, a * [0.55, 0.85, 1.0] * 0.8 + np.array([0.004, 0.02, 0.045]), a)
    Image.fromarray((np.clip(a, 0, 1) ** (1 / 2.2) * 255 + 0.5).astype(np.uint8)).save(out / "albedo.jpg", quality=92)
    IW, IH = img.size
    meta = {
        "bbox": [W, S, E, N],
        "z": z,
        "IW": IW,
        "IH": IH,
        "merc": [*px(W, N, z), *px(E, S, z)],
        "credit": ("NASA Blue Marble" if src == BM else "Sentinel-2 cloudless by EOX (CC BY 4.0)") + " · AWS Terrain",
    }
    (out / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    return meta


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) < 5:
        raise SystemExit("Usage: python engine/geo_map.py <slug> <W> <S> <E> <N> [zoom]")
    print(json.dumps(make(a[0], *map(float, a[1:5]), *(int(x) for x in a[5:6])), indent=2))
