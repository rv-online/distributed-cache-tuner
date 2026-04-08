
import assert from "node:assert/strict";
import test from "node:test";
import { DistributedCacheTuner, seedData } from "../src/domain.js";

test("lists seeded nodes", () => {
  const engine = new DistributedCacheTuner(seedData);
  assert.equal(engine.list().length, 3);
});

test("computes nodes priorities", () => {
  const engine = new DistributedCacheTuner(seedData);
  const priorities = engine.priorities();
  assert.equal(priorities.length, 3);
  assert.ok(priorities.some((item) => item.priority === "medium" || item.priority === "high"));
});
