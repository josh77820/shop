# Dice UI 예제는 의존성 이름("stepper")이 shadcn 기본 레지스트리로 풀려 CLI 설치가 실패한다.
# 그래서 예제 JSON을 직접 받아 vendors/dice/examples/에 쓰고, 의존 부품은 @diceui/ 또는 shadcn 기본으로 따로 설치한다.
# 사용: python3 -I scripts/install_dice.py <dice.json 색인> <이름 목록 파일>
import json, os, re, subprocess, sys, urllib.request

idx = json.load(open(sys.argv[1]))["items"]
dice_ui = {x["name"] for x in idx if x["type"] == "registry:ui"}
names = [n.strip() for n in open(sys.argv[2]) if n.strip()]
os.makedirs("vendors/dice/examples", exist_ok=True)
deps, failed = set(), []

def fetch(name):
    with urllib.request.urlopen(f"https://diceui.com/r/base-nova/{name}.json", timeout=30) as r:
        return json.load(r)

def rewrite(src):
    src = re.sub(r'@/registry/bases/base/ui/', "@/vendors/dice/ui/", src)
    src = re.sub(r'@/registry/bases/base/(lib|hooks|components)/', r"@/vendors/dice/\1/", src)
    src = re.sub(r'@/registry/[a-z-]+/(?:base/)?ui/', "@/vendors/dice/ui/", src)
    return src

for n in names:
    try:
        d = fetch(n)
    except Exception as e:  # noqa: BLE001
        failed.append((n, str(e))); continue
    for dep in d.get("registryDependencies", []):
        deps.add(dep)
    for f in d["files"]:
        base = os.path.basename(f["path"])
        out = f"vendors/dice/examples/{base}"
        open(out, "w").write(rewrite(f["content"]))

ui = sorted("@diceui/" + x for x in deps if x in dice_ui)
other = sorted(x for x in deps if x not in dice_ui and not x.startswith("http"))
print("deps dice", len(ui), "shadcn", len(other))
for group in (ui, other):
    if group:
        r = subprocess.run(["npx", "-y", "shadcn@4.23.0", "add", *group, "-y"], stdin=subprocess.DEVNULL, capture_output=True, text=True)
        print(r.stdout[-600:], r.stderr[-600:])
print("failed", failed)
