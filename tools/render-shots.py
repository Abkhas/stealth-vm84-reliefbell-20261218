#!/usr/bin/env python3
"""Render the 4 screenshots (1024x640) in the game's own layout:
scene-first yard, solid cones, named guard pills, NEXT MOVE rail,
footer spec strip. States: bell imminent / handover blind / forged+
bribed posts / paychest vs VOSS searching."""
import math, os
from PIL import Image, ImageDraw, ImageFont

B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def f(sz, bold=True): return ImageFont.truetype(B if bold else R, sz)
CRATES = [(190,210,96,58),(400,330,118,58),(575,190,92,88),(310,452,126,52),(645,428,92,58)]
CONE = {"PATROL":(242,227,172),"WARY":(245,192,78),"SEARCHING":(240,140,46),
        "SEEN!":(226,59,59),"HANDOVER":(125,138,160),"EMPTY":(125,138,160)}

def cone(img, x, y, facing, state):
    ov = Image.new("RGBA", img.size, (0,0,0,0)); d = ImageDraw.Draw(ov)
    c = CONE[state]; a = 90 if state in ("HANDOVER","EMPTY") else 140
    d.pieslice([x-210,y-210,x+210,y+210], math.degrees(facing)-26, math.degrees(facing)+26, fill=c+(a,))
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rectangle([24,84,760,536], fill=255)
    img.paste(Image.alpha_composite(img, ov), (0,0), mask)

def guard(img, x, y, facing, name, state, pct, boss=False):
    cone(img, x, y, facing, state)
    d = ImageDraw.Draw(img)
    r = 17 if boss else 14
    d.ellipse([x-r,y-r,x+r,y+r], fill=(226,59,59) if boss else (216,222,232), outline=(16,24,32), width=3)
    d.text((x,y), "V" if boss else name[0], font=f(14), fill=(16,24,32), anchor="mm")
    label = f"{name} {state} {pct}%"
    w = d.textlength(label, font=f(15)) + 18
    d.rounded_rectangle([x-w/2,y-48,x+w/2,y-24], 6, fill=(16,24,32))
    d.text((x,y-36), label, font=f(15), fill=(255,255,255), anchor="mm")

def shot(path, banner, banner_col, guards, player, rail_note, log):
    img = Image.new("RGBA", (1024,640), (16,24,32,255)); d = ImageDraw.Draw(img)
    d.text((24,14), "THE RELIEF BELL — posts blind 4s at shift change, slip then or VOSS takes $520",
           font=f(22), fill=(255,255,255))
    d.text((24,50), banner, font=f(21), fill=banner_col)
    d.rectangle([24,84,760,536], fill=(29,47,66), outline=(51,80,110), width=3)
    for gx in range(24,761,92): d.line([gx,84,gx,536], fill=(36,58,80), width=1)
    for gy in range(84,537,92): d.line([24,gy,760,gy], fill=(36,58,80), width=1)
    d.rectangle([96,104,224,188], fill=(90,70,50), outline=(60,45,30), width=3)
    d.text((110,118), "ROSTER HUT", font=f(17), fill=(255,233,168))
    d.text((110,144), "relief board", font=f(14), fill=(255,233,168))
    d.text((110,164), "MIRA>TOMAS  OSKAR>PETRA", font=f(11), fill=(255,255,255))
    for (cx,cy,w,h) in CRATES:
        d.rectangle([cx,cy,cx+w,cy+h], fill=(138,106,66), outline=(110,84,51), width=3)
        d.line([cx,cy,cx+w,cy+h], fill=(110,84,51), width=2)
    d.rectangle([688,104,740,180], fill=(55,214,122))
    d.text((714,142), "EXIT", font=f(18), fill=(6,40,26), anchor="mm")
    for g in guards: guard(img, *g)
    d = ImageDraw.Draw(img)
    px,py = player
    d.ellipse([px-20,py-20,px+20,py+20], outline=(55,214,122), width=4)
    d.ellipse([px-14,py-14,px+14,py+14], fill=(255,233,168), outline=(16,24,32), width=3)
    d.text((px,py), "YOU", font=f(11), fill=(16,24,32), anchor="mm")
    d.text((784,96), "NEXT MOVE", font=f(19), fill=(255,255,255))
    moves = ["1 BANK $210 seen 0%","2 FORGE ROSTER -$25","   wrong post 18s",
             "3 BRIBE RELIEF -$40","   post empty 6s","4 CARRY PAYCHEST $520","   caught = lose all"]
    for i,m in enumerate(moves): d.text((784,128+i*27), m, font=f(16), fill=(255,233,168) if i%2==0 else (200,210,225))
    d.text((784,340), rail_note, font=f(15), fill=(55,214,122))
    d.text((784,372), "belief halves at bell:", font=f(14), fill=(200,210,225))
    d.text((784,394), "62% handed over = 31%", font=f(14), fill=(200,210,225))
    d.text((784,430), log, font=f(13), fill=(160,175,195))
    d.text((24,552), "Yard 137/384 · 1,152 guards · 1,152 medals · cash $210 · WASD + Shift sneak",
           font=f(18), fill=(255,255,255))
    d.text((24,584), "Rule: bell every 18s · handover blind 4s · belief halves · CAPTAIN VOSS never rotates",
           font=f(17), fill=(245,192,78))
    img.convert("RGB").save(path, optimize=True)
    print(path, os.path.getsize(path))

HUT = math.atan2(144-215, 160-330)
shot("screenshots/shot0.png", "RELIEF BELL IN 3s — get to cover, then cross blind", (245,192,78),
     [(330,215,0.8,"MIRA","WARY",34),(500,430,2.7,"JUNIPER","PATROL",12),
      (670,215,4.6,"OSKAR","WARY",48),(640,330,2.9,"CAPTAIN VOSS","PATROL",22,True)],
     (300,400), "wait for the bell", "Yard 137 · BELL relief in 3s")
shot("screenshots/shot1.png", "HANDOVER — POSTS BLIND 3.2s · belief halved 48% > 24%", (55,214,122),
     [(330,215,HUT,"TOMAS","HANDOVER",17),(500,430,math.atan2(144-430,160-500),"HALE","HANDOVER",6),
      (670,215,math.atan2(144-215,160-670),"PETRA","HANDOVER",24),(640,330,3.4,"CAPTAIN VOSS","WARY",31,True)],
     (470,300), "cross now — posts blind", "Yard 137 · HANDOVER blind 4s")
shot("screenshots/shot2.png", "FORGED ROSTER + BRIBED RELIEF — two posts empty", (55,214,122),
     [(330,215,HUT,"TOMAS","EMPTY",0),(500,430,2.2,"JUNIPER","PATROL",9),
      (670,215,HUT,"PETRA","EMPTY",0),(640,330,2.4,"CAPTAIN VOSS","WARY",38,True)],
     (600,250), "forge -$25 · bribe -$40", "Yard 137 · FORGE wrong post")
shot("screenshots/shot3.png", "CARRYING PAYCHEST $520 — VOSS SEARCHING, caught = lose all", (240,140,46),
     [(330,215,0.6,"MIRA","PATROL",8),(500,430,3.0,"JUNIPER","WARY",27),
      (670,215,4.9,"OSKAR","PATROL",15),(640,330,2.75,"CAPTAIN VOSS","SEARCHING",71,True)],
     (560,300), "paychest $520 or bank $210", "Yard 137 · VOSS searching 71%")
