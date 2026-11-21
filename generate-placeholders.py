"""
WizKitchor 占位插图生成器（可选工具）
---------------------------------------------------------------
这里的 SVG 都是本地矢量图：免费、清晰、加载快，不依赖任何外部图片网站。
当有了真实产品照片后，把图片放进本目录，并修改 data.js 里的 image/cover 路径即可。

重新生成：python assets/images/generate-placeholders.py
"""

from pathlib import Path

OUT = Path(__file__).resolve().parent
INK = "#2f4438"
ACCENT = "#cf6a3a"
SAGE = "#4c7a63"
CREAM = "#fffaf3"


def frame(inner, c1="#f6ead9", c2="#dce9df", label="WizKitchor illustration"):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="{label}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#2f4438" flood-opacity="0.12"/>
    </filter>
  </defs>
  <rect width="1200" height="900" fill="url(#bg)"/>
  <circle cx="1050" cy="140" r="190" fill="#ffffff" opacity="0.22"/>
  <circle cx="120" cy="790" r="140" fill="#ffffff" opacity="0.18"/>
  <ellipse cx="600" cy="780" rx="330" ry="26" fill="#2f4438" opacity="0.07"/>
  {inner}
</svg>
'''


def pot(x=600, y=470, scale=1.0):
    return f'''<g transform="translate({x} {y}) scale({scale}) translate(-600 -470)" filter="url(#shadow)">
    <rect x="566" y="330" width="68" height="46" rx="16" fill="{ACCENT}" stroke="{INK}" stroke-width="9"/>
    <rect x="368" y="372" width="464" height="46" rx="23" fill="#e9d8c2" stroke="{INK}" stroke-width="10"/>
    <path d="M390 415 h420 v165 a72 72 0 0 1 -72 72 h-276 a72 72 0 0 1 -72 -72 z" fill="{CREAM}" stroke="{INK}" stroke-width="10"/>
    <path d="M390 470 h-58 a30 30 0 0 0 0 60 h58" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M810 470 h58 a30 30 0 0 1 0 60 h-58" fill="none" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="600" cy="530" r="24" fill="{ACCENT}"/>
    <circle cx="540" cy="530" r="9" fill="{SAGE}"/><circle cx="660" cy="530" r="9" fill="{SAGE}"/>
    <path d="M520 300 c-26 -26 26 -46 0 -76" fill="none" stroke="{SAGE}" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
    <path d="M600 292 c-26 -26 26 -46 0 -76" fill="none" stroke="{SAGE}" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
    <path d="M680 300 c-26 -26 26 -46 0 -76" fill="none" stroke="{SAGE}" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
  </g>'''


def kettle():
    return f'''<g filter="url(#shadow)">
    <path d="M440 420 q0 -55 62 -55 h196 q62 0 62 55 l-28 186 q-10 54 -64 54 h-136 q-54 0 -64 -54 z" fill="{CREAM}" stroke="{INK}" stroke-width="10"/>
    <path d="M470 390 q-96 -6 -96 96 q0 100 96 100" fill="none" stroke="{INK}" stroke-width="14" stroke-linecap="round"/>
    <path d="M760 438 c86 0 120 -66 112 -154 c-4 -34 16 -52 48 -52" fill="none" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>
    <rect x="468" y="352" width="264" height="30" rx="15" fill="#e9d8c2" stroke="{INK}" stroke-width="9"/>
    <rect x="574" y="312" width="52" height="42" rx="14" fill="{ACCENT}" stroke="{INK}" stroke-width="8"/>
    <rect x="512" y="490" width="176" height="46" rx="18" fill="#e9d8c2" stroke="{INK}" stroke-width="8"/>
    <circle cx="600" cy="513" r="14" fill="{ACCENT}"/>
  </g>'''


def knives():
    blades = ""
    for x, angle, length in [(320, -14, 330), (540, -2, 360), (770, 12, 270)]:
        blades += f'''<g transform="rotate({angle} {x} 500)">
      <path d="M{x} 470 h{length} q26 0 20 26 l-14 34 h-{length - 14} z" fill="#e7ece8" stroke="{INK}" stroke-width="9" stroke-linejoin="round"/>
      <rect x="{x - 180}" y="470" width="180" height="60" rx="26" fill="{ACCENT}" stroke="{INK}" stroke-width="9"/>
      <circle cx="{x - 40}" cy="500" r="8" fill="{CREAM}"/><circle cx="{x - 110}" cy="500" r="8" fill="{CREAM}"/>
    </g>'''
    return f'<g filter="url(#shadow)">{blades}</g>'


def scale(display="0.0", with_bowl=False):
    bowl = ""
    if with_bowl:
        bowl = f'''<g transform="translate(830 360)">
      <path d="M-95 40 h190 q-12 92 -95 92 q-83 0 -95 -92 z" fill="{CREAM}" stroke="{INK}" stroke-width="9"/>
      <ellipse cx="0" cy="40" rx="95" ry="22" fill="#e9d8c2" stroke="{INK}" stroke-width="9"/>
    </g>'''
    return f'''<g filter="url(#shadow)">
    <rect x="300" y="270" width="480" height="430" rx="62" fill="{CREAM}" stroke="{INK}" stroke-width="11"/>
    <circle cx="540" cy="470" r="140" fill="#f1ece3" stroke="{INK}" stroke-width="10"/>
    <text x="540" y="495" text-anchor="middle" font-family="Georgia,serif" font-size="82" fill="{ACCENT}">{display}</text>
    <circle cx="720" cy="370" r="22" fill="{SAGE}"/><circle cx="720" cy="440" r="22" fill="{ACCENT}"/>
    <rect x="690" y="530" width="60" height="14" rx="7" fill="{INK}" opacity="0.25"/>
    {bowl}
  </g>'''


def sealer():
    return f'''<g filter="url(#shadow)">
    <rect x="300" y="360" width="600" height="200" rx="34" fill="{CREAM}" stroke="{INK}" stroke-width="11"/>
    <rect x="330" y="310" width="540" height="60" rx="20" fill="#e9d8c2" stroke="{INK}" stroke-width="10"/>
    <rect x="440" y="570" width="320" height="130" rx="8" fill="#ffffff" opacity="0.65" stroke="{INK}" stroke-width="9"/>
    <path d="M440 570 h320" stroke="{ACCENT}" stroke-width="10" stroke-dasharray="14 10"/>
    <circle cx="820" cy="460" r="26" fill="{ACCENT}" stroke="{INK}" stroke-width="8"/>
    <rect x="350" y="430" width="140" height="16" rx="8" fill="{INK}" opacity="0.2"/>
  </g>'''


def blender():
    return f'''<g filter="url(#shadow)">
    <rect x="490" y="248" width="220" height="34" rx="14" fill="#e9d8c2" stroke="{INK}" stroke-width="9"/>
    <path d="M505 282 h190 l-22 300 h-146 z" fill="#ffffff" opacity="0.78" stroke="{INK}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M600 500 v-90 M540 430 l120 40 M660 430 l-120 40" stroke="{ACCENT}" stroke-width="9" stroke-linecap="round"/>
    <rect x="478" y="582" width="244" height="108" rx="30" fill="{ACCENT}" stroke="{INK}" stroke-width="10"/>
    <circle cx="600" cy="636" r="22" fill="{CREAM}"/>
    <path d="M520 636 h-24 M680 636 h24" stroke="{INK}" stroke-width="9" stroke-linecap="round"/>
  </g>'''


def prep_board():
    return f'''<g filter="url(#shadow)">
    <rect x="270" y="400" width="660" height="260" rx="34" fill="#e9d8c2" stroke="{INK}" stroke-width="10"/>
    <g transform="rotate(-12 600 500)">
      <path d="M390 470 h330 q20 0 16 22 l-10 26 h-336 z" fill="#dfe8e2" stroke="{INK}" stroke-width="9"/>
      <rect x="300" y="470" width="92" height="48" rx="20" fill="{ACCENT}" stroke="{INK}" stroke-width="9"/>
    </g>
    <circle cx="770" cy="620" r="52" fill="{ACCENT}" stroke="{INK}" stroke-width="9"/>
    <circle cx="880" cy="620" r="44" fill="{SAGE}" stroke="{INK}" stroke-width="9"/>
    <path d="M770 568 v-22" stroke="{SAGE}" stroke-width="10" stroke-linecap="round"/>
  </g>'''


def care():
    return f'''<g filter="url(#shadow)">
    <rect x="330" y="430" width="300" height="180" rx="30" fill="{ACCENT}" stroke="{INK}" stroke-width="10"/>
    <path d="M370 430 v-40 h220 v40" fill="none" stroke="{INK}" stroke-width="10"/>
    <path d="M385 530 h190 M385 565 h150" stroke="{CREAM}" stroke-width="12" stroke-linecap="round" opacity="0.8"/>
    <g transform="rotate(18 760 500)">
      <rect x="700" y="360" width="120" height="320" rx="24" fill="#e9d8c2" stroke="{INK}" stroke-width="10"/>
      <path d="M722 400 v250 M748 400 v250 M774 400 v250 M798 400 v250" stroke="{SAGE}" stroke-width="10" stroke-linecap="round"/>
      <rect x="690" y="330" width="140" height="46" rx="20" fill="{CREAM}" stroke="{INK}" stroke-width="10"/>
    </g>
  </g>'''


def hero():
    return f'''<g filter="url(#shadow)">
    <path d="M180 660 h840" stroke="{INK}" stroke-width="10" opacity="0.25" stroke-linecap="round"/>
    <g transform="translate(300 640) scale(0.78) translate(-600 -520)">{pot()}</g>
    <g transform="translate(690 620) scale(0.55) translate(-600 -460)">{kettle()}</g>
    <g transform="translate(980 665) scale(0.34) translate(-600 -500)">{scale()}</g>
  </g>'''


def about():
    return f'''<g filter="url(#shadow)">
    <path d="M170 690 h860" stroke="{INK}" stroke-width="10" opacity="0.22" stroke-linecap="round"/>
    <path d="M330 690 l18 -120 h90 l18 120" fill="{ACCENT}" stroke="{INK}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M390 570 v-120 M390 500 c-80 -10 -100 -70 -96 -118 c66 0 100 44 96 118 M390 520 c78 -12 98 -68 92 -116 c-64 2 -96 44 -92 116" fill="{SAGE}" stroke="{INK}" stroke-width="9" stroke-linejoin="round"/>
    <g transform="translate(730 660) scale(0.62) translate(-600 -510)">{kettle()}</g>
    <rect x="840" y="440" width="200" height="250" rx="24" fill="{CREAM}" stroke="{INK}" stroke-width="10"/>
    <path d="M875 500 h130 M875 550 h130 M875 600 h90" stroke="{INK}" stroke-width="10" stroke-linecap="round" opacity="0.35"/>
  </g>'''


FILES = {
    "hero.svg": frame(hero(), "#f7e9d7", "#e0ebe0"),
    "about.svg": frame(about(), "#e7eee4", "#f6e9d8"),
    "product-cooker.svg": frame(pot(), "#f8ead8", "#dee9e0"),
    "product-kettle.svg": frame(kettle(), "#e8eee5", "#f7e8d9"),
    "product-knives.svg": frame(knives(), "#f4eadf", "#dfe9e6"),
    "product-scale.svg": frame(scale(), "#e8eee8", "#f6e7d6"),
    "product-sealer.svg": frame(sealer(), "#f7e9db", "#e1eade"),
    "product-blender.svg": frame(blender(), "#e6eee7", "#f7e8d8"),
    "blog-scale.svg": frame(scale("0.0", with_bowl=True), "#e9eee3", "#f7e7d6"),
    "blog-prep.svg": frame(prep_board(), "#f7e8da", "#e2ebdf"),
    "blog-cooker.svg": frame(pot(600, 500, 0.92), "#f6e7d6", "#e5ecdf"),
    "blog-care.svg": frame(care(), "#e7eee6", "#f7e9d9"),
}

FAVICON = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#cf6a3a"/>
  <text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-size="37" font-weight="bold" fill="#ffffff">W</text>
</svg>
'''

if __name__ == "__main__":
    for name, content in FILES.items():
        (OUT / name).write_text(content, encoding="utf-8")
    (OUT / "favicon.svg").write_text(FAVICON, encoding="utf-8")
    print(f"Generated {len(FILES) + 1} SVG files in {OUT}")
