import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import { getClip } from "@/lib/library-clips";
import { hasLibrarySession } from "@/lib/library-session";

export const runtime = "nodejs";

const noCache = { "Cache-Control": "private, no-store" };

function parseRange(value: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match) return;
  const [, from, to] = match;
  if (!from && !to) return;

  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || start > end) return;
  return { start, end };
}

async function serveClip(request: Request, { params }: RouteContext<"/library/media/[clip]">) {
  if (!(await hasLibrarySession())) {
    return new Response(null, { status: 401, headers: noCache });
  }

  const clip = getClip((await params).clip);
  if (!clip) return new Response(null, { status: 404, headers: noCache });

  const path = join(process.cwd(), "library-media", `${clip.slug}.mp4`);
  const file = await stat(path).catch(() => null);
  if (!file?.isFile() || !file.size) {
    return new Response(null, { status: 404, headers: noCache });
  }

  const range = request.method === "GET" ? request.headers.get("range") : null;
  const part = range ? parseRange(range, file.size) : undefined;
  if (range && !part) {
    return new Response(null, {
      status: 416,
      headers: { ...noCache, "Accept-Ranges": "bytes", "Content-Range": `bytes */${file.size}` },
    });
  }

  const headers = {
    ...noCache,
    "Accept-Ranges": "bytes",
    "Content-Type": "video/mp4",
    "Content-Length": String(part ? part.end - part.start + 1 : file.size),
    "X-Content-Type-Options": "nosniff",
    ...(part && { "Content-Range": `bytes ${part.start}-${part.end}/${file.size}` }),
  };
  const body = request.method === "HEAD"
    ? null
    : Readable.toWeb(createReadStream(path, part)) as ReadableStream<Uint8Array>;
  return new Response(body, { status: part ? 206 : 200, headers });
}

export const GET = serveClip;
export const HEAD = serveClip;
