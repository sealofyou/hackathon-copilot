import { runMaterialDrivenPipeline } from "../../src/pipeline.mjs";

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
    preferredBlocks: ["工作日晚上", "周末下午"]
  },
  userProfile: {
    now: "2026-04-02T09:00:00+08:00",
    preferredTracks: ["Agent"]
  }
});

process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
