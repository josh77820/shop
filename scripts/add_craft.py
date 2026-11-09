# 직접 만든 모션(vendors/craft/)을 부품에 붙인다. 디자인 좋은 사이트의 기법을 조사해 우리 코드로 새로 쓴 것.
# 조사: docs/모션_조사.md. url 은 참고한 사이트·글(코드를 옮기지 않음).
# 사용: python3 -I scripts/add_craft.py
import json

CRAFT = [
    ("press-button", "button", "누름 피드백 (0.97)", "누르는 순간 3% 줄어듦", "https://emilkowal.ski/ui/7-practical-animation-tips"),
    ("async-button", "button", "로딩 → 완료 버튼", "빠른 요청은 로딩 없이, 느린 요청은 최소 400ms 표시 후 체크", "https://vercel.com/design/guidelines"),
    ("mesh-gradient", "bg-effect", "히어로 메시 그라데이션", "흐린 색 원 4개가 20~30초 주기로 흐름 (Stripe 홈 기법)", "https://stripe.com"),
    ("spotlight-cards", "pointer-effect", "커서 스포트라이트 카드", "카드 사이를 지나도 이어지는 빛, 테두리만 밝게", "https://codepen.io/inescodes/pen/PoxMyvX"),
    ("scroll-sequence", "scroll-effect", "스크롤 고정 섹션", "스크롤 진행률로 그림 프레임·글 단계 교체 (Apple 제품 페이지 기법)", "https://css-tricks.com/lets-make-one-of-those-fancy-scrolling-animations-used-on-apple-product-pages/"),
    ("toast-stack", "toast", "쌓이는 토스트", "3장까지 접히고 마우스를 올리면 펼침, 끌어 닫기 (Sonner 수치)", "https://github.com/emilkowalski/sonner"),
    ("bottom-sheet", "drawer", "끌어 닫는 바텀시트", "25% 또는 빠르게 던지면 닫힘, 뒤 화면이 작아짐 (Vaul 수치)", "https://github.com/emilkowalski/vaul"),
    ("shared-card", "card", "카드 → 상세 공유 요소 전환", "카드 조각이 각자 제자리로 이어져 커짐 (Family 지갑 기법)", "https://benji.org/family-values"),
    ("number-roll", "number-motion", "자릿수 굴러가는 가격", "커지면 위로, 작아지면 아래로 900ms (NumberFlow 수치)", "https://number-flow.barvian.me"),
    ("morph-menu", "dropdown-menu", "모핑 드롭다운 메뉴", "메뉴를 옮겨도 상자 한 장이 모양만 바꿈 (Stripe 상단 메뉴 기법)", "https://css-tricks.com/how-to-make-a-stripe-style-dropdown-menu/"),
    ("origin-popover", "popover", "원점에서 나오는 메뉴·툴팁", "0.93→1, 125ms. 툴팁 무리는 첫 번째만 기다림", "https://emilkowal.ski/ui/7-practical-animation-tips"),
    ("tab-underline", "tabs", "미끄러지는 탭 밑줄", "밑줄·hover 배경이 탭 사이를 이동 (layoutId)", "https://motion.dev/docs/react-layout-animations"),
    ("reorder-list", "sortable", "미끄러지는 순서 바꾸기", "끌기·정렬 버튼·Alt+↑↓, 위치 변경 알림", "https://motion.dev/docs/react-reorder"),
    ("height-tray", "stepper", "높이가 바뀌는 단계 트레이", "단계마다 높이가 스프링으로 맞춰지고 내용이 밀려 들어옴 (Family 트레이 기법)", "https://benji.org/family-values"),
    ("view-transition", "page-transition", "썸네일이 이어지는 화면 전환", "View Transitions API, 미지원 브라우저는 바로 바뀜", "https://developer.chrome.com/docs/web-platform/view-transitions/same-document"),
]

cat = json.load(open("lib/catalog.json"))
if not any(p["id"] == "page-transition" for p in cat):
    cat.append({"id": "page-transition", "name": "화면 전환", "group": "모션·연출", "desc": "목록→상세처럼 화면이 바뀔 때 공통 요소를 이어 주기", "candidates": []})
by = {p["id"]: p for p in cat}
for p in cat:
    p["candidates"] = [c for c in p["candidates"] if c["vendor"] != "craft"]
for name, pid, title, desc, url in CRAFT:
    by[pid]["candidates"].insert(0, {"key": f"craft/{name}", "vendor": "craft", "name": name, "title": title, "desc": desc, "url": url})
json.dump(cat, open("lib/catalog.json", "w"), ensure_ascii=False)
print("craft", len(CRAFT), "parts", len(cat))
