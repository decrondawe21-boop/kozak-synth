import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const dataDir = path.join(process.cwd(), ".data");
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, "kozak-synth.db"));
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    artwork_slug TEXT NOT NULL,
    license_id TEXT NOT NULL,
    email TEXT NOT NULL,
    country TEXT NOT NULL,
    eur_amount INTEGER NOT NULL,
    crypto_asset TEXT NOT NULL,
    crypto_amount TEXT NOT NULL,
    blockchain TEXT NOT NULL,
    tx_hash TEXT,
    created_at TEXT NOT NULL,
    paid_at TEXT,
    status TEXT NOT NULL,
    license_issue_id TEXT,
    quote_expires_at TEXT NOT NULL
  )
`);

export type Order = {
  id: string; artwork_slug: string; license_id: string; email: string; country: string;
  eur_amount: number; crypto_asset: string; crypto_amount: string; blockchain: string;
  tx_hash: string | null; created_at: string; paid_at: string | null; status: string;
  license_issue_id: string | null; quote_expires_at: string;
};

export function createOrder(order: Order) {
  db.prepare(`INSERT INTO orders VALUES (
    @id,@artwork_slug,@license_id,@email,@country,@eur_amount,@crypto_asset,@crypto_amount,
    @blockchain,@tx_hash,@created_at,@paid_at,@status,@license_issue_id,@quote_expires_at
  )`).run(order);
  return order;
}

export function getOrder(id: string) {
  return db.prepare("SELECT * FROM orders WHERE id = ?").get(id) as Order | undefined;
}

export function markOrderPaid(id: string, txHash: string) {
  const licenseId = `LIC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  db.prepare("UPDATE orders SET status='paid', paid_at=?, tx_hash=?, license_issue_id=? WHERE id=?")
    .run(new Date().toISOString(), txHash, licenseId, id);
  return getOrder(id);
}
