import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";

export const db = new Database(
  fileURLToPath(new URL("../papertrail.db", import.meta.url))
);

db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    reference    TEXT PRIMARY KEY,
    customerName TEXT NOT NULL,
    email        TEXT NOT NULL,
    service      TEXT NOT NULL CHECK (service IN ('POLICE_CERT','APOSTILLE','FINGERPRINT')),
    receivedOn   TEXT NOT NULL,
    stage        TEXT NOT NULL CHECK (stage IN ('RECEIVED','DOCS_CHECKED','SUBMITTED','ISSUED','DELIVERED','ON_HOLD')),
    stageSince   TEXT NOT NULL,
    neededBy     TEXT,
    heldFrom     TEXT,
    holdReason   TEXT
  );

  CREATE TABLE IF NOT EXISTS history (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    reference TEXT NOT NULL REFERENCES orders(reference),
    change    TEXT NOT NULL,
    changedBy TEXT NOT NULL,
    changedAt TEXT NOT NULL
  );
`);