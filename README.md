# shop

UI/UX를 정할 때 참고하는 컴포넌트 갤러리. 공개 shadcn 레지스트리의 예시를 부품별로 모아, 고른 테마 색으로 그려 보고 마음에 드는 것을 모아 둔다.

- 부품 81종 · 후보 2,388개 (coss ui · ReUI 무료 · Dice UI · Magic UI · Cult UI · Eldora UI · Aceternity 무료 · React Bits)
- 직접 만든 모션 15개(`vendors/craft/`): 디자인 좋은 사이트(Stripe·Apple·Sonner·Vaul·Family 등)의 기법을 조사해 우리 코드로 새로 씀. 조사는 `docs/모션_조사.md`
- 부품마다 무료 디자인 레퍼런스 링크 (component.gallery · 당근 SEED · Refero 검색)
- 테마 프리셋 8개 × 라이트·다크 (오른쪽 위에서 고름, 브라우저에 기억)
- 모은 후보·메모는 `cart.json` 에 저장

## 실행

```bash
npm install
npm run dev   # http://localhost:3200
```

## 폴더

| 경로 | 하는 일 |
|---|---|
| `app/page.tsx` | 갤러리 화면 |
| `app/themes.css`, `lib/themes.ts` | 테마 프리셋 색 값과 목록 |
| `components/shop/` | 테마 고르기, 미리보기·코드 보기 |
| `lib/catalog.json` | 부품 분류와 후보 목록 |
| `lib/previews.generated.ts` | 후보 → 동적 import (생성 파일) |
| `vendors/<출처>/`, `components/examples/` | 받아 온 레지스트리 코드 |
| `docs/자료조사.md` | 컴포넌트·애니메이션·디자인 참조·컬러 자료 조사 |
| `vendors/craft/`, `docs/모션_조사.md` | 직접 만든 모션과 그 근거(사이트·수치·출처) |

## 후보 더 받기

```bash
python3 -I scripts/install_registry.py magicui .vendor-config/magicui.json   # 예시 + 의존 부품 받기
python3 -I scripts/add_motion_catalog.py                                     # 부품 분류에 붙이기
python3 -I scripts/gen_previews.py                                           # 타입 오류 난 후보는 깨진 후보로 빼고 미리보기 목록 생성
```

## 데모가 없는 부품

Aceternity ui·React Bits 는 레지스트리에 예시가 없어, `scripts/gen_wrappers.py` 가 필수 props 에 견본 값(글자·사진·숫자)을 넣은 감싸개(`vendors/<출처>/preview/`)를 만든다. 견본을 못 만든 부품은 `.vendor-config/wrappers-skipped.json` 에 남는다.

```bash
python3 -I scripts/gen_wrappers.py aceternity reactbits
python3 -I scripts/add_motion_catalog.py && python3 -I scripts/add_refs.py && python3 -I scripts/gen_previews.py
```

## 라이선스 — 이 저장소는 비공개로 둔다

받아 온 코드는 각 출처의 라이선스를 따른다.

| 출처 | 라이선스 |
|---|---|
| coss ui · ReUI · Dice UI · Magic UI · Cult UI · Eldora UI | MIT |
| Aceternity | Aceternity License — 소스 재배포·판매 금지. 공개 저장소에 올리면 안 됨 |
| React Bits | MIT + Commons Clause — 부품 자체 판매 금지 |

Aceternity 블록(히어로·CTA 등 188개)은 Pro 전용이라 무료 몫(ui 부품·데모 6개)만 들어 있다.
