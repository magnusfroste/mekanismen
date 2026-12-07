#!/usr/bin/env python3
"""Ikoner för Mekanismen: ett kugghjul i appens blå, med guldnav."""
import math
import os
from PIL import Image, ImageDraw

BLÅ = (43, 110, 140)
PAPER = (251, 247, 239)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def kugghjul(d, cx, cy, r, n, farg, navfarg):
    yttre, inre = r, r * 0.80
    steg = 2 * math.pi / n
    punkter = []
    for k in range(n):
        a = k * steg - math.pi / 2
        for rad, da in ((inre, 0), (yttre, steg * 0.22), (yttre, steg * 0.44), (inre, steg * 0.66)):
            punkter.append((cx + math.cos(a + da) * rad, cy + math.sin(a + da) * rad))
    d.polygon(punkter, fill=farg)
    d.ellipse([cx - r * 0.46, cy - r * 0.46, cx + r * 0.46, cy + r * 0.46], fill=navfarg)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLÅ)
    d = ImageDraw.Draw(im)
    cx = cy = S // 2
    r = int(S * (0.30 if maskable else 0.34))
    kugghjul(d, cx, cy, r, 9, PAPER, BLÅ)
    d.ellipse([cx - r * 0.15, cy - r * 0.15, cx + r * 0.15, cy + r * 0.15], fill=GULD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
