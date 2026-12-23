import { mkdirSync } from "node:fs";
import { dirname, isAbsolute } from "node:path";
import { DatabaseSync } from "node:sqlite";

export type GameReview = { id: string; game: string; rating: number; message: string; name: string; createdAt: number; emailed: boolean; emailNote: string };
type Row = { id: string; game: string; rating: number; message: string; name: string; created_at: number; emailed: number; email_note: string };

const HOUR = 3600;
export const VISITOR_LIMIT = 6;
export const HOURLY_LIMIT = 300;

/** Player feedback for our games. The file must live outside the deployment folder, so a new deploy never wipes it. */
export class GameReviewsDatabase {
  private readonly database: DatabaseSync;

  constructor(filename: string) {
    if (filename !== ":memory:" && !isAbsolute(filename)) throw new Error("The game reviews file needs an absolute path.");
    if (filename !== ":memory:") mkdirSync(dirname(filename), { recursive: true, mode: 0o700 });
    this.database = new DatabaseSync(filename);
    this.database.exec(`
      PRAGMA busy_timeout = 5000;
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS game_reviews (
        id TEXT PRIMARY KEY NOT NULL, visitor_hash TEXT NOT NULL,
        game TEXT NOT NULL, rating INTEGER NOT NULL, message TEXT NOT NULL,
        name TEXT NOT NULL, created_at INTEGER NOT NULL, emailed INTEGER DEFAULT 0 NOT NULL
      );
      CREATE INDEX IF NOT EXISTS game_reviews_time ON game_reviews (created_at);
    `);
    const columns = this.database.prepare("PRAGMA table_info(game_reviews)").all() as unknown as { name: string }[];
    if (!columns.some(column => column.name === "email_note")) this.database.exec("ALTER TABLE game_reviews ADD COLUMN email_note TEXT DEFAULT '' NOT NULL");
  }

  /** "duplicate" when the same form was already saved, "limited" when too many arrive in an hour. */
  add(review: { id: string; visitorHash: string; game: string; rating: number; message: string; name: string }, now: number): "saved" | "duplicate" | "limited" {
    if (this.database.prepare("SELECT 1 FROM game_reviews WHERE id = ?").get(review.id)) return "duplicate";
    const result = this.database.prepare(`INSERT OR IGNORE INTO game_reviews (id, visitor_hash, game, rating, message, name, created_at)
      SELECT ?, ?, ?, ?, ?, ?, ?
      WHERE (SELECT COUNT(*) FROM game_reviews WHERE visitor_hash = ? AND created_at > ?) < ${VISITOR_LIMIT}
        AND (SELECT COUNT(*) FROM game_reviews WHERE created_at > ?) < ${HOURLY_LIMIT}`)
      .run(review.id, review.visitorHash, review.game, review.rating, review.message, review.name, now, review.visitorHash, now - HOUR, now - HOUR);
    return Number(result.changes) ? "saved" : "limited";
  }

  /** An empty note means the email went out; otherwise it says why it did not. */
  setEmailResult(id: string, note: string) { this.database.prepare("UPDATE game_reviews SET emailed = ?, email_note = ? WHERE id = ?").run(note ? 0 : 1, note.slice(0, 300), id); }
  /** True when this visitor wrote the review. */
  wroteBy(id: string, visitorHash: string) { return !!this.database.prepare("SELECT 1 FROM game_reviews WHERE id = ? AND visitor_hash = ?").get(id, visitorHash); }
  get(id: string) { return this.list(1, id)[0]; }
  remove(id: string) { return Number(this.database.prepare("DELETE FROM game_reviews WHERE id = ?").run(id).changes) > 0; }

  list(limit = 1000, id?: string): GameReview[] {
    const rows = this.database.prepare("SELECT id, game, rating, message, name, created_at, emailed, email_note FROM game_reviews WHERE ? IS NULL OR id = ? ORDER BY created_at DESC, rowid DESC LIMIT ?").all(id ?? null, id ?? null, limit) as unknown as Row[];
    return rows.map(row => ({ id: row.id, game: row.game, rating: row.rating, message: row.message, name: row.name, createdAt: row.created_at, emailed: !!row.emailed, emailNote: row.email_note }));
  }

  close() { this.database.close(); }
}
