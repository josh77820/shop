"""프리셋 파라미터 -> shadcn 변수(JSON). 값은 소수 3자리."""
import json, sys

from contrast import oklch_to_linear_srgb

def o(L, C, h):
    L, C = round(L, 3), round(C, 3)
    # sRGB 안에 들도록 채도를 0.001씩 줄인다
    while C > 0 and not all(-0.0005 <= x <= 1.0005 for x in oklch_to_linear_srgb(L, C, h)):
        C = round(C - 0.001, 3)
    return f"oklch({L:.3f} {C:.3f} {h:g})".replace("0.000 0", "0 0")

P = [
    # name, desc, hn(neutral hue), t(neutral tint), primary light (L,C,h), primary dark (L,C,h), dark-fg-on-primary in light?
    dict(name="graphite", label="Graphite", desc="무채색 기본. 정보 밀도 높은 도구·관리 화면.",
         hn=264, t=0.004, pl=(0.21, 0.006, 264), pd=(0.92, 0.004, 264), pl_dark_fg=False),
    dict(name="indigo", label="Indigo", desc="차분한 남보라. 일반 SaaS·대시보드.",
         hn=275, t=0.008, pl=(0.50, 0.21, 277), pd=(0.70, 0.15, 277), pl_dark_fg=False),
    dict(name="blue", label="Clear Blue", desc="선명한 파랑. 금융·결제처럼 신뢰가 우선인 화면.",
         hn=255, t=0.006, pl=(0.54, 0.19, 258), pd=(0.70, 0.15, 255), pl_dark_fg=False),
    dict(name="forest", label="Forest", desc="깊은 초록. 건강·환경·성장 지표.",
         hn=155, t=0.006, pl=(0.48, 0.11, 155), pd=(0.76, 0.14, 155), pl_dark_fg=False),
    dict(name="terracotta", label="Terracotta", desc="따뜻한 적갈색과 미색 배경. 글 중심·커머스.",
         hn=70, t=0.010, pl=(0.53, 0.14, 38), pd=(0.72, 0.13, 40), pl_dark_fg=False),
    dict(name="plum", label="Plum", desc="자주색. 크리에이티브·커뮤니티.",
         hn=320, t=0.008, pl=(0.50, 0.17, 322), pd=(0.74, 0.14, 322), pl_dark_fg=False),
    dict(name="amber", label="Amber", desc="노란 주색에 어두운 글자. 경고·주목을 주색으로 쓰는 브랜드.",
         hn=80, t=0.008, pl=(0.82, 0.16, 80), pd=(0.82, 0.15, 80), pl_dark_fg=True),
    dict(name="teal", label="Teal", desc="청록. 의료·생산성처럼 차분하고 산뜻한 화면.",
         hn=200, t=0.008, pl=(0.50, 0.09, 200), pd=(0.77, 0.12, 195), pl_dark_fg=False),
]

def build(p):
    hn, t = p["hn"], p["t"]
    Lp, Cp, hp = p["pl"]
    Ld, Cd, hd = p["pd"]
    light_pfg = o(0.22, 0.05, hp) if p["pl_dark_fg"] else o(0.985, 0.01 if Cp > 0.02 else 0.002, hp)
    light = {
        "background": o(0.99, t * 0.5, hn) if t >= 0.008 else "oklch(1 0 0)",
        "foreground": o(0.18, t * 2, hn),
        "card": "oklch(1 0 0)",
        "card-foreground": o(0.18, t * 2, hn),
        "popover": "oklch(1 0 0)",
        "popover-foreground": o(0.18, t * 2, hn),
        "primary": o(Lp, Cp, hp),
        "primary-foreground": light_pfg,
        "secondary": o(0.965, t * 1.5, hn),
        "secondary-foreground": o(0.24, t * 2, hn),
        "muted": o(0.965, t * 1.5, hn),
        "muted-foreground": o(0.50, t * 3, hn),
        "accent": o(0.955, min(0.03, Cp * 0.18), hp),
        "accent-foreground": o(0.30, min(0.12, Cp * 0.6), hp),
        "destructive": o(0.55, 0.22, 27),
        "border": o(0.915, t * 2, hn),
        "input": o(0.915, t * 2, hn),
        "ring": o(min(Lp + 0.08, 0.62) if not p["pl_dark_fg"] else 0.62, Cp if not p["pl_dark_fg"] else 0.14, hp if not p["pl_dark_fg"] else 65),
    }
    if p["name"] == "graphite":
        light["ring"] = o(0.60, 0.006, hn)
    dark = {
        "background": o(0.16, t * 1.5, hn),
        "foreground": o(0.97, t, hn),
        "card": o(0.20, t * 1.5, hn),
        "card-foreground": o(0.97, t, hn),
        "popover": o(0.20, t * 1.5, hn),
        "popover-foreground": o(0.97, t, hn),
        "primary": o(Ld, Cd, hd),
        "primary-foreground": o(0.18, min(0.05, Cd * 0.3), hd),
        "secondary": o(0.27, t * 1.5, hn),
        "secondary-foreground": o(0.97, t, hn),
        "muted": o(0.27, t * 1.5, hn),
        "muted-foreground": o(0.72, t * 2, hn),
        "accent": o(0.30, min(0.06, Cd * 0.3), hd),
        "accent-foreground": o(0.96, min(0.03, Cd * 0.15), hd),
        "destructive": o(0.70, 0.19, 22),
        "border": "oklch(1 0 0 / 10%)",
        "input": "oklch(1 0 0 / 15%)",
        "ring": o(Ld - 0.1 if p["name"] != "graphite" else 0.60, Cd, hd),
    }
    return dict(name=p["name"], label=p["label"], desc=p["desc"], light=light, dark=dark)

if __name__ == "__main__":
    json.dump([build(p) for p in P], open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
