# Magic UI·Cult UI·Eldora UI 예시를 lib/catalog.json 의 부품에 붙인다. 여러 번 돌려도 같은 결과(이 세 곳 후보는 지우고 다시 붙임).
# 사용: python3 -I scripts/add_motion_catalog.py
import json, os, re

VENDORS = {"magicui": ".vendor-config/magicui.json", "cult": ".vendor-config/cult.json", "eldora": ".vendor-config/eldora.json",
           "aceternity": ".vendor-config/aceternity.json", "reactbits": ".vendor-config/react-bits.json"}

# 새 부품: (id, 이름, 묶음, 설명)
NEW = [
    ("text-enter", "텍스트 등장", "모션·연출", "글자·단어 단위로 나타나는 제목·문장"),
    ("text-cycle", "텍스트 교체·타자", "모션·연출", "단어 바꾸기, 타자 효과"),
    ("text-accent", "텍스트 강조·글리치", "모션·연출", "반짝임·그라데이션·해독·손글씨 강조"),
    ("number-motion", "숫자 카운트", "모션·연출", "값이 굴러가며 바뀌는 숫자"),
    ("marquee", "마키·무한 흐름", "모션·연출", "로고·후기가 계속 흐르는 띠"),
    ("bg-pattern", "배경 패턴", "모션·연출", "점·격자·노이즈, 약한 움직임"),
    ("bg-effect", "배경 연출", "모션·연출", "오로라·빛줄기·입자·셰이더처럼 강한 움직임"),
    ("border-effect", "테두리 효과", "모션·연출", "테두리를 따라 도는 빛·광택"),
    ("scroll-effect", "스크롤 연출", "모션·연출", "스크롤에 따라 나타나기·속도·진행"),
    ("pointer-effect", "포인터·커서", "모션·연출", "커서를 따라오는 효과, 확대경, 호버 광택"),
    ("celebrate", "축하·피드백", "모션·연출", "완료 순간 색종이·터짐"),
    ("connector", "연결선·궤도", "모션·연출", "요소 사이를 흐르는 선, 궤도 회전"),
    ("globe-map", "지구본·지도", "모션·연출", "3D 지구, 점 지도"),
    ("dock", "독·플로팅 툴바", "틀·이동", "아이콘이 커지는 독, 펼쳐지는 툴바"),
    ("carousel", "캐러셀·갤러리", "목록·표시", "넘겨 보는 카드·이미지·로고"),
    ("device-mockup", "기기 목업", "목록·표시", "브라우저·휴대폰·노트북 틀 안에 화면 보여 주기"),
    ("media", "이미지·영상", "AI·미디어", "영상 대화상자, 호버 재생, 이미지 효과"),
    ("theme-toggle", "테마 전환", "선택", "라이트·다크 전환 버튼과 전환 연출"),
    ("illustration", "일러스트·히어로 섹션", "모션·연출", "마케팅 화면용 움직이는 그림·히어로·기능 소개"),
    ("poll", "투표·설문", "선택", "선택지 투표와 결과 막대"),
]

# 이름 규칙 → 부품 id (위에서부터 먼저 맞는 것)
RULES = [
    (r"cursor|crosshair|magnet|follow", "pointer-effect"),
    (r"click-spark|splash", "celebrate"),
    (r"count-up|^counter$", "number-motion"),
    (r"logo-loop|infinite-moving|3d-marquee|infinite-scroll", "marquee"),
    (r"rotating-text|text-type|text-pressure|text-cursor|flip-words|typewriter", "text-cycle"),
    (r"split-text|blur-text|circular-text|fuzzy-text|true-focus|text-generate|text-reveal-card|scrambled|ascii-text|curved-loop|variable-proximity|scroll-float|scroll-reveal-text|falling-text|encrypt|text-hover|colorful-text|container-text-flip|layout-text-flip|pointer-highlight|hero-highlight", "text-enter"),
    (r"shiny-text|decrypted|glitch|gradient-text|cover$", "text-accent"),
    (r"star-border|electric-border|moving-border|hover-border|glowing", "border-effect"),
    (r"scroll-stack|scroll-velocity|scroll-reveal|sticky-scroll|container-scroll|tracing-beam|parallax|macbook-scroll|scroll", "scroll-effect"),
    (r"aurora|silk|galaxy|particles|waves|beams|lightning|plasma|iridescence|threads|orb|ballpit|grid-distortion|squares|hyperspeed|liquid|prism|lines|balatro|faulty|dark-veil|light-rays|meteors|sparkles|spotlight|lamp|wavy|vortex|boxes|shooting-stars|stars|noise|gradient-animation|background|canvas-reveal|dot-grid|grid-motion|letter-glitch|ripple|shape-blur|ribbons|metaballs|pixel-blast|color-bends|beams|evervault|vanish", "bg-effect"),
    (r"gooey-nav|pill-nav|card-nav|staggered-menu|flowing-menu|bubble-menu|navbar|floating-dock|^dock$|sidebar|notch|infinite-menu", "dock"),
    (r"gallery|masonry|carousel|images-slider|stack|focus-cards|layout-grid|apple-cards|draggable", "carousel"),
    (r"spotlight-card|tilted-card|profile-card|pixel-card|3d-card|wobble|glare|card|pin$|bento|lens", "card"),
    (r"animated-content|fade-content|animated-list|stagger", "text-enter"),
    (r"world-map", "globe-map"),
    (r"link-preview", "popover"),
    (r"sticky-banner", "alert"),
    (r"direction-aware-hover|moving-line", "pointer-effect"),
    (r"squiggly-text|canvas-text|colourful-text|text-flipping-board|ascii-art", "text-accent"),
    (r"chromatic-image|pixelated-canvas|svg-mask|webcam|scales", "media"),
    (r"features-section", "illustration"),
    (r"timeline", "timeline"),
    (r"tooltip", "tooltip"),
    (r"modal", "dialog"),
    (r"loader", "progress"),
    (r"testimonial", "marquee"),
    (r"compare", "media"),
    (r"file-upload", "file-upload"),
    (r"code-block", "code-editor"),
    (r"theme-toggler", "theme-toggle"),
    (r"number-ticker|rolling-number|timer", "number-motion"),
    (r"marquee|scroll-based-velocity|logo-carousel|logo-timeline|tweet-grid|testimonal-slider|integrations|animated-frameworks", "marquee"),
    (r"typing-animation|typewriter|word-rotate|morphing-text|text-3d-flip|spinning-text|terminal-animation", "text-cycle"),
    (r"text-reveal|scroll-progress|feature-sticky", "scroll-effect"),
    (r"blur-fade|text-animate|blur-in|fade-text|letter-pull-up|word-pull-up|gradual-spacing|multi-direction-slide|scale-letter|seperate-away|wavy-text|dia-text-reveal|kinetic-text|pixel-heading|pixel-paragraph|font-weight-text|text-gif|comic-text", "text-enter"),
    (r"gradient-text|shiny-text|aurora-text|hyper-text|highlighter|sparkles-text|line-shadow|video-text|gradient-heading|squiggle", "text-accent"),
    (r"border-beam|shine-border", "border-effect"),
    (r"^grid$", "bg-pattern"),
    (r"^map$", "globe-map"),
    (r"button|copy-", "button"),
    (r"globe|dotted-map|map-demo", "globe-map"),
    (r"animated-beam|orbiting|orbit-rotation|photon-beam|grid-beam|circuit-board", "connector"),
    (r"confetti|cool-mode", "celebrate"),
    (r"pointer|smooth-cursor|lens|glare-hover|illustration-cursor", "pointer-effect"),
    (r"grid-pattern|dot-pattern|flickering-grid|retro-grid|striped-pattern|hexagon-pattern|noise-texture|grid-demo|bg-image-texture|texture-overlay|stripe-bg-guides|fractal", "bg-pattern"),
    (r"meteors|particles|light-rays|warp-background|ripple|hacker-background|novatrix|dither|hero-|bg-animated-gradient|ai-blob|shader|fluted-glass|distorted-glass|edge-blur|progressive-blur|svg-bands|svg-shapes|svg-ripple|lightboard|icon-cloud|glyph-matrix|merging-bubbles|backlight", "bg-effect"),
    (r"^dock|toolbar|dynamic-island|floating-panel|side-panel", "dock"),
    (r"carousel|feature-carousel", "carousel"),
    (r"android|iphone|ipad|safari|browser|macbook|mac-screen|apple-|mock-browser", "device-mockup"),
    (r"video|pixel-image|bg-media", "media"),
    (r"poll|vote|voting|choice", "poll"),
    (r"card|bento|minimal-card|shadow-card|cutout|folded|neon-gradient|holographic|shift-card|magic-card|tweet-card", "card"),
    (r"animated-list|notification|toast", "notification"),
    (r"avatar", "avatar"),
    (r"terminal|code-block|code-comparison|marketing-feature-code", "code-editor"),
    (r"file-tree", "tree"),
    (r"file-icons", "file-upload"),
    (r"tabs", "tabs"),
    (r"segmented|toggle-group", "toggle-group"),
    (r"switch", "switch"),
    (r"select", "select"),
    (r"search|input|field", "input"),
    (r"otp", "otp"),
    (r"dropzone", "file-upload"),
    (r"progress|loading", "progress"),
    (r"badge|eyebrow", "badge"),
    (r"popover", "popover"),
    (r"drawer", "drawer"),
    (r"expandable|disclosure", "accordion"),
    (r"kanban|sortable", "sortable"),
    (r"analytics-chart|heatmap|graph", "chart"),
    (r"color-picker", "combobox"),
    (r"prompt|ai-instructions|agent-suggest|fluid-ai", "chat"),
    (r"speech-bubble|comment", "chat"),
    (r"onboarding|wizard", "stepper"),
    (r"keyboard", "kbd"),
    (r"security-checkpoint", "otp"),
    (r"collab", "avatar"),
    (r"gateway|illustration|marketing|organic|morph-surface|hero", "illustration"),
]

# 이름 규칙으로 못 고르는 것(주로 React Bits) — 이름 그대로 지정
EXACT = {}
for pid, names in {
    "text-accent": "ASCIIText DepthText EchoText FoldText MaskedHeading ParticleText StrokeText TechText WarpText Shuffle",
    "text-cycle": "SplitFlapText TextLoop",
    "bg-effect": "AeroShards Antigravity CRTWarp ChromaGrid Cubes DriftWall ElasticMesh EvilEye Ferrofluid FluidGlass GhostFibers GlassSurface GradientASCII GradientBlinds Grainient GridScan InfiniteSpiral LaserFlow LightPillar LightTunnel Lightfall MagicRings MetaBalls MetallicPaint MoltenMetal PixelSnow SideRays Strands CrystalizedBall ShapeGrid Scanner ElectricLogo ModelViewer Lanyard PaperCrumple MicroSlats",
    "media": "HalftoneReveal PixelTransition PixelSwap RefineFrame Shredder StickerPeel TearTicket",
    "pointer-effect": "ImageTrail PixelTrail",
    "carousel": "FlyingPosters",
    "border-effect": "BorderGlow",
    "input": "ElasticSlider MorphSlider WakeSlider SlideCommit",
    "radio-group": "JellyRadio", "checkbox": "SpringCheck", "switch": "BellToggle", "select": "OptionWheel",
    "thumb-feedback": "PeekRating PulseHeart", "stepper": "Stepper", "item": "SwipeRow Folder FolderFloat",
    "badge": "StatusMark", "recorder": "CallChip VoicePill", "progress": "CometDial SloshGauge", "chart": "Radar",
    "number-motion": "CodeSlots", "dropdown-menu": "BranchedMenu", "button": "GlassIcons",
    "streaming-text": "ThoughtLine", "scroll-effect": "GradualBlur",
}.items():
    for n in names.split():
        EXACT[n] = pid

cat = json.load(open("lib/catalog.json"))
have = {p["id"] for p in cat}
for pid, name, group, desc in NEW:
    if pid not in have:
        cat.append({"id": pid, "name": name, "group": group, "desc": desc, "candidates": []})
by_id = {p["id"]: p for p in cat}
for p in cat:
    p["candidates"] = [c for c in p["candidates"] if c["vendor"] not in VENDORS]

unmatched = []
for v, idx_path in VENDORS.items():
    meta = {x["name"]: x for x in json.load(open(idx_path))["items"]}
    files = [f for f in sorted(os.listdir(f"vendors/{v}/r")) if f.endswith(".tsx") and re.search(r"-demo(-\d+)?\.tsx$|^features-section", f)]
    if os.path.isdir(f"vendors/{v}/preview"):
        files += sorted(f for f in os.listdir(f"vendors/{v}/preview") if f.endswith(".tsx"))
    for f in files:
        n = f[:-4]
        base = re.sub(r"-demo(-\d+)?$", "", n)
        base = re.sub(r"-TS-TW$", "", base)
        base = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", base).lower()
        pid = EXACT.get(n) or next((p for r, p in RULES if re.search(r, base)), None)
        if not pid:
            unmatched.append(f"{v}/{n}")
            pid = "illustration"
        m = meta.get(n, {})
        title = m.get("title") or base.replace("-", " ").title()
        if title == n:
            title = base.replace("-", " ").title()
        by_id[pid]["candidates"].append({"key": f"{v}/{n}", "vendor": v, "name": n, "title": title, "desc": m.get("description", "")})

json.dump(cat, open("lib/catalog.json", "w"), ensure_ascii=False)
print("parts", len(cat), "candidates", sum(len(p["candidates"]) for p in cat))
print({p["id"]: len([c for c in p["candidates"] if c["vendor"] in VENDORS]) for p in cat if any(c["vendor"] in VENDORS for c in p["candidates"])})
print("규칙 없음 → illustration:", unmatched)
