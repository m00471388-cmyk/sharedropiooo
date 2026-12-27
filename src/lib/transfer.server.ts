export const MAX_FILE = 95 * 1024 * 1024;
export const MAX_FILES = 10;

export async function cf(): Promise<{ DB: any; FILES: any }> {
  // @ts-ignore provided by the Workers runtime
  const mod = await import("cloudflare:workers");
  return mod.env;
}

const hex = (b: ArrayBuffer | Uint8Array) =>
  Array.from(new Uint8Array(b as ArrayBuffer), (n) => n.toString(16).padStart(2, "0")).join("");
export const randomHex = () => hex(crypto.getRandomValues(new Uint8Array(24)).buffer);

export async function hashPassword(password: string, salt: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 10000 }, key, 256));
}

export function generateRoomCode() {
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => abc[n % abc.length]).join("");
}

export async function cleanupExpired() {
  const { DB, FILES } = await cf();
  const { results } = await DB.prepare("SELECT id FROM rooms WHERE expires_at < ? LIMIT 3").bind(new Date().toISOString()).all();
  for (const r of results) {
    const files = await DB.prepare("SELECT storage_path FROM room_files WHERE room_id = ?").bind(r.id).all();
    if (files.results.length) await FILES.delete(files.results.map((f: any) => f.storage_path));
    await DB.batch([
      DB.prepare("DELETE FROM room_files WHERE room_id = ?").bind(r.id),
      DB.prepare("DELETE FROM rooms WHERE id = ?").bind(r.id),
    ]);
  }
}
