-- Dedicated website database. No dependency on registration, payments or app users.
CREATE TABLE IF NOT EXISTS website_chat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at INTEGER NOT NULL,
  thread TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  topic TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('answered','enquiry','off-topic','private'))
);
CREATE INDEX IF NOT EXISTS website_chat_age ON website_chat(created_at);
CREATE INDEX IF NOT EXISTS website_chat_thread ON website_chat(thread,id);
