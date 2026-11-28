"""Génère les icônes de l'app (une seule fois). Usage : python3 tools/icones.py"""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT='/usr/share/fonts/opentype/inter/Inter-Bold.otf'
def icon(size, pad=0.0, rounded=True):
    S=size*4
    img=Image.new('RGBA',(S,S),(0,0,0,0))
    grad=Image.new('RGBA',(S,S))
    g=ImageDraw.Draw(grad)
    a,b=(0x00,0x71,0xe3),(0x58,0x56,0xd6)
    for y in range(S):
        t=y/S; g.line([(0,y),(S,y)],fill=tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))+(255,))
    mask=Image.new('L',(S,S),0)
    ImageDraw.Draw(mask).rounded_rectangle([0,0,S-1,S-1],radius=int(S*0.225) if rounded else 0,fill=255)
    img.paste(grad,(0,0),mask)
    d=ImageDraw.Draw(img)
    f=ImageFont.truetype(FONT,int(S*0.56*(1-pad)))
    txt='É'
    bb=d.textbbox((0,0),txt,font=f)
    d.text(((S-(bb[2]-bb[0]))/2-bb[0],(S-(bb[3]-bb[1]))/2-bb[1]),txt,font=f,fill=(255,255,255,255))
    return img.resize((size,size),Image.LANCZOS)
os.makedirs(os.path.join(ROOT,'icons'),exist_ok=True)
icon(192).save(os.path.join(ROOT,'icons','icon-192.png'))
icon(512).save(os.path.join(ROOT,'icons','icon-512.png'))
icon(512,pad=0.25,rounded=False).save(os.path.join(ROOT,'icons','icon-maskable-512.png'))
icon(180,rounded=False).save(os.path.join(ROOT,'icons','apple-touch-icon.png'))
print('icônes générées dans icons/')
