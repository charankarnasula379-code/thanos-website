"""
Photorealistic THANOS Hero Composition
--------------------------------------
Combines:
  1. Real aerial photograph: assets-source/hero-bg/sea-of-clouds.jpg (3888x2592, CC BY 4.0)
  2. Real THANOS Hybrid VTOL Fixed Wing Drone photograph from 2026 Catalogue Page 8
     (assets-source/catalogue/extracted/p08_x356_1152x864.png)
"""
import os, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(__file__))
import process_products as pp

ROOT = pp.ROOT
OUT_HERO = os.path.join(ROOT, "public", "images", "hero")
os.makedirs(OUT_HERO, exist_ok=True)

W, H = 2400, 1350  # 16:9

def smooth(lo, hi, x):
    t = np.clip((x - lo) / (hi - lo), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)

# 1. Load & grade real sea-of-clouds photograph
bg_raw = Image.open(os.path.join(ROOT, "assets-source", "hero-bg", "sea-of-clouds.jpg")).convert("RGB")
bw, bh = bg_raw.size
target_h = int(bw * H / W)
top_crop = int((bh - target_h) * 0.70)
bg_crop = bg_raw.crop((0, top_crop, bw, top_crop + target_h)).resize((W, H), Image.LANCZOS)
bg = np.array(bg_crop, dtype=np.float32) / 255.0

y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
x = np.linspace(0, 1, W, dtype=np.float32)[None, :]

upper_sky_mask = 1.0 - smooth(0.16, 0.44, y)
horizon_mask = np.exp(-((y - 0.37) / 0.11) ** 2)
clouds_mask = smooth(0.37, 0.56, y)

# Deepen exposure & tame bright horizon so white hero typography reads effortlessly
bg = np.power(np.clip(bg, 0, 1), 1.48)

# Desaturate bright yellow horizon slightly into refined aerospace copper/dusk amber (Skyways tone)
hsv = cv2.cvtColor((bg * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
hsv[..., 1] = hsv[..., 1] * (1.0 - horizon_mask * 0.32)
hsv[..., 2] = hsv[..., 2] * (1.0 - horizon_mask * 0.24)
bg = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2RGB).astype(np.float32) / 255.0

# Moody twilight slate in upper sky
twilight_tint = np.array([0.085, 0.105, 0.155], dtype=np.float32)
bg = bg * (1.0 - upper_sky_mask[..., None] * 0.80) + twilight_tint * (upper_sky_mask[..., None] * 0.80)

# Subtle contrast on the real sea of clouds
cloud_contrast = np.clip((bg - 0.26) * 1.15 + 0.22, 0.0, 1.0)
bg = bg * (1.0 - clouds_mask[..., None] * 0.65) + cloud_contrast * (clouds_mask[..., None] * 0.65)

# Cinematic vignette
rad = np.sqrt(((x - 0.5) * 1.15) ** 2 + ((y - 0.48) * 1.05) ** 2)
vig = 1.0 - 0.48 * smooth(0.40, 1.15, rad)
bg = np.clip(bg * vig[..., None], 0.0, 1.0)

# 2. Load real THANOS Hybrid VTOL Fixed Wing Drone (Catalogue Page 8)
vtol_path = os.path.join(pp.EX, "p08_x356_1152x864.png")
rgba = pp.load(vtol_path)
rgb, a = pp.clean(rgba, core_thr=0.55, grow=2, min_cc=20)
y0, y1, x0, x1 = pp.bbox(a, thr=0.04, pad=6)
rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]

# Slight natural banking angle for dynamic flight
ch, cw = a.shape
M = cv2.getRotationMatrix2D((cw / 2, ch / 2), 3.2, 1.0)
cos, sin = abs(M[0, 0]), abs(M[0, 1])
nW, nH = int(ch * sin + cw * cos), int(ch * cos + cw * sin)
M[0, 2] += nW / 2 - cw / 2
M[1, 2] += nH / 2 - ch / 2
rgb = cv2.warpAffine(rgb, M, (nW, nH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
a = np.clip(cv2.warpAffine(a, M, (nW, nH), flags=cv2.INTER_CUBIC, borderValue=0), 0, 1)

y0, y1, x0, x1 = pp.bbox(a, thr=0.04, pad=4)
rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]
target_w = 1580
scale = min(target_w / a.shape[1], 2.25)
out_rgb, out_a = pp.enhance(rgb, a, scale)

# Backlit twilight lighting grade on the VTOL (no geometry changes)
df = out_rgb.astype(np.float32) / 255.0
dh, dw = out_a.shape
dy = np.linspace(0, 1, dh, dtype=np.float32)[:, None]

# Subtle top-edge warm horizon rim detected from alpha gradient
gy_a = cv2.Sobel(out_a, cv2.CV_32F, 0, 1, ksize=3)
top_rim = np.clip(gy_a, 0, 1) * 0.45

dusk_top = np.array([0.88, 0.80, 0.72], dtype=np.float32)
dusk_bot = np.array([0.62, 0.65, 0.74], dtype=np.float32)
light_grad = dusk_top * (1.0 - dy)[..., None] + dusk_bot * dy[..., None]
df = np.power(np.clip(df, 0, 1), 1.18) * light_grad
df = df + top_rim[..., None] * np.array([0.38, 0.22, 0.10], dtype=np.float32)

# Subtle twilight haze lift in blacks
haze_color = np.array([0.11, 0.115, 0.145], dtype=np.float32)
df = np.clip(df * 0.92 + haze_color * 0.08, 0.0, 1.0)

out_a_soft = np.clip(cv2.GaussianBlur(out_a, (0, 0), 0.7), 0.0, 1.0)

# Place VTOL cleanly in lower-center of the 16:9 frame
comp = bg.copy()
ox = (W - dw) // 2 + 25
oy = int(H * 0.44)
y1c, y2c = max(0, oy), min(H, oy + dh)
x1c, x2c = max(0, ox), min(W, ox + dw)
sy1, sx1 = y1c - oy, x1c - ox
sy2, sx2 = sy1 + (y2c - y1c), sx1 + (x2c - x1c)

alpha_slice = out_a_soft[sy1:sy2, sx1:sx2, None]
comp[y1c:y2c, x1c:x2c] = comp[y1c:y2c, x1c:x2c] * (1.0 - alpha_slice) + df[sy1:sy2, sx1:sx2] * alpha_slice

# Unified fine photographic grain
rng = np.random.default_rng(2026)
comp = np.clip(comp + rng.normal(0, 0.008, comp.shape).astype(np.float32), 0.0, 1.0)

comp_u8 = (comp * 255 + 0.5).astype(np.uint8)
out_path = os.path.join(OUT_HERO, "hero-vtol-flight.webp")
Image.fromarray(comp_u8).save(out_path, "WEBP", quality=88, method=6)
Image.fromarray(comp_u8).resize((1600, 900), Image.LANCZOS).save(os.path.join(ROOT, "tools", "_hero_vtol_preview.jpg"), quality=90)

# Also update Open Graph image to match the new realistic hero
og = Image.fromarray(comp_u8).resize((1200, 675), Image.LANCZOS).crop((0, 15, 1200, 645)).convert("RGBA")
px = np.zeros((630, 1200, 4), np.uint8)
px[..., 3] = np.clip(np.linspace(195, 20, 1200)[None, :], 0, 195).astype(np.uint8)
og.alpha_composite(Image.fromarray(px, "RGBA"))
logo = Image.open(os.path.join(ROOT, "public", "images", "brand", "thanos-logo-white.png")).convert("RGBA")
lg = logo.resize((280, int(logo.height * 280 / logo.width)), Image.LANCZOS)
og.alpha_composite(lg, (72, 66))
dr = ImageDraw.Draw(og)
def font(sz):
    for f in ("C:/Windows/Fonts/bahnschrift.ttf", "C:/Windows/Fonts/arialbd.ttf"):
        if os.path.exists(f): return ImageFont.truetype(f, sz)
    return ImageFont.load_default()
dr.text((72, 230), "ENGINEERING", font=font(52), fill=(255, 255, 255, 255))
dr.text((72, 290), "THE NEXT ERA OF", font=font(52), fill=(255, 255, 255, 255))
dr.text((72, 350), "UNMANNED SYSTEMS", font=font(52), fill=(252, 85, 0, 255))
dr.text((72, 540), "DESIGNED & BUILT IN INDIA  ·  SINCE 2016", font=font(22), fill=(235, 235, 235, 255))
og.convert("RGB").save(os.path.join(ROOT, "src", "app", "opengraph-image.png"), optimize=True)

print("Updated hero-vtol-flight.webp:", os.path.getsize(out_path) // 1024, "KB + opengraph-image.png")
