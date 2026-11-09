# 레지스트리 색인 3곳(coss·ReUI 무료 c-*·Dice UI) → 부품 61종별 후보 목록 lib/catalog.json
# 부품 이름·분류·설명은 지금 lib/catalog.json 에서 읽고 후보만 다시 만든다.
# 사용: python3 -I scripts/build_catalog.py <레지스트리 json 폴더>
import json, re, sys, os
REG = sys.argv[1]
coss = [x for x in json.load(open(f"{REG}/coss.json"))["items"] if x["type"] == "registry:block" and x["name"].startswith("p-")]
reui = [x for x in json.load(open(f"{REG}/reui.json"))["items"] if x["type"] == "registry:block" and x["name"].startswith("c-")]
dice = [x for x in json.load(open(f"{REG}/dice.json"))["items"] if x["type"] == "registry:example"]

# 부품 id → (coss 분류, ReUI 접두어, Dice 예제 접두어)
M = {
 "app-shell": ([], ["c-sidebar"], []), "sidebar": ([], ["c-sidebar"], []), "breadcrumb": (["breadcrumb"], ["c-breadcrumb"], []),
 "tabs": (["tabs"], ["c-tabs"], []), "pagination": (["pagination"], ["c-pagination"], []), "toc": ([], ["c-scrollspy"], ["scroll-spy"]),
 "button": (["button"], ["c-button", "c-button-group"], []), "input": (["input", "input group", "search", "number field"], ["c-input", "c-input-group", "c-number-field"], []),
 "password": (["input group"], ["c-input-group"], []), "mask-input": ([], ["c-phone-input"], ["mask-input", "phone-input"]),
 "textarea": (["textarea"], ["c-textarea"], []), "field": (["field", "form", "fieldset", "label", "validation"], ["c-field", "c-label"], []),
 "date-picker": (["calendar", "date picker", "time"], ["c-calendar", "c-date-selector", "c-time-picker"], ["time-picker"]),
 "file-upload": ([], ["c-file-upload", "c-attachment", "c-file-type"], ["file-upload"]), "otp": (["otp field"], ["c-input-otp"], []),
 "select": (["select"], ["c-select", "c-native-select"], []), "combobox": (["combobox", "autocomplete"], ["c-combobox", "c-autocomplete"], ["combobox", "listbox", "tags-input", "mention"]),
 "checkbox": (["checkbox", "checkbox group"], ["c-checkbox"], ["checkbox-group"]), "radio-group": (["radio group"], ["c-radio-group"], []),
 "switch": (["switch"], ["c-switch"], []), "toggle-group": (["toggle group", "segmented control", "toggle"], ["c-toggle-group", "c-toggle"], ["segmented-input"]),
 "filter-chips": (["filter"], ["c-filters", "c-toggle-group"], ["faceted"]), "thumb-feedback": ([], ["c-rating"], ["rating"]),
 "card": (["card", "frame"], ["c-card", "c-frame"], []), "item": ([], ["c-item"], []), "key-value": ([], [], ["key-value"]),
 "badge": (["badge"], ["c-badge"], ["badge-overflow", "status"]), "avatar": (["avatar"], ["c-avatar"], ["avatar-group"]),
 "accordion": (["accordion", "collapsible"], ["c-accordion", "c-collapsible"], []), "timeline": ([], ["c-timeline"], ["timeline", "relative-time-card"]),
 "stepper": ([], ["c-stepper"], ["stepper"]), "sortable": ([], ["c-sortable"], ["sortable"]), "separator": (["separator"], ["c-separator"], []),
 "scroll-area": (["scroll area"], ["c-scroll-area"], ["scroller"]), "notification": ([], ["c-item"], []), "kbd": (["kbd"], ["c-kbd"], []),
 "dialog": (["dialog"], ["c-dialog"], ["responsive-dialog"]), "alert-dialog": (["alert dialog"], ["c-alert-dialog"], []),
 "drawer": (["drawer"], ["c-drawer"], []), "sheet": (["sheet"], ["c-sheet"], []), "popover": (["popover", "preview card"], ["c-popover", "c-hover-card"], []),
 "tooltip": (["tooltip"], ["c-tooltip"], []), "dropdown-menu": (["menu", "dropdown", "context menu"], ["c-dropdown-menu", "c-context-menu"], ["action-bar"]),
 "share": ([], [], ["qr-code"]), "alert": (["alert", "info", "warning", "error", "success"], ["c-alert"], ["banner"]),
 "toast": (["toast"], ["c-sonner"], []), "empty": (["empty state"], ["c-empty"], []), "skeleton": (["skeleton", "loading"], ["c-skeleton"], []),
 "spinner": (["spinner"], ["c-spinner"], []), "progress": (["progress", "meter"], ["c-progress"], ["circular-progress", "gauge"]),
 "streaming-text": ([], ["c-message"], []), "chat": (["composer"], ["c-message", "c-message-scroller", "c-bubble"], []),
 "recorder": ([], [], []), "audio-player": ([], [], ["media-player"]), "transcript": ([], [], []),
 "data-table": (["table", "tanstack"], ["c-data-grid", "c-table"], ["data-table"]), "chart": ([], ["c-chart"], []), "stat": ([], [], ["stat"]),
 "tree": ([], ["c-tree"], []), "resizable": ([], ["c-resizable"], []), "code-editor": (["text editor"], ["c-code-block"], []),
}
def pre(n): return re.sub(r"-\d+$", "", n)
def dpre(n): return re.sub(r"-demo$", "", n)

parts = [{k: p[k] for k in ("id", "name", "group", "desc")} for p in json.load(open("lib/catalog.json"))]

out = []
for p in parts:
    cc, rp, dp = M.get(p["id"], ([], [], []))
    cands = []
    for x in coss:
        if set(x.get("categories", [])) & set(cc):
            cands.append({"key": f'coss/{x["name"]}', "vendor": "coss", "name": x["name"], "title": x.get("description", "")})
    for x in reui:
        if pre(x["name"]) in rp:
            cands.append({"key": f'reui/{x["name"]}', "vendor": "reui", "name": x["name"], "title": (x.get("meta") or {}).get("label") or x.get("title", ""), "desc": x.get("description", "")})
    for x in dice:
        if any(dpre(x["name"]) == d or dpre(x["name"]).startswith(d + "-") for d in dp):
            cands.append({"key": f'dice/{x["name"]}', "vendor": "dice", "name": x["name"], "title": x["name"].replace("-", " ")})
    seen = set(); cands = [c for c in cands if not (c["key"] in seen or seen.add(c["key"]))]
    out.append({**p, "candidates": cands})
os.makedirs("lib", exist_ok=True)
json.dump(out, open("lib/catalog.json", "w"), ensure_ascii=False)
tot = sum(len(p["candidates"]) for p in out)
print(len(out), "parts", tot, "candidates")
print({p["id"]: len(p["candidates"]) for p in out})
