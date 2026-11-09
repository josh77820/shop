# shop

UI/UX를 정할 때 참고하는 컴포넌트 갤러리. 공개 shadcn 레지스트리의 예시를 부품별로 모아, 고른 테마 색으로 그려 보고 마음에 드는 것을 모아 둔다.

- 부품 81종 · 후보 약 2,450개 (coss ui · ReUI 무료 · Dice UI · Magic UI · Cult UI · Eldora UI)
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

## 후보 더 받기

```bash
python3 -I scripts/install_registry.py magicui .vendor-config/magicui.json   # 예시 + 의존 부품 받기
python3 -I scripts/add_motion_catalog.py                                     # 부품 분류에 붙이기
python3 -I scripts/gen_previews.py                                           # 타입 오류 난 후보는 깨진 후보로 빼고 미리보기 목록 생성
```

## 라이선스

받아 온 코드는 각 출처의 라이선스를 따른다. 지금 들어 있는 출처는 모두 MIT. Aceternity(재배포 금지)·Animate UI·React Bits(Commons Clause)는 넣지 않았다 — `docs/자료조사.md` 6절 참고.
