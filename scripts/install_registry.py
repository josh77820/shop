# shadcn 레지스트리 예시(데모)를 의존 부품까지 받아 vendors/<vendor>/r/ 한 폴더에 쓴다.
# CLI 를 쓰지 않는 이유: 레지스트리마다 경로 규칙(@/registry/...)이 달라 우리 폴더로 고쳐 써야 하고,
# 이름만 적힌 의존(button 등)이 엉뚱한 레지스트리로 풀리는 일이 있어서다(scripts/install_dice.py 와 같은 사정).
# 사용: python3 -I scripts/install_registry.py <vendor> <색인 json> [이름 ...]   (이름 없으면 색인의 예시 전부)
# 끝나면 필요한 npm 의존성 목록과 못 받은 것을 찍는다. 설치는 직접 npm install.
import json, os, re, sys, urllib.request

BASE = {
    "magicui": "https://magicui.design/r/{}.json",
    "cult": "https://www.cult-ui.com/r/{}.json",
    "eldora": "https://www.eldoraui.site/r/{}.json",
    "aceternity": "https://ui.aceternity.com/registry/{}.json",
    "reactbits": "https://reactbits.dev/r/{}.json",
}
SCOPE = {"magicui": "@magicui/", "cult": "@cult-ui/", "eldora": "@eldoraui/", "aceternity": "@aceternity/", "reactbits": "@react-bits/"}


def default_want(x):
    """이름을 안 주면 받을 항목: 혼자 그려지는 예시·블록"""
    if vendor == "aceternity":
        return x["type"] in ("registry:block", "registry:component")
    if vendor == "reactbits":
        return x["name"].endswith("-TS-TW")
    return x["type"] in ("registry:example", "registry:component") and re.search(r"-demo(-\d+)?$", x["name"])

vendor, index = sys.argv[1], json.load(open(sys.argv[2]))["items"]
names_in_index = {x["name"] for x in index}
want = sys.argv[3:] or [x["name"] for x in index if default_want(x)]
out_dir = f"vendors/{vendor}/r"
os.makedirs(out_dir, exist_ok=True)
REUI_UI = {f[:-4] for f in os.listdir("vendors/reui/ui") if f.endswith(".tsx")}

fetched, npm, missing, failed = {}, set(), set(), []


def fetch(url):
    req = urllib.request.Request(url, headers={"user-agent": "shop-registry-fetch"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def resolve(dep):
    """의존 이름 → (받을 URL 또는 None, 표시용 이름)"""
    if dep.startswith("http"):
        return dep, dep.rsplit("/", 1)[-1].removesuffix(".json")
    if dep.startswith(SCOPE[vendor]):
        n = dep[len(SCOPE[vendor]):]
        return BASE[vendor].format(n), n
    if dep.startswith("@"):
        missing.add(dep)
        return None, dep
    if dep in names_in_index:
        return BASE[vendor].format(dep), dep
    if dep in ("utils",) or dep in REUI_UI:  # shadcn 기본 부품은 이미 있는 reui ui 로 잇는다
        return None, dep
    missing.add("shadcn:" + dep)
    return None, dep


def get(name, url):
    if name in fetched:
        return
    try:
        d = fetch(url)
    except Exception as e:  # noqa: BLE001
        failed.append((name, str(e)[:80]))
        return
    fetched[name] = d
    for dep in d.get("dependencies") or []:
        npm.add(dep)
    for dep in d.get("registryDependencies") or []:
        u, n = resolve(dep)
        if u:
            get(n, u)


for n in want:
    get(n, BASE[vendor].format(n))

# 받은 파일 이름(확장자 뺌) → 우리 경로
local = {}
for d in fetched.values():
    for f in d.get("files", []):
        base = os.path.splitext(os.path.basename(f["path"]))[0]
        local[base] = f"@/vendors/{vendor}/r/{base}"


def rewrite(src):
    def reg(m):
        base = m.group(2).rsplit("/", 1)[-1]
        return m.group(1) + local.get(base, f"@/vendors/{vendor}/r/{base}") + m.group(1)

    src = re.sub(r'(["\'])@/registry/([^"\']+)\1', reg, src)

    def ui(m):
        base = m.group(2)
        if base in local:
            return m.group(1) + local[base] + m.group(1)
        if base in REUI_UI:
            return m.group(1) + f"@/vendors/reui/ui/{base}" + m.group(1)
        missing.add("ui:" + base)
        return m.group(0)

    src = re.sub(r'(["\'])@/components/ui/([^"\']+)\1', ui, src)
    src = re.sub(r'(["\'])@/(?:components|hooks|lib)/(?!utils\1)([^"\']+)\1',
                 lambda m: m.group(1) + local.get(m.group(2).rsplit("/", 1)[-1], m.group(0)[1:-1]) + m.group(1), src)
    # 예시가 상대 경로(../ui/x)로 부품을 부르는 경우
    src = re.sub(r'(["\'])\.\.?/(?:\.\./)*(?:ui|components|lib|hooks)/([^"\']+)\1',
                 lambda m: m.group(1) + local.get(m.group(2).rsplit("/", 1)[-1], m.group(0)[1:-1]) + m.group(1), src)
    src = re.sub(r'(["\'])framer-motion\1', r'\1motion/react\1', src)
    return src


written = 0
for d in fetched.values():
    for f in d.get("files", []):
        if "content" not in f:
            continue
        name = os.path.basename(f["path"])
        if not re.search(r"\.(tsx?|css)$", name):
            continue
        open(f"{out_dir}/{name}", "w").write(rewrite(f["content"]))
        written += 1

npm.discard("react")
npm = {re.sub(r"(.)@.*$", r"\1", x) for x in npm}
npm = {"motion" if x == "framer-motion" else x for x in npm}
installed = set(json.load(open("package.json")).get("dependencies", {}))
print(f"{vendor}: 예시 {len(want)}, 받은 항목 {len(fetched)}, 쓴 파일 {written}")
print("npm 필요(없는 것):", " ".join(sorted(npm - installed)) or "없음")
print("못 이은 의존:", sorted(missing))
print("받기 실패:", failed[:20])
