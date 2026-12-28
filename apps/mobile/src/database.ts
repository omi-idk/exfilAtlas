import type { SQLiteDatabase } from "expo-sqlite";
import type { Mode, Task } from "./domain";

type Connection = Pick<
  SQLiteDatabase,
  "execAsync" | "getFirstAsync" | "getAllAsync" | "runAsync"
>;

export async function migrate(db: Connection) {
  await db.execAsync("PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL;");
  const version = (
    await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version")
  )?.user_version;
  if (version === 1) return;
  if (version !== 0) throw new Error("Unsupported database version");
  await db.execAsync("BEGIN IMMEDIATE");
  try {
    await db.execAsync(`
CREATE TABLE seasons(id TEXT PRIMARY KEY NOT NULL, startsAt TEXT, endsAt TEXT);
CREATE TABLE profiles(id TEXT PRIMARY KEY NOT NULL, level INTEGER NOT NULL CHECK(level>=1), faction TEXT NOT NULL CHECK(faction IN ('USEC','BEAR')), mode TEXT NOT NULL, seasonId TEXT REFERENCES seasons(id),
CHECK((mode IN ('regular','pve') AND seasonId IS NULL) OR (mode='pvp-season' AND seasonId IS NOT NULL)));
CREATE TABLE loyalty(profileId TEXT REFERENCES profiles(id), traderId TEXT, level INTEGER NOT NULL CHECK(level>=1), PRIMARY KEY(profileId,traderId)) WITHOUT ROWID;
CREATE TABLE snapshots(mode TEXT PRIMARY KEY NOT NULL, updated TEXT NOT NULL, revision INTEGER NOT NULL);
CREATE TABLE tasks(rowid INTEGER PRIMARY KEY, mode TEXT NOT NULL REFERENCES snapshots(mode), id TEXT NOT NULL, payload TEXT NOT NULL, UNIQUE(mode,id));
CREATE VIRTUAL TABLE names USING fts5(original, translated, tokenize='unicode61 remove_diacritics 2');
PRAGMA user_version=1;
COMMIT;`);
  } catch (error) {
    await db.execAsync("ROLLBACK");
    throw error;
  }
}

export async function replaceTasks(
  db: SQLiteDatabase,
  mode: Mode,
  tasks: Task[],
) {
  if (!tasks.length) throw new Error("Empty catalog");
  await db.withExclusiveTransactionAsync(async (tx) => {
    await tx.runAsync(
      "DELETE FROM names WHERE rowid IN (SELECT rowid FROM tasks WHERE mode=?)",
      mode,
    );
    await tx.runAsync("DELETE FROM tasks WHERE mode=?", mode);
    await tx.runAsync(
      "INSERT INTO snapshots VALUES(?,?,1) ON CONFLICT(mode) DO UPDATE SET updated=excluded.updated,revision=revision+1",
      mode,
      new Date().toISOString(),
    );
    for (const task of tasks) {
      const { lastInsertRowId } = await tx.runAsync(
        "INSERT INTO tasks(mode,id,payload) VALUES(?,?,?)",
        mode,
        task.id,
        JSON.stringify(task),
      );
      await tx.runAsync(
        "INSERT INTO names(rowid,original,translated) VALUES(?,?,?)",
        lastInsertRowId,
        task.name,
        task.es,
      );
    }
  });
}
export async function readCatalog(db: Connection, mode: Mode) {
  const meta = await db.getFirstAsync<{ updated: string }>(
    "SELECT updated FROM snapshots WHERE mode=?",
    mode,
  );
  const rows = await db.getAllAsync<{ payload: string }>(
    "SELECT payload FROM tasks WHERE mode=?",
    mode,
  );
  return {
    updated: meta?.updated ?? null,
    all: rows
      .map((row) => JSON.parse(row.payload) as Task)
      .sort((a, b) => a.name.localeCompare(b.name)),
  };
}
export async function search(db: Connection, mode: Mode, query: string) {
  const tokens = query.match(/[\p{L}\p{N}]+/gu);
  if (!tokens) return [];
  const expr = tokens
    .slice(0, 32)
    .map((word) => '"' + word + '"*')
    .join(" AND ");
  const rows = await db.getAllAsync<{ id: string }>(
    "SELECT id FROM tasks JOIN names ON names.rowid=tasks.rowid WHERE mode=? AND names MATCH ?",
    mode,
    expr,
  );
  return rows.map((row) => row.id);
}
