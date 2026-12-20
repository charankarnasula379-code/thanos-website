import os, numpy as np
from PIL import Image, ImageDraw, ImageFont
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
hero = os.path.join(root,"public/images/hero")
logo = Image.open(os.path.join(root,"public/images/brand/thanos-logo-white.png")).convert("RGBA")

# ---- favicon: the "T" of the official wordmark on black with an orange base bar
T = logo.crop((0,0,100,logo.height))
size=512; icon=Image.new("RGBA",(size,size),(0,0,0,255))
k=(size*0.52)/T.width; g=T.resize((int(T.width*k),int(T.height*k)),Image.LANCZOS)
icon.alpha_composite(g,((size-g.width)//2,(size-g.height)//2-8))
icon.alpha_composite(Image.new("RGBA",(size,24),(252,85,0,255)),(0,size-24))
icon.convert("RGB").save(os.path.join(root,"src/app/icon.png"))
icon.convert("RGB").resize((180,180),Image.LANCZOS).save(os.path.join(root,"src/app/apple-icon.png"))

# ---- OG image
sky = Image.open(os.path.join(hero,"hero-sky.webp")).convert("RGB").resize((1200,675),Image.LANCZOS).crop((0,0,1200,630)).convert("RGBA")
d = Image.open(os.path.join(hero,"hero-gaja-20.webp")).convert("RGBA")
k=740/d.width; d=d.resize((int(d.width*k),int(d.height*k)),Image.LANCZOS)
sky.alpha_composite(d,((1200-d.width)//2+250, 200))
shade=Image.new("RGBA",(1200,630),(0,0,0,0)); px=np.zeros((630,1200,4),np.uint8)
gradx=np.linspace(210,0,1200)[None,:]; px[...,3]=np.clip(gradx,0,210).astype(np.uint8)*np.ones((630,1))[...,None][...,0]
shade=Image.fromarray(px,"RGBA"); sky.alpha_composite(shade)
lg=logo.resize((300,int(logo.height*300/logo.width)),Image.LANCZOS); sky.alpha_composite(lg,(72,72))
dr=ImageDraw.Draw(sky)
def font(sz):
    for f in ("C:/Windows/Fonts/bahnschrift.ttf","C:/Windows/Fonts/arialbd.ttf"):
        if os.path.exists(f): return ImageFont.truetype(f,sz)
    return ImageFont.load_default()
dr.text((72,330),"ENGINEERING",font=font(54),fill=(255,255,255,255))
dr.text((72,392),"THE NEXT ERA OF",font=font(54),fill=(255,255,255,255))
dr.text((72,454),"UNMANNED SYSTEMS",font=font(54),fill=(252,85,0,255))
dr.text((72,545),"DESIGNED & BUILT IN INDIA  ·  SINCE 2016",font=font(22),fill=(230,230,230,255))
sky.convert("RGB").save(os.path.join(root,"src/app/opengraph-image.png"),optimize=True)

# ---- component detail: motor + folding propeller assembly from the real Uluka-X5 photograph
x5 = Image.open(os.path.join(hero,"hero-uluka-x5.webp")).convert("RGBA"); w,h=x5.size
crop = x5.crop((int(w*0.0),int(h*0.26),int(w*0.34),int(h*0.74)))
ca=np.array(crop); fade=np.clip((1-np.linspace(0,1,ca.shape[1]))/0.30,0,1)[None,:]; fade_l=np.clip(np.linspace(0,1,ca.shape[1])/0.03,0,1)[None,:]; ca[...,3]=(ca[...,3]*np.minimum(fade,1)*fade_l).astype(np.uint8); crop=Image.fromarray(ca,"RGBA")
W,H=1200,900; yy,xx=np.mgrid[0:H,0:W]; rad=np.sqrt(((xx-W/2)/720)**2+((yy-H*0.48)/540)**2)
bgarr=np.zeros((H,W,4),np.uint8); lum=(np.clip(1-rad,0,1)**1.3*40).astype(np.uint8)
bgarr[...,0]=18+lum; bgarr[...,1]=21+lum; bgarr[...,2]=26+lum; bgarr[...,3]=255
bg=Image.fromarray(bgarr,"RGBA"); kk=min(1120/crop.width,840/crop.height)
c2=crop.resize((int(crop.width*kk),int(crop.height*kk)),Image.LANCZOS); bg.alpha_composite(c2,((W-c2.width)//2,(H-c2.height)//2))
bg.convert("RGB").save(os.path.join(root,"public/images/products/component-motor-propeller-detail.webp"),"WEBP",quality=86,method=6)
ic=icon.convert("RGB").resize((200,200)); o=sky.convert("RGB").resize((900,473)); cdv=bg.convert("RGB").resize((630,473))
sheet=Image.new("RGB",(900+630+10,473+210),(120,120,120)); sheet.paste(o,(0,0)); sheet.paste(cdv,(910,0)); sheet.paste(ic,(0,483)); sheet.save(os.path.join(root,"tools","_qa_misc.png"))


