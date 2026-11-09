"""oklch -> sRGB 변환 후 WCAG 2.x 대비 계산. 프리셋 정의와 표 출력."""
import math, re, json, sys

def oklch_to_linear_srgb(L, C, h):
    a = C * math.cos(math.radians(h))
    b = C * math.sin(math.radians(h))
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return r, g, bb

def parse(v):
    m = re.match(r"oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*/\s*([\d.]+)%)?\)", v)
    L, C, h = float(m.group(1)), float(m.group(2)), float(m.group(3))
    alpha = float(m.group(4)) / 100 if m.group(4) else 1.0
    return L, C, h, alpha

def lin_rgb(v):
    L, C, h, a = parse(v)
    r, g, b = oklch_to_linear_srgb(L, C, h)
    in_gamut = all(-0.0005 <= x <= 1.0005 for x in (r, g, b))
    clip = [min(1, max(0, x)) for x in (r, g, b)]
    return clip, a, in_gamut

def enc(x):  # linear -> gamma
    return 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055

def dec(x):
    return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4

def to_srgb(v, over=None):
    rgb, a, _ = lin_rgb(v)
    s = [enc(x) for x in rgb]
    if a < 1 and over is not None:
        bs = [enc(x) for x in lin_rgb(over)[0]]
        s = [a * x + (1 - a) * y for x, y in zip(s, bs)]
    return s

def lum(s):
    r, g, b = [dec(x) for x in s]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(fg, bg):
    l1, l2 = lum(to_srgb(fg, bg)), lum(to_srgb(bg))
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)

def hexv(v, over=None):
    return "#" + "".join(f"{round(min(1,max(0,x))*255):02x}" for x in to_srgb(v, over))

PAIRS = [
    ("foreground", "background", 4.5),
    ("card-foreground", "card", 4.5),
    ("popover-foreground", "popover", 4.5),
    ("primary-foreground", "primary", 4.5),
    ("secondary-foreground", "secondary", 4.5),
    ("muted-foreground", "background", 4.5),
    ("muted-foreground", "muted", 4.5),
    ("accent-foreground", "accent", 4.5),
    ("destructive", "background", 4.5),
    ("ring", "background", 3.0),
]

def check(name, mode, vars_):
    rows, ok = [], True
    for fg, bg, need in PAIRS:
        r = ratio(vars_[fg], vars_[bg])
        p = r >= need
        ok &= p
        rows.append((fg, bg, r, need, p))
    gam = [k for k, v in vars_.items() if not lin_rgb(v)[2]]
    return rows, ok, gam

if __name__ == "__main__":
    presets = json.load(open(sys.argv[1]))
    allok = True
    for p in presets:
        for mode in ("light", "dark"):
            rows, ok, gam = check(p["name"], mode, p[mode])
            allok &= ok
            bad = [f"{a}/{b}={r:.2f}" for a, b, r, n, q in rows if not q]
            print(f"{p['name']:<10} {mode:<5} ok={ok} fg/bg={rows[0][2]:.2f} pfg/p={rows[3][2]:.2f} mfg/bg={rows[5][2]:.2f} mfg/muted={rows[6][2]:.2f} destr={rows[8][2]:.2f} ring={rows[9][2]:.2f} gamut_out={gam} {bad}")
    print("ALL OK" if allok else "SOME FAIL")
