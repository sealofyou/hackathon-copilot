import test from "node:test";
import assert from "node:assert/strict";

import { validateConfig } from "../src/config.mjs";

test("validateConfig accepts the example-shaped config", () => {
  const result = validateConfig({
    user: { timezone: "Asia/Shanghai" },
    tables: {
      hackathonIntel: { url: "", appToken: "", tableId: "" },
      personalTodo: { url: "", appToken: "", tableId: "" }
    },
    behavior: {
      autoInit: true,
      preferDirectImageRead: true,
      enableOcrFallback: true,
      enableDiscovery: false,
      enableTaskify: true
    }
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test("validateConfig reports missing required sections", () => {
  const result = validateConfig({
    user: { timezone: "Asia/Shanghai" },
    tables: {
      hackathonIntel: { url: "", appToken: "", tableId: "" }
    }
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /tables\.personalTodo/);
  assert.match(result.errors.join("\n"), /behavior/);
});
