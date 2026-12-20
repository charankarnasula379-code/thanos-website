import pymupdf, os, sys, json
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pdf = os.path.join(root, "assets-source", "catalogue", "All-Drones-Catalogue-2026.pdf")
out = os.path.join(root, "assets-source", "catalogue", "extracted")
pages_out = os.path.join(root, "assets-source", "catalogue", "page-renders")
os.makedirs(out, exist_ok=True); os.makedirs(pages_out, exist_ok=True)
doc = pymupdf.open(pdf)
manifest = []
seen = set()
for pno, page in enumerate(doc, 1):
    # reference render of each page (for human verification only; never used as a product image)
    page.get_pixmap(dpi=110).save(os.path.join(pages_out, f"page-{pno:02d}.png"))
    for im in page.get_images(full=True):
        xref, smask, w, h = im[0], im[1], im[2], im[3]
        if xref in seen: continue
        seen.add(xref)
        base = pymupdf.Pixmap(doc, xref)
        if base.colorspace and base.colorspace.n != 3:
            base = pymupdf.Pixmap(pymupdf.csRGB, base)
        if base.alpha: base = pymupdf.Pixmap(base, 0)  # drop any embedded alpha, use smask instead
        if smask:
            mask = pymupdf.Pixmap(doc, smask)
            if (mask.width, mask.height) != (base.width, base.height):
                mask = pymupdf.Pixmap(mask, base.width, base.height) if False else mask
            try:
                pix = pymupdf.Pixmap(base, mask)
            except Exception as e:
                print("mask fail", pno, xref, e); pix = base
        else:
            pix = base
        fn = f"p{pno:02d}_x{xref}_{w}x{h}.png"
        pix.save(os.path.join(out, fn))
        manifest.append(dict(page=pno, xref=xref, smask=smask, w=w, h=h, file=fn, alpha=bool(smask)))
json.dump(manifest, open(os.path.join(out, "manifest.json"), "w"), indent=1)
print(len(manifest), "images extracted")
