// 후보의 원본 코드 보기 (설치된 파일만, 생성된 경로 목록 밖은 읽지 않음)
import { promises as fs } from "fs";
import path from "path";
import { sourcePaths } from "@/lib/previews.generated";

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key") ?? "";
  const rel = sourcePaths[key];
  if (!rel) return new Response("없음", { status: 404 });
  return new Response(await fs.readFile(path.join(process.cwd(), rel), "utf8"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
