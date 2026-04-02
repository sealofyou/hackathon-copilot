import test from "node:test";
import assert from "node:assert/strict";

import { resolveProjectRoot } from "../src/project-root.mjs";

test("resolveProjectRoot returns a Windows-friendly absolute path", () => {
  const root = resolveProjectRoot("file:///E:/workspace/openclaw/data/workspace/projects/hackathon-copilot/src/cli.mjs");

  assert.equal(
    root,
    "E:\\workspace\\openclaw\\data\\workspace\\projects\\hackathon-copilot"
  );
});
