// 모음 저장소: cart.json (로컬 개발 서버 전용)
import { promises as fs } from "fs";
import path from "path";

const FILE = path.join(process.cwd(), "cart.json");
const EMPTY = { picks: {}, partNotes: {}, updatedAt: null };

export async function GET() {
  try {
    return Response.json(JSON.parse(await fs.readFile(FILE, "utf8")));
  } catch {
    return Response.json(EMPTY);
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const data = { picks: body.picks ?? {}, partNotes: body.partNotes ?? {}, updatedAt: new Date().toISOString() };
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
  return Response.json(data);
}
