import test from "node:test";
import assert from "node:assert/strict";

import { runMaterialDrivenPipeline } from "../src/pipeline.mjs";
import { runDiscoveryPipeline } from "../src/pipeline.mjs";

test("runMaterialDrivenPipeline stitches intake, normalization, recommendation, planning, and taskify", () => {
  const result = runMaterialDrivenPipeline({
    rawInput: "帮我看看这个比赛：https://example.com/hackathon",
    extractedFacts: {
      title: "Agent Builder Sprint",
      organizer: "Example Labs",
      tracks: ["AI Agent"],
      registrationDeadline: "2026-04-20T23:59:00+08:00",
      submissionDeadline: "2026-04-28T23:59:00+08:00",
      prizeSummary: "Mac mini"
    },
    availability: {
      weeklyHours: 8,
      preferredBlocks: ["工作日晚上"]
    },
    userProfile: {
      now: "2026-04-02T09:00:00+08:00",
      preferredTracks: ["Agent"]
    }
  });

  assert.equal(result.path, "A-path");
  assert.equal(result.intake.sourceType, "text_link");
  assert.equal(result.recommendation.status, "pursue");
  assert.equal(result.todo.milestones.length, 4);
  assert.equal(result.tasks.length, 4);
});

test("runDiscoveryPipeline returns a B-path result for proactive discovery", () => {
  const result = runDiscoveryPipeline({
    userIntent: "请主动帮我找适合做 Agent 的比赛并推进",
    discoveredFacts: {
      title: "Discovery Candidate",
      organizer: "Open Builder",
      tracks: ["AI Agent"],
      registrationDeadline: "2026-04-22T23:59:00+08:00",
      submissionDeadline: "2026-04-30T23:59:00+08:00",
      prizeSummary: "云资源和展示机会"
    },
    availability: {
      weeklyHours: 5,
      preferredBlocks: ["工作日晚上"]
    },
    userProfile: {
      now: "2026-04-02T09:00:00+08:00",
      preferredTracks: ["Agent", "Automation"]
    }
  });

  assert.equal(result.path, "B-path");
  assert.equal(result.intake.sourceType, "discovery_seed");
  assert.equal(result.recommendation.status, "pursue");
});
