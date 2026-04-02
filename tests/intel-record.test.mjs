import test from "node:test";
import assert from "node:assert/strict";

import { buildIntelRecord } from "../src/intel-record.mjs";

test("buildIntelRecord creates a stable dedupe key and process summary", () => {
  const record = buildIntelRecord({
    source: {
      sourceType: "text_link",
      sourceUrl: "https://example.com/hackathon",
      sourceLabel: "Example Hackathon"
    },
    facts: {
      title: "Example Hackathon 2026",
      organizer: "Example Labs",
      tracks: ["Agent", "Productivity"],
      prizeSummary: "Mac mini and cloud credits"
    },
    process: {
      extractionMethod: "web_fetch",
      confidenceLevel: "high",
      ocrTriggered: false,
      completeness: "medium",
      needsHumanReview: false,
      imageNotes: ""
    }
  });

  assert.equal(record.title, "Example Hackathon 2026");
  assert.equal(record.extractionMethod, "web_fetch");
  assert.equal(record.ocrTriggered, false);
  assert.match(record.dedupeKey, /^example-hackathon-2026:/);
  assert.ok(record.sourceHash.length > 10);
});
