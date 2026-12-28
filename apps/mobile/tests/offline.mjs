import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import test from "node:test";
import { migrate, replaceTasks, readCatalog, search } from "../src/database.ts";

function open(path) {
  const db = new DatabaseSync(path);
  const conn = {
    execAsync: (sql) => db.exec(sql),
    runAsync: (sql, ...args) => ({
      lastInsertRowId: db.prepare(sql).run(...args).lastInsertRowid,
    }),
    getFirstAsync: (sql, ...args) => db.prepare(sql).get(...args),
    getAllAsync: (sql, ...args) => db.prepare(sql).all(...args),
    close: () => db.close(),
    async withExclusiveTransactionAsync(fn) {
      db.exec("BEGIN EXCLUSIVE");
      try {
        await fn(conn);
        db.exec("COMMIT");
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
    },
  };
  return conn;
}
test("FTS5, reopening, rollback and profile isolation", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "atlas-"));
  const path = join(dir, "test.db");
  let db = open(path);
  t.after(() => {
    db.close();
    rmSync(dir, { recursive: true });
  });
  await migrate(db);
  db.runAsync("INSERT INTO profiles VALUES ('one',15,'BEAR','regular',NULL)");
  assert.throws(() =>
    db.runAsync(
      "INSERT INTO profiles VALUES ('bad',15,'BEAR','pvp-season',NULL)",
    ),
  );
  const task = { id: "test", name: "Test mission", es: "Misión de prueba" };
  await replaceTasks(db, "regular", [task]);
  await replaceTasks(db, "pve", [{ ...task, name: "Other", es: null }]);
  await assert.rejects(replaceTasks(db, "regular", [task, task]), /UNIQUE/);
  await assert.rejects(replaceTasks(db, "regular", []));
  db.close();
  db = open(path);
  await migrate(db);
  assert.deepEqual((await readCatalog(db, "regular")).all, [task]);
  assert.deepEqual(await search(db, "regular", "misio pru"), ["test"]);
  assert.deepEqual(await search(db, "regular", '"Test*'), ["test"]);
  assert.deepEqual(await search(db, "pve", "Test"), []);
  assert.deepEqual(await search(db, "regular", '* "'), []);
  assert.equal(db.getFirstAsync("SELECT level FROM profiles").level, 15);
  await replaceTasks(db, "regular", [{ ...task, name: "Updated" }]);
  assert.deepEqual(await search(db, "regular", "Test"), []);
  assert.deepEqual(await search(db, "pve", "Other"), ["test"]);
  assert.equal(
    db.getFirstAsync("SELECT revision FROM snapshots WHERE mode=?", "regular")
      .revision,
    2,
  );
});

if (process.env.LIVE_ATLAS === "1") {
  test("Private Club · real download and offline reopening", async (t) => {
    const { fetchTasks } = await import("../src/api.ts");
    const dir = mkdtempSync(join(tmpdir(), "atlas-live-"));
    const path = join(dir, "test.db");
    let db = open(path);
    t.after(() => {
      db.close();
      rmSync(dir, { recursive: true });
    });
    await migrate(db);
    const modes = ["regular", "pve", "pvp-season"];
    for (const mode of modes) {
      const tasks = await fetchTasks(mode);
      await replaceTasks(db, mode, tasks);
      console.log(mode, tasks.length);
    }
    db.close();
    db = open(path);
    await migrate(db);
    for (const mode of modes) {
      const { all } = await readCatalog(db, mode);
      const quest = all.find((q) => q.name === "Private Club");
      assert.ok(quest?.objectives.length);
      assert.ok(quest.url);
      console.log(mode, quest.id, quest.es, quest.trader, quest.maps);
      for (const term of ["Private Club", "Club Privado"]) {
        assert.ok((await search(db, mode, term)).includes(quest.id));
      }
    }
  });
}
