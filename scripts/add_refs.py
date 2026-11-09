# 부품마다 무료 디자인 레퍼런스 링크(refs)를 붙인다. 화면 캡처·코드를 긁어 오지 않고 해당 페이지로 가는 링크만 둔다.
# - component.gallery: 여러 디자인 시스템의 같은 부품을 모아 둔 무료 사이트
# - 당근 SEED Design: 코드·가이드 공개(Apache-2.0)
# - Refero: 실제 서비스 화면 검색(무료는 검색 횟수 제한)
# 주소는 2026-11-09 에 사이트맵·curl 로 200 을 확인한 것만 넣었다.
# 사용: python3 -I scripts/add_refs.py
import json
from urllib.parse import quote

CG = {  # 부품 id → component.gallery 슬러그
    "app-shell": "header", "sidebar": "navigation", "breadcrumb": "breadcrumbs", "tabs": "tabs", "pagination": "pagination",
    "button": "button", "input": "text-input", "textarea": "textarea", "field": "form", "date-picker": "datepicker",
    "file-upload": "file-upload", "select": "select", "combobox": "combobox", "checkbox": "checkbox", "radio-group": "radio-button",
    "switch": "toggle", "toggle-group": "segmented-control", "thumb-feedback": "rating", "card": "card", "item": "list",
    "badge": "badge", "avatar": "avatar", "accordion": "accordion", "stepper": "stepper", "separator": "separator",
    "dialog": "modal", "alert-dialog": "modal", "drawer": "drawer", "sheet": "drawer", "popover": "popover", "tooltip": "tooltip",
    "dropdown-menu": "dropdown-menu", "alert": "alert", "toast": "toast", "empty": "empty-state", "skeleton": "skeleton",
    "spinner": "spinner", "progress": "progress-bar", "data-table": "table", "tree": "tree-view", "carousel": "carousel",
    "code-editor": "rich-text-editor", "media": "video", "mask-input": "date-input", "theme-toggle": "toggle",
}
SEED = {  # 부품 id → SEED 슬러그
    "button": "action-button", "input": "search-input", "textarea": "text-field-textarea", "field": "text-field-input",
    "date-picker": "date-picker", "file-upload": "attachment-field", "select": "select-box", "checkbox": "checkbox",
    "radio-group": "radio-group", "switch": "switch", "toggle-group": "segmented-control", "filter-chips": "chip-tabs",
    "thumb-feedback": "reaction-button", "item": "list", "badge": "badge", "avatar": "avatar", "accordion": "accordion",
    "separator": "divider", "dialog": "dialog", "alert-dialog": "alert-dialog", "drawer": "bottom-sheet", "sheet": "side-panel",
    "popover": "popover", "tooltip": "help-bubble-tooltip", "dropdown-menu": "menu-sheet", "alert": "callout",
    "toast": "snackbar", "empty": "result-section", "skeleton": "skeleton", "spinner": "progress-circle",
    "progress": "progress-circle", "tabs": "tabs", "pagination": "pagination", "card": "article", "otp": "segmented-text-input",
    "scroll-area": "scroll-fog", "notification": "page-banner", "data-table": "table-pagination",
}
REFERO_Q = {  # 영어 검색어(Refero 는 영어 검색)
    "app-shell": "tab bar", "sidebar": "sidebar", "password": "password", "otp": "verification code", "filter-chips": "filter",
    "empty": "empty state", "notification": "notifications", "chat": "chat", "streaming-text": "ai chat", "recorder": "voice recording",
    "audio-player": "audio player", "transcript": "transcript", "data-table": "table", "chart": "chart", "stat": "dashboard",
    "share": "share", "onboarding": "onboarding", "poll": "poll", "device-mockup": "landing page", "illustration": "hero",
    "marquee": "logo cloud", "dock": "toolbar", "theme-toggle": "dark mode",
}

cat = json.load(open("lib/catalog.json"))
for p in cat:
    refs = []
    if p["id"] in CG:
        refs.append({"label": "component.gallery", "url": f"https://component.gallery/components/{CG[p['id']]}/"})
    if p["id"] in SEED:
        refs.append({"label": "당근 SEED", "url": f"https://seed-design.io/react/components/{SEED[p['id']]}"})
    q = REFERO_Q.get(p["id"]) or (CG.get(p["id"], p["id"]).replace("-", " ") if p["group"] != "모션·연출" else None)
    if q:
        refs.append({"label": "Refero 검색", "url": f"https://refero.design/search?query={quote(q)}"})
    p["refs"] = refs
json.dump(cat, open("lib/catalog.json", "w"), ensure_ascii=False)
print("refs 있는 부품", sum(1 for p in cat if p["refs"]), "/", len(cat))
