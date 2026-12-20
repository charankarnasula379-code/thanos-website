"""
Hero asset generator.
 - hero-sky.webp   : procedural dusk cloud-scape (background atmosphere only - contains NO aircraft)
 - hero-<slug>.webp: the REAL catalogue photograph, cleaned + upscaled + lifted for dark backgrounds
"""
import os, sys
import numpy as np, cv2
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import process_products as pp

ROOT = pp.ROOT
OUT = os.path.join(ROOT, "public", "images", "hero")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(2016)

def smooth(lo, hi, x):
    t = np.clip((x - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t)

def fbm(h, w, base, octaves=6, pers=0.55, aspect=2.4):
    acc = np.zeros((h, w), np.float32); amp = 1.0; tot = 0
    for o in range(octaves):
        cw = max(2, int(w / (base / (2 ** o)) / aspect * 1.0))
        ch = max(2, int(h / (base / (2 ** o))))
        n = rng.standard_normal((ch, cw)).astype(np.float32)
        acc += cv2.resize(n, (w, h), interpolation=cv2.INTER_CUBIC) * amp
        tot += amp; amp *= pers
    acc /= tot
    return (acc - acc.min()) / (acc.max() - acc.min())

def make_sky(W=2400, H=1350):
    y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    x = np.linspace(0, 1, W, dtype=np.float32)[None, :]
    top   = np.array([7, 10, 15], np.float32)
    mid   = np.array([30, 38, 50], np.float32)
    low   = np.array([86, 70, 70], np.float32)
    t1 = smooth(0.0, 0.62, y); t2 = smooth(0.55, 0.92, y)
    sky = top * (1 - t1)[..., None] + mid * t1[..., None]
    sky = sky * (1 - t2)[..., None] + low * t2[..., None]
    sky = np.broadcast_to(sky, (H, W, 3)).copy()
    # warm horizon glow (brand orange, kept low and soft)
    gx, gy = 0.56, 0.86
    d = np.sqrt(((x - gx) * 1.0) ** 2 + ((y - gy) * 1.9) ** 2)
    glow = np.exp(-(d / 0.50) ** 2).astype(np.float32)
    sky += glow[..., None] * np.array([170, 70, 16], np.float32) * 0.95
    # clouds
    c = fbm(H, W, base=170, octaves=5, pers=0.5, aspect=2.8)
    c2 = fbm(H, W, base=70, octaves=4, pers=0.45, aspect=3.4)
    cc = 0.72 * c + 0.28 * c2
    band = smooth(0.38, 0.78, y) * 0.95 + 0.07
    dens = smooth(0.46, 0.80, cc * 0.85 + band * 0.32)
    dens = dens * (0.35 + 0.65 * band)
    # directional lighting (light from horizon glow, i.e. from below)
    gy_, gx_ = np.gradient(cv2.GaussianBlur(cc, (0, 0), 3.0))
    shade = np.clip(0.5 + gy_ * -90 + gx_ * -25, 0, 1)
    shadow_c = np.array([22, 28, 38], np.float32)
    lit_c    = np.array([205, 146, 112], np.float32)
    cold_c   = np.array([120, 132, 152], np.float32)
    lit = lit_c * glow[..., None] * 0.9 + cold_c * (1 - glow[..., None]) * 0.55
    cloud = shadow_c * (1 - shade[..., None]) + lit * shade[..., None]
    img = sky * (1 - dens[..., None]) + cloud * dens[..., None]
    # vignette + grain
    v = 1 - 0.55 * smooth(0.45, 1.25, np.sqrt(((x - 0.5) * 1.25) ** 2 + ((y - 0.5)) ** 2))
    img *= v[..., None]
    img += rng.normal(0, 2.4, img.shape).astype(np.float32)
    img = cv2.GaussianBlur(img, (0, 0), 0.8)
    return np.clip(img, 0, 255).astype(np.uint8)

def hero_drone(slug, fname, long_side=2200, lift=True):
    rgba = pp.load(os.path.join(pp.EX, fname))
    rgb, a = pp.clean(rgba)
    y0, y1, x0, x1 = pp.bbox(a, pad=6)
    rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]
    scale = min(long_side / max(a.shape[1], a.shape[0]), 3.0)
    out_rgb, out_a = pp.enhance(rgb, a, scale)
    if lift:   # open up deep shadows so the structure reads against a dark sky (tone only, no detail added)
        f = out_rgb.astype(np.float32) / 255.0
        f = np.power(f, 0.82) * 1.04
        # gentle cool rim: lighten pixels near the alpha edge on the lit (lower-right) side
        out_rgb = np.clip(f * 255, 0, 255).astype(np.uint8)
    pad = 24
    rgba2 = np.pad(pp.to_rgba(out_rgb, out_a), ((pad, pad), (pad, pad), (0, 0)))
    im = Image.fromarray(rgba2, "RGBA")
    im.save(os.path.join(OUT, f"hero-{slug}.webp"), "WEBP", quality=90, alpha_quality=100, method=6)
    print(slug, im.size, os.path.getsize(os.path.join(OUT, f"hero-{slug}.webp")) // 1024, "KB  scale", round(scale, 2))
    return im

def lerp_logo_icon():
    """Favicon: first glyph of the official wordmark on black."""
    logo = Image.open(os.path.join(ROOT, "assets-source", "official-site", "thanos-logo-white.png")).convert("RGBA")
    a = np.array(logo)[..., 3] > 20
    cols = a.any(axis=0); xs = np.where(cols)[0]
    # find first gap in columns -> end of first glyph
    x0 = xs[0]; x1 = x0
    for x in range(x0, a.shape[1]):
        if cols[x]: x1 = x
        elif x - x1 > 6: break
    glyph = logo.crop((x0, 0, x1 + 1, logo.height))
    ys = np.where(np.array(glyph)[..., 3] > 20)[0]; glyph = glyph.crop((0, ys.min(), glyph.width, ys.max() + 1))
    size = 512; icon = Image.new("RGBA", (size, size), (0, 0, 0, 255))
    k = (size * 0.56) / max(glyph.size); g = glyph.resize((int(glyph.width * k), int(glyph.height * k)), Image.LANCZOS)
    icon.alpha_composite(g, ((size - g.width) // 2, (size - g.height) // 2))
    bar = Image.new("RGBA", (size, 22), (252, 85, 0, 255)); icon.alpha_composite(bar, (0, size - 22))
    icon.convert("RGB").save(os.path.join(ROOT, "src", "app", "icon.png"))
    icon.convert("RGB").resize((180, 180), Image.LANCZOS).save(os.path.join(ROOT, "src", "app", "apple-icon.png"))
    return glyph.size

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "src", "app"), exist_ok=True)
    sky = make_sky()
    Image.fromarray(sky).save(os.path.join(OUT, "hero-sky.webp"), "WEBP", quality=84, method=6)
    print("sky", sky.shape, os.path.getsize(os.path.join(OUT, "hero-sky.webp")) // 1024, "KB")
    g20 = hero_drone("gaja-20", "p07_x349_775x517.png")
    x5 = hero_drone("uluka-x5", "p06_x709_1162x775.png", lift=False)
    # --- OG / social image: sky + real drone + official logo
    og = Image.fromarray(sky).resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652)).convert("RGBA")
    k = 900 / g20.width; d = g20.resize((int(g20.width * k), int(g20.height * k)), Image.LANCZOS)
    og.alpha_composite(d, ((1200 - d.width) // 2, 330))
    logo = Image.open(os.path.join(ROOT, "assets-source", "official-site", "thanos-logo-white.png")).convert("RGBA")
    lb = logo.getbbox(); logo = logo.crop(lb); lk = 300 / logo.width
    og.alpha_composite(logo.resize((300, int(logo.height * lk)), Image.LANCZOS), (70, 70))
    og.convert("RGB").save(os.path.join(ROOT, "src", "app", "opengraph-image.png"), optimize=True)
    # --- component detail: motor + folding propeller assembly cropped from the real Uluka-X5 photograph
    w, h = x5.size
    crop = x5.crop((int(w * 0.005), int(h * 0.50), int(w * 0.36), int(h * 0.97)))
    bg = Image.new("RGBA", (1200, 900), (22, 25, 30, 255))
    yy, xx = np.mgrid[0:900, 0:1200]; rad = np.sqrt(((xx - 600) / 700) ** 2 + ((yy - 430) / 520) ** 2)
    lum = (np.clip(1 - rad, 0, 1) ** 1.4 * 34).astype(np.uint8)
    bgarr = np.array(bg); bgarr[..., :3] += lum[..., None]; bg = Image.fromarray(bgarr, "RGBA")
    kk = min(1100 / crop.width, 820 / crop.height); c2 = crop.resize((int(crop.width * kk), int(crop.height * kk)), Image.LANCZOS)
    bg.alpha_composite(c2, ((1200 - c2.width) // 2, (900 - c2.height) // 2))
    bg.convert("RGB").save(os.path.join(ROOT, "public", "images", "products", "component-motor-propeller-detail.webp"), "WEBP", quality=86, method=6)
    # --- genuine company photographs from the official site
    co = os.path.join(ROOT, "public", "images", "company"); os.makedirs(co, exist_ok=True)
    for src, dst, wmax, q in (("facility-pic-1.jpg", "thanos-facility-hyderabad.webp", 1600, 80), ("contact-us-aerial.jpg", "thanos-team-agri-fleet.webp", 1800, 78)):
        im = Image.open(os.path.join(ROOT, "assets-source", "official-site", src)).convert("RGB")
        if im.width > wmax: im = im.resize((wmax, int(im.height * wmax / im.width)), Image.LANCZOS)
        im.save(os.path.join(co, dst), "WEBP", quality=q, method=6); print(dst, im.size, os.path.getsize(os.path.join(co, dst)) // 1024, "KB")
    # --- brand
    import shutil
    shutil.copy(os.path.join(ROOT, "assets-source", "official-site", "thanos-logo-white.png"), os.path.join(ROOT, "public", "images", "brand", "thanos-logo-white.png"))
    print("favicon glyph", lerp_logo_icon(), "| logo", logo.size)
