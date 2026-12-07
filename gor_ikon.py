#!/usr/bin/env python3
"""Ikoner för Vattenvägen: en droppe med en våg under, på mörkblå botten."""
import os
from PIL import Image, ImageDraw

BLA = (46, 110, 142)
PAPER = (251, 247, 239)
LJUS = (191, 224, 238)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLA)
    d = ImageDraw.Draw(im)
    cx = S // 2
    top = int(S * (0.15 if maskable else 0.12))
    r = int(S * 0.175)
    cy = top + int(r * 2.0)
    # droppe: cirkel + spets upptill
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    d.polygon([(cx - int(r * 0.92), cy - int(r * 0.36)), (cx, top), (cx + int(r * 0.92), cy - int(r * 0.36))], fill=PAPER)
    # ljus inuti droppen
    lr = int(r * 0.28)
    lx, ly = cx - int(r * 0.32), cy - int(r * 0.18)
    d.ellipse([lx - lr, ly - lr, lx + lr, ly + lr], fill=LJUS)
    # våg under droppen
    wy = int(S * 0.78)
    for i in range(2):
        yy = wy + i * int(S * 0.085)
        pts = []
        for x in range(int(S * 0.20), int(S * 0.81), 4):
            pts.append((x, yy + (int(S * 0.024) if ((x - int(S * 0.20)) // 16) % 2 == 0 else -int(S * 0.024))))
        d.line(pts, fill=LJUS, width=max(4, int(S * 0.022)))
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


main()
