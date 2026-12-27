CREATE TABLE IF NOT EXISTS rooms(id TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL, name TEXT, note TEXT, expires_at TEXT NOT NULL, pw_hash TEXT, salt TEXT, owner_token TEXT NOT NULL, read_token TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS room_files(id TEXT PRIMARY KEY, room_id TEXT NOT NULL, storage_path TEXT NOT NULL, original_name TEXT, size_bytes INTEGER, mime_type TEXT, uploaded_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS files_room ON room_files(room_id);
CREATE TABLE IF NOT EXISTS messages(id INTEGER PRIMARY KEY, body TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
