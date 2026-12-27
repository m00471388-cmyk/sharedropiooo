import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { cf, cleanupExpired, generateRoomCode, hashPassword, randomHex, MAX_FILE, MAX_FILES } from "./transfer.server";

const createRoomSchema = z.object({
  name: z.string().trim().max(120).optional(),
  note: z.string().trim().max(280).optional(),
  password: z.string().min(4).max(128).optional(),
  expiryHours: z.union([z.literal(1), z.literal(6), z.literal(24), z.literal(72)]).optional(),
});

export const createRoom = createServerFn({ method: "POST" })
  .validator(createRoomSchema)
  .handler(async ({ data }) => {
    const { DB } = await cf();
    await cleanupExpired();
    const salt = randomHex();
    const room = {
      id: crypto.randomUUID(),
      code: generateRoomCode(),
      name: data.name ?? null,
      note: data.note ?? null,
      expires_at: new Date(Date.now() + (data.expiryHours ?? 6) * 3600000).toISOString(),
      has_password: !!data.password,
      token: randomHex(),
    };
    await DB.prepare("INSERT INTO rooms VALUES (?,?,?,?,?,?,?,?,?)")
      .bind(room.id, room.code, room.name, room.note, room.expires_at,
        data.password ? await hashPassword(data.password, salt) : null, salt, room.token, randomHex())
      .run();
    return { room };
  });

export const joinRoom = createServerFn({ method: "POST" })
  .validator(z.object({ code: z.string().trim().length(6), password: z.string().max(128).optional() }))
  .handler(async ({ data }) => {
    const { DB } = await cf();
    const r = await DB.prepare("SELECT * FROM rooms WHERE code = ? AND expires_at > ?")
      .bind(data.code.toUpperCase(), new Date().toISOString()).first();
    if (!r) return { status: "not_found" as const };
    if (r.pw_hash) {
      if (!data.password) return { status: "password_required" as const, code: r.code as string };
      if ((await hashPassword(data.password, r.salt)) !== r.pw_hash)
        return { status: "password_invalid" as const, code: r.code as string };
    }
    const { results } = await DB.prepare("SELECT id, original_name, size_bytes, mime_type, uploaded_at FROM room_files WHERE room_id = ? ORDER BY uploaded_at DESC").bind(r.id).all();
    const room = { id: r.id as string, code: r.code as string, name: r.name as string | null, note: r.note as string | null, expires_at: r.expires_at as string, has_password: !!r.pw_hash };
    const files = (results as any[]).map((f) => ({ ...f, downloadUrl: `/api/public/file?id=${f.id}&t=${r.read_token}` }));
    return { status: "ok" as const, room, files };
  });

export const requestUpload = createServerFn({ method: "POST" })
  .validator(z.object({
    roomId: z.string().uuid(),
    token: z.string().min(1),
    fileName: z.string().min(1).max(255),
    fileSize: z.number().int().positive().max(MAX_FILE, "Each file must be 95 MB or smaller"),
    mimeType: z.string().max(255).optional(),
  }))
  .handler(async ({ data }) => {
    const { DB } = await cf();
    const room = await DB.prepare("SELECT id FROM rooms WHERE id = ? AND owner_token = ?").bind(data.roomId, data.token).first();
    if (!room) throw new Error("Not allowed");
    const q = new URLSearchParams({ room: data.roomId, t: data.token, name: data.fileName });
    return { signedUrl: `/api/public/file?${q}`, storagePath: data.roomId };
  });
