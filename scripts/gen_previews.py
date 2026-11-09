# 설치된 후보 파일을 훑어 lib/previews.generated.ts(후보 key → 동적 import)를 만든다.
import json, os, glob, re, subprocess

# 타입 검사에서 오류 난 후보 파일은 미리보기에서 뺀다 (한 파일의 빌드 오류가 페이지 전체를 깨뜨리므로)
tsc = subprocess.run(["npx", "tsc", "--noEmit", "-p", "."], capture_output=True, text=True).stdout
err_files = set(re.findall(r"^((?:components|vendors|lib|hooks)/[^(]+)\(", tsc, re.M))
# 공용 파일 오류도 그 파일을 가져다 쓰는 후보를 깨뜨린다 → 가져오는 경로를 따라가며 표시
def deps(f, seen):
    try: src = open(f).read()
    except OSError: return
    for m in re.findall(r'from\s+"@/([^"]+)"', src):
        for ext in (".tsx", ".ts", "/index.tsx", "/index.ts"):
            g = m + ext
            if os.path.exists(g) and g not in seen:
                seen.add(g); deps(g, seen); break
def is_broken(f):
    seen = {f}; deps(f, seen)
    return bool(seen & err_files)
broken_files = None

cat = json.load(open("lib/catalog.json"))
keys = {c["key"] for p in cat for c in p["candidates"]}
paths = {}
for f in glob.glob("vendors/coss/p-*.tsx"):
    paths["coss/" + os.path.basename(f)[:-4]] = f
for f in glob.glob("components/examples/c-*.tsx"):
    paths["reui/" + os.path.basename(f)[:-4]] = f
for f in glob.glob("vendors/dice/examples/*.tsx"):
    paths["dice/" + os.path.basename(f)[:-4]] = f
for f in glob.glob("vendors/craft/*.tsx"):  # 직접 만든 모션
    paths["craft/" + os.path.basename(f)[:-4]] = f
for v in ("magicui", "cult", "eldora", "aceternity", "reactbits"):
    for f in glob.glob(f"vendors/{v}/r/*-demo*.tsx") + glob.glob(f"vendors/{v}/r/features-section*.tsx"):
        paths[f"{v}/" + os.path.basename(f)[:-4]] = f
    for f in glob.glob(f"vendors/{v}/preview/*.tsx"):  # scripts/gen_wrappers.py 가 만든 감싸개
        paths[f"{v}/" + os.path.basename(f)[:-4]] = f
lines = [
    "// 생성 파일: scripts/gen_previews.py. 손으로 고치지 않는다.",
    "export const previews: Record<string, () => Promise<Record<string, unknown>>> = {",
]
n = 0
broken_list = []
runtime_broken = {l.strip() for l in open(".vendor-config/runtime-broken.txt") if l.strip() and not l.startswith("#")} if os.path.exists(".vendor-config/runtime-broken.txt") else set()
for k in sorted(keys):
    if k in paths and (k in runtime_broken or is_broken(paths[k])):
        broken_list.append(k)
        continue
    if k in paths:
        imp = "@/" + paths[k][:-4]
        lines.append(f'  "{k}": () => import("{imp}"),')
        n += 1
lines.append("};")
broken = sorted(broken_list)
lines.append(f"export const broken: string[] = {json.dumps(broken)};")
lines.append(f"export const sourcePaths: Record<string, string> = {json.dumps({k: paths[k].replace("/preview/", "/r/") for k in keys if k in paths}, ensure_ascii=False)};")
open("lib/previews.generated.ts", "w").write("\n".join(lines) + "\n")
print(f"previews {n}/{len(keys)} broken {len(broken)} (오류 파일 {len(err_files)})")
missing = sorted(keys - set(paths))
print("missing", len(missing), missing[:20])
