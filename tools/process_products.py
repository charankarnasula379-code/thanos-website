"""
THANOS product image pipeline
------------------------------
Input : RGBA cut-outs extracted from the 2026 catalogue PDF (assets-source/catalogue/extracted).
Output: lossless edited masters  -> assets-edited/products/*.png
        website-ready WebP       -> public/images/products/*.webp

Conservative by design: the real photograph is only cleaned, denoised, upscaled and tone-corrected.
Nothing is redrawn, added or removed from the drone itself.
"""
import os, json, sys
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EX   = os.path.join(ROOT, "assets-source", "catalogue", "extracted")
MAST = os.path.join(ROOT, "assets-edited", "products")
WEB  = os.path.join(ROOT, "public", "images", "products")
os.makedirs(MAST, exist_ok=True); os.makedirs(WEB, exist_ok=True)

CANVAS_W, CANVAS_H = 1200, 900
BOX_W, BOX_H = 1060, 690          # drone must fit this box -> consistent presentation
MAX_UPSCALE = 2.6                 # never push the source harder than this

# slug -> (source file, catalogue page, level_frame?)
PRODUCTS = {
    "syena-h10i":              ("p03_x299_640x286.png", 3),
    "fpv-micro-type-1":        ("p05_x321_540x540.png", 5),
    "fpv-micro-type-2":        ("p05_x676_1162x775.png", 5),
    "uluka-x5":                ("p06_x709_1162x775.png", 6),
    "uluka-x3":                ("p06_x703_775x517.png", 6),
    "gaja-30":                 ("p07_x348_775x517.png", 7),
    "gaja-20":                 ("p07_x349_775x517.png", 7),
    "hybrid-vtol-fixed-wing":  ("p08_x356_1152x864.png", 8),
    "aja":                     ("p09_x363_479x398.png", 9),
    "thanos-gcs":              ("p10_x371_1162x775.png", 10),
    "unmanned-surface-vehicle":("p11_x379_960x723.png", 11),
    "abhyasa-mini":            ("p12_x387_468x419.png", 12),
    "abhyasa":                 ("p12_x389_534x403.png", 12),
    "custom-platform-camo":    ("p14_x402_640x480.png", 14),   # processed + archived, not published (see README)
    "custom-platform-1kg":     ("p14_x404_479x312.png", 14),
    "custom-platform-3kg":     ("p14_x406_360x225.png", 14),
    "custom-platform-5kg":     ("p15_x413_454x288.png", 15),
    "custom-platform-2kg":     ("p15_x416_496x363.png", 15),
    "custom-platform-10kg":    ("p15_x418_450x300.png", 15),
}
LEVEL = set()   # leveling disabled: the Abhyasa frame is perspective-skewed in the source render, rotation cannot fix it

def smoothstep(lo, hi, x):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)

def load(path):
    return np.array(Image.open(path).convert("RGBA"))

def clean(rgba, core_thr=0.60, grow=3, min_cc=25):
    """Remove baked drop-shadows / specks and de-contaminate the colour of semi-transparent edge pixels."""
    rgb = rgba[..., :3].copy()
    a = rgba[..., 3].astype(np.float32) / 255.0
    core = a >= core_thr
    lab, n = ndi.label(core, structure=np.ones((3, 3)))
    if n:
        sizes = ndi.sum(core, lab, index=np.arange(1, n + 1))
        keep = np.zeros(n + 1, bool); keep[1:] = sizes >= min_cc
        core = keep[lab]
    near = ndi.binary_dilation(core, structure=np.ones((3, 3)), iterations=grow)
    a2 = np.where(near, a, 0.0).astype(np.float32)
    # colour de-contamination: where alpha is low the stored RGB is background bleed -> take nearest solid colour
    solid = (a >= 0.5) & near
    idx = ndi.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    filled = rgb[idx[0], idx[1]]
    use_orig = (a >= 0.5)[..., None]
    rgb2 = np.where(use_orig, rgb, filled)
    return rgb2, a2

def level_frame(rgb, a):
    pts = np.column_stack(np.where(a > 0.5))[:, ::-1].astype(np.float32)
    (cx, cy), (w, h), ang = cv2.minAreaRect(pts)
    ang = ((ang + 45) % 90) - 45
    print(f"   leveling frame by {ang:.2f} deg")
    H, W = a.shape
    M = cv2.getRotationMatrix2D((W / 2, H / 2), ang, 1.0)
    cos, sin = abs(M[0, 0]), abs(M[0, 1])
    nW, nH = int(H * sin + W * cos), int(H * cos + W * sin)
    M[0, 2] += nW / 2 - W / 2; M[1, 2] += nH / 2 - H / 2
    rgb_r = cv2.warpAffine(rgb, M, (nW, nH), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    a_r = cv2.warpAffine(a, M, (nW, nH), flags=cv2.INTER_CUBIC, borderValue=0)
    return rgb_r, np.clip(a_r, 0, 1)

def bbox(a, thr=0.04, pad=4):
    ys, xs = np.where(a > thr)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    H, W = a.shape
    return max(0, y0 - pad), min(H, y1 + pad), max(0, x0 - pad), min(W, x1 + pad)

def enhance(rgb, a, scale):
    den = cv2.fastNlMeansDenoisingColored(rgb, None, 2.5, 2.5, 5, 15)
    interp = cv2.INTER_LANCZOS4 if scale > 1 else cv2.INTER_AREA
    up = cv2.resize(den, None, fx=scale, fy=scale, interpolation=interp)
    au = cv2.resize(a, (up.shape[1], up.shape[0]), interpolation=cv2.INTER_CUBIC)
    au = smoothstep(0.04, 0.92, np.clip(au, 0, 1)).astype(np.float32)
    # unsharp mask - conservative
    sigma = max(0.8, 0.9 * scale)
    blur = cv2.GaussianBlur(up, (0, 0), sigma)
    sharp = cv2.addWeighted(up, 1.55, blur, -0.55, 0)
    # local tone (CLAHE on L) blended 45% + gentle contrast/saturation
    lab = cv2.cvtColor(sharp, cv2.COLOR_RGB2LAB)
    clahe = cv2.createCLAHE(clipLimit=1.5, tileGridSize=(6, 6))
    L2 = clahe.apply(lab[..., 0])
    lab[..., 0] = cv2.addWeighted(lab[..., 0], 0.55, L2, 0.45, 0)
    out = cv2.cvtColor(lab, cv2.COLOR_LAB2RGB).astype(np.float32) / 255.0
    out = np.clip((out - 0.5) * 1.05 + 0.5, 0, 1)                       # +5% contrast
    hsv = cv2.cvtColor((out * 255).astype(np.uint8), cv2.COLOR_RGB2HSV).astype(np.float32)
    hsv[..., 1] = np.clip(hsv[..., 1] * 1.05, 0, 255)                    # +5% saturation
    out = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2RGB)
    return out, au

def to_rgba(rgb, a):
    return np.dstack([rgb, np.clip(a * 255 + 0.5, 0, 255).astype(np.uint8)])

def process(slug, fname, page):
    rgba = load(os.path.join(EX, fname))
    rgb, a = clean(rgba)
    if slug in LEVEL: rgb, a = level_frame(rgb, a)
    y0, y1, x0, x1 = bbox(a)
    rgb, a = rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]
    ch, cw = a.shape
    scale = min(BOX_W / cw, BOX_H / ch, MAX_UPSCALE)
    out_rgb, out_a = enhance(rgb, a, scale)
    oh, ow = out_a.shape
    canvas = np.zeros((CANVAS_H, CANVAS_W, 4), np.uint8)
    ox, oy = (CANVAS_W - ow) // 2, int((CANVAS_H - oh) * 0.47)
    canvas[oy:oy + oh, ox:ox + ow] = to_rgba(out_rgb, out_a)
    im = Image.fromarray(canvas, "RGBA")
    im.save(os.path.join(MAST, f"{slug}.png"), optimize=True)
    im.save(os.path.join(WEB, f"{slug}.webp"), "WEBP", quality=88, alpha_quality=100, method=6)
    kb = os.path.getsize(os.path.join(WEB, f"{slug}.webp")) / 1024
    print(f"{slug:28s} src {rgba.shape[1]}x{rgba.shape[0]} crop {cw}x{ch} scale {scale:.2f}  -> {ow}x{oh}  webp {kb:.0f} KB")
    return dict(slug=slug, page=page, source=fname, crop=[cw, ch], scale=round(scale, 3), out=[ow, oh])

if __name__ == "__main__":
    only = set(sys.argv[1:])
    log = []
    for slug, (fname, page) in PRODUCTS.items():
        if only and slug not in only: continue
        log.append(process(slug, fname, page))
    if not only:
        json.dump(log, open(os.path.join(ROOT, "assets-edited", "processing-log.json"), "w"), indent=1)

