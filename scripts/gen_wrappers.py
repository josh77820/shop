# 예시(데모)가 없는 부품(React Bits, Aceternity ui)을 미리보기로 그리려고, 필수 props 에 견본 값을 넣은 감싸개 파일을 만든다.
# vendors/<vendor>/r/<이름>.tsx → vendors/<vendor>/preview/<이름>.tsx
# 필수 props 중 견본을 만들 수 없는 타입(객체 배열 등)이 있으면 감싸개를 만들지 않고 목록에 남긴다.
# 사용: python3 -I scripts/gen_wrappers.py reactbits aceternity
import os, re, sys, json, shutil

IMG = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=70"
# 같은 주소가 여러 번 들어가면 key 가 겹치므로 배열에는 서로 다른 사진을 넣는다(레지스트리 예시에 쓰인 주소)
IMGS = [f"https://images.unsplash.com/photo-{i}?w=800&q=70" for i in (
    "1500530855697-b586d89ba3ee", "1736606355698-5efdb410fe93", "1720048171230-c60d162f93a0", "1719937050517-68d4e2a1702e",
    "1749738456487-2af715ab65ea", "1730326405863-c6fa7e499a6e", "1573790387438-4da905039392", "1555400038-63f5ba517a47")]


def sample(key, typ, src="", depth=0):
    t = typ.strip().rstrip(";").strip()
    # 'string | null' 처럼 null·undefined 섞인 합집합은 앞쪽 값으로
    if "|" in t and not t.startswith("{") and re.search(r"\b(null|undefined)\b", t):
        t = [x.strip() for x in t.split("|") if x.strip() not in ("null", "undefined")][0]
    # 'string | string[]' 같은 일반 합집합은 첫 항목으로(글자 리터럴 합집합은 아래에서 따로)
    if "|" in t and not t.startswith(("{", "'", '"')) and "=>" not in t:
        t = t.split("|")[0].strip()
    # 객체 배열: { a: T }[] 또는 Name[] (Name 이 이 파일 안 interface/type)
    m = re.fullmatch(r"(?:Array<\s*(.+)\s*>|(.+)\[\])", t, re.S)
    if m and depth < 2:
        inner = (m.group(1) or m.group(2)).strip()
        body = inner[1:-1] if inner.startswith("{") and inner.endswith("}") else dict(props_block(src, inner)).get(inner)
        if body is not None:
            one = obj_sample(body, src, depth + 1)
            if one is None:
                return None
            one = one.replace(json.dumps(IMG), '"__IMG__"')
            return "[" + ", ".join(one.replace("__N__", str(i + 1)).replace("__IMG__", IMGS[i]) for i in range(4)) + "]"
    if t.startswith("{") and t.endswith("}") and depth < 2:
        return obj_sample(t[1:-1], src, depth + 1)
    if re.fullmatch(r"\w+", t) and t[0].isupper() and depth < 2:
        body = dict(props_block(src, t)).get(t)
        if body is not None:
            return obj_sample(body, src, depth + 1)
    k = key.lower()
    if t in ("string",) or re.fullmatch(r"(['\"][^'\"]*['\"]\s*\|?\s*)+", t):
        if re.fullmatch(r"(['\"][^'\"]*['\"]\s*\|?\s*)+", t):
            return re.match(r"\s*(['\"][^'\"]*['\"])", t).group(1)
        if any(w in k for w in ("model", "gltf", "glb", "font", "json", "hdr", "env")):
            return None  # 3D 모델·글꼴 파일 주소는 견본을 만들 수 없다
        if any(w in k for w in ("src", "image", "img", "url", "photo", "avatar")):
            return json.dumps(IMG)
        if "href" in k or "link" in k:
            return '"#"'
        if "color" in k:
            return '"#7c5cff"'
        return '"Design in motion"'
    if t == "number":
        return "100"
    if t == "boolean":
        return "true"
    if t in ("string[]", "Array<string>"):
        if any(w in k for w in ("image", "src", "photo")):
            return json.dumps(IMGS)
        if "color" in k:
            return '["#7c5cff", "#22d3ee", "#f472b6"]'
        return '["Design", "Motion", "Detail", "Craft"]'
    if t in ("number[]",):
        return "[10, 40, 25, 60, 35]"
    if re.search(r"ReactNode|JSX\.Element|ReactElement", t):
        return "<span className=\"text-2xl font-semibold\">Design in motion</span>"
    if "=>" in t:
        return "() => {}"
    return None


def obj_sample(body, src, depth):
    fields = []
    for k, t in required(body):
        v = sample(k, t, src, depth)
        if v is None:
            return None
        if v.startswith('"') and k.lower() in ("title", "name", "text", "label", "quote", "description", "content"):
            v = '"' + {"title": "Title __N__", "name": "Name __N__", "text": "Word__N__", "label": "Item __N__",
                       "quote": "Small details make the product feel calm and quick.", "description": "Short description __N__",
                       "content": "Content __N__"}[k.lower()] + '"'
        if k.lower() in ("id", "value", "key") and v == "100":
            v = "__N__"
        # 배열 안 객체끼리 글자 값이 같으면 key 가 겹치므로 번호를 붙인다
        if k.lower() in ("id", "key", "value", "slug") and v.startswith('"'):
            v = f'"{k.lower()}-__N__"'
        elif v == '"#"':
            v = '"#item-__N__"'
        elif v.startswith('"') and "__N__" not in v and not v.startswith(('"http', '"#')):
            v = v[:-1] + ' __N__"'
        elif v.startswith("<span") and "__N__" not in v:
            v = v.replace("Design in motion</span>", "Item __N__</span>")
        fields.append(f"{k}: {v}")
    return "{ " + ", ".join(fields) + " }"


def props_block(src, name):
    # interface/type <이름> { ... } 전부
    for m in re.finditer(r"(?:interface|type)\s+(\w+)\b[^{=]*=?\s*\{", src):
        start = m.end()
        depth, i = 1, start
        while i < len(src) and depth:
            depth += {"{": 1, "}": -1}.get(src[i], 0)
            i += 1
        yield m.group(1), src[start : i - 1]


def required(block):
    """타입 본문에서 맨 바깥 단계의 필수 필드만 (이름, 타입)으로"""
    block = re.sub(r"//[^\n]*", "", block)
    parts, depth, cur = [], 0, ""
    for ch in block:
        if ch in "{([<":
            depth += 1
        elif ch in "})]>" and not (ch == ">" and cur.endswith("=")):
            depth = max(depth - 1, 0)
        if ch in ";\n," and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    out = []
    for s in parts:
        m = re.match(r"\s*(?:readonly\s+)?['\"]?(\w+)['\"]?(\?)?\s*:\s*(.+?)\s*$", s, re.S)
        if m and not m.group(2):
            out.append((m.group(1), m.group(3)))
    return out


def inline_block(src, comp):
    """export const Comp = ({ a, b }: { a: T; b?: U }) 처럼 매개변수에 바로 적은 타입"""
    m = re.search(r"export\s+(?:default\s+)?(?:function\s+%s\s*\(|const\s+%s\s*=\s*(?:React\.forwardRef[^(]*\()?\(?)" % (comp, comp), src)
    if not m:
        return ""
    i = m.end()
    # 구조 분해 { ... } 건너뛰기
    j = src.find("}", i)
    k = src.find(":", j)
    if j < 0 or k < 0 or k - j > 6:
        return ""
    rest = src[k + 1 :].lstrip()
    if rest.startswith("{"):
        depth, n = 0, 0
        for n, ch in enumerate(rest):
            depth += {"{": 1, "}": -1}.get(ch, 0)
            if depth == 0:
                break
        return rest[1:n]
    ref = re.match(r"(\w+)", rest)
    if ref:
        for name, body in props_block(src, ref.group(1)):
            if name == ref.group(1):
                return body
    return ""


def main_export(src, base):
    names = re.findall(r"export\s+(?:default\s+)?(?:function|const)\s+(\w+)", src)
    default = re.search(r"export\s+default\s+(?:function\s+)?(\w+)", src)
    pascal = "".join(w.capitalize() for w in re.split(r"[-_]", base))
    for cand in [base, pascal] + names:
        if cand in names:
            return cand, bool(default and default.group(1) == cand)
    if default:
        return default.group(1), True
    return None, False


skipped = {}
made = 0
for vendor in sys.argv[1:]:
    src_dir, out_dir = f"vendors/{vendor}/r", f"vendors/{vendor}/preview"
    shutil.rmtree(out_dir, ignore_errors=True)  # 건너뛴 부품의 옛 감싸개가 남지 않게
    os.makedirs(out_dir, exist_ok=True)
    for f in sorted(os.listdir(src_dir)):
        if not f.endswith(".tsx") or f.startswith("use-") or re.search(r"-demo(-\d+)?\.tsx$|^cards-demo|^features-section", f):
            continue
        base = f[:-4]
        src = open(f"{src_dir}/{f}").read()
        if re.search(r"useGLTF|GLTFLoader|FBXLoader|OBJLoader", src):
            skipped[f"{vendor}/{base}"] = "3D 모델 파일이 있어야 그려짐"
            continue
        comp, is_default = main_export(src, base)
        if not comp:
            skipped[f"{vendor}/{base}"] = "내보낸 부품 없음"
            continue
        blocks = dict(props_block(src, comp))
        block = inline_block(src, comp) or blocks.get(f"{comp}Props") or ""
        props, bad = [], []
        for k, t in required(block):
            if k == "children":
                continue
            v = sample(k, t, src)
            (props.append(f"{k}: {v}") if v else bad.append(f"{k}: {t[:40]}"))
        if bad:
            skipped[f"{vendor}/{base}"] = "견본 못 만든 필수 props: " + ", ".join(bad)
            continue
        imp = f'import {comp} from "@/vendors/{vendor}/r/{base}";' if is_default else f'import {{ {comp} }} from "@/vendors/{vendor}/r/{base}";'
        needs_children = re.search(r"\bchildren\b", block) is not None
        # props 는 함수 밖 상수로 둔다. 안에 두면 렌더마다 새 배열이 되어 useEffect 의존성이 계속 바뀌고 무한 갱신이 난다.
        spread = " {...PROPS}" if props else ""
        inner = f"<{comp}{spread}>\n        <span className=\"text-2xl font-semibold\">Design in motion</span>\n      </{comp}>" if needs_children else f"<{comp}{spread} />"
        const = f"const PROPS = {{ {', '.join(props)} }};\n\n" if props else ""
        open(f"{out_dir}/{base}.tsx", "w").write(
            f'"use client";\n// 생성 파일: scripts/gen_wrappers.py. 필수 props 에 견본 값만 넣어 그린다.\n{imp}\n\n{const}'
            f"export default function Preview() {{\n  return (\n    <div className=\"relative flex h-64 w-full items-center justify-center overflow-hidden\">\n      {inner}\n    </div>\n  );\n}}\n"
        )
        made += 1
json.dump(skipped, open(".vendor-config/wrappers-skipped.json", "w"), ensure_ascii=False, indent=1)
print("감싸개", made, "건너뜀", len(skipped))
