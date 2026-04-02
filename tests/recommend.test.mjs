import test from "node:test";
import assert from "node:assert/strict";

import { recommendHackathon } from "../src/recommend.mjs";

test("recommendHackathon returns pursue when the event fits the user's focus and deadline is manageable", () => {
  const result = recommendHackathon(
    {
      title: "Agent Builder Sprint",
      tracks: ["AI Agent", "Automation"],
      recommendationNotes: "",
      registrationDeadline: "2026-04-20T23:59:00+08:00",
      submissionDeadline: "2026-04-28T23:59:00+08:00",
      completeness: "high",
      needsHumanReview: false
    },
    {
      now: "2026-04-02T09:00:00+08:00",
      preferredTracks: ["Agent", "Automation"]
    }
  );

  assert.equal(result.status, "pursue");
  assert.match(result.reason, /Agent/);
  assert.equal(result.nextStep, "generate_todo_plan");
});

test("recommendHackathon returns review when deadline pressure is too high", () => {
  const result = recommendHackathon(
    {
      title: "Weekend Hackathon",
      tracks: ["AI Agent"],
      registrationDeadline: "2026-04-03T23:59:00+08:00",
      submissionDeadline: "2026-04-04T23:59:00+08:00",
      completeness: "medium",
      needsHumanReview: true
    },
    {
      now: "2026-04-02T09:00:00+08:00",
      preferredTracks: ["Agent"]
    }
  );

  assert.equal(result.status, "review");
  assert.match(result.risks.join(" "), /时间/);
});
