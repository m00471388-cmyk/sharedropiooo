import { createFileRoute } from "@tanstack/react-router";
import { cf, MAX_FILE, MAX_FILES } from "@/lib/transfer.server";

const fail = (status: number, error: string) => Response.json({ error }, { status });

export const Route = createFileRoute("/api/public/file")({
  server: {
    handlers: {
      PUT: async ({ request }) => {
        const q = new URL(request.url).searchParams;
        const { DB, FILES } = await cf();
        const size = Number(request.headers.get("content-length"));
        if (!size || size > MAX_FILE) return fail(413, "File too large");
        const room = await DB.prepare("SELECT id FROM rooms WHERE id = ? AND owner_token = ? AND expires_at > ?")
          .bind(q.get("room"), q.get("t"), new Date().toISOString()).first();
        if (!room) return fail(403, "Not allowed");
        const count = await DB.prepare("SELECT COUNT(*) AS n FROM room_files WHERE room_id = ?").bind(room.id).first();
        if (count.n >= MAX_FILES) return fail(409, "File limit reached");
        const id = crypto.randomUUID();
        const key = `${room.id}/${id}`;
        const type = request.headers.get("content-type") ?? "application/octet-stream";
        const saved = await FILES.put(key, request.body);
        await DB.prepare("INSERT INTO room_files VALUES (?,?,?,?,?,?,?)")
          .bind(id, room.id, key, (q.get("name") ?? "file").slice(0, 255), saved.size, type, new Date().toISOString()).run();
        return Response.json({ ok: true });
      },
      GET: async ({ request }) => {
        const q = new URL(request.url).searchParams;
        const { DB, FILES } = await cf();
        const f = await DB.prepare("SELECT f.storage_path, f.original_name FROM room_files f JOIN rooms r ON r.id = f.room_id WHERE f.id = ? AND r.read_token = ? AND r.expires_at > ?")
          .bind(q.get("id"), q.get("t"), new Date().toISOString()).first();
        const object = f && (await FILES.get(f.storage_path));
        if (!object) return fail(404, "Not found or expired");
        return new Response(object.body, {
          headers: {
            "content-type": "application/octet-stream",
            "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(f.original_name)}`,
            "cache-control": "private, no-store",
            "x-content-type-options": "nosniff",
          },
        });
      },
    },
  },
});
