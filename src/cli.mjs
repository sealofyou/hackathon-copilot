import fs from "node:fs";
import path from "node:path";

import { validateConfig } from "./config.mjs";
import { runDiscoveryPipeline, runMaterialDrivenPipeline } from "./pipeline.mjs";
import { resolveProjectRoot } from "./project-root.mjs";
import { hackathonIntelFields, personalTodoFields } from "./table-schema.mjs";

const PROJECT_ROOT = resolveProjectRoot(import.meta.url);

const sampleFixtures = {
  "a-link": {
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
  },
  "a-image": {
    rawInput: "E:\\workspace\\poster.png",
    extractedFacts: {
      title: "Poster Hackathon",
      organizer: "Visual Labs",
      tracks: ["Creator", "Agent"],
      registrationDeadline: "2026-04-18T23:59:00+08:00",
      submissionDeadline: "2026-04-27T23:59:00+08:00",
      prizeSummary: "Anker 录音笔"
    },
    availability: {
      weeklyHours: 6,
      preferredBlocks: ["周末上午"]
    },
    userProfile: {
      now: "2026-04-02T09:00:00+08:00",
      preferredTracks: ["Agent"]
    }
  },
  "b-discovery": {
    rawInput: "请主动帮我找适合做 Agent 的比赛并推进",
    extractedFacts: {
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
  }
};

function printJson(payload) {
  process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
}

function runValidateConfig(targetPath) {
  const absolutePath = path.resolve(process.cwd(), targetPath);
  const config = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  const result = validateConfig(config);
  printJson(result);
  process.exitCode = result.valid ? 0 : 1;
}

function runScaffoldCheck() {
  const requiredPaths = [
    "README.md",
    "docs/overview.md",
    "docs/architecture.md",
    "docs/data-flow.md",
    "docs/setup.md",
    "docs/table-schema.md",
    "templates/config.example.json",
    "config/schema.json",
    "skills/hackathon-copilot/SKILL.md",
    "skills/hackathon-init/SKILL.md"
  ];

  const missing = requiredPaths.filter((relativePath) => !fs.existsSync(path.join(PROJECT_ROOT, relativePath)));
  printJson({
    ok: missing.length === 0,
    missing,
    hackathonIntelGroups: Object.keys(hackathonIntelFields),
    personalTodoGroups: Object.keys(personalTodoFields)
  });
  process.exitCode = missing.length === 0 ? 0 : 1;
}

function runSamplePipeline(name) {
  const fixture = sampleFixtures[name];
  if (!fixture) {
    throw new Error(`Unknown sample pipeline: ${name}`);
  }

  if (name === "b-discovery") {
    printJson(
      runDiscoveryPipeline({
        userIntent: fixture.rawInput,
        discoveredFacts: fixture.extractedFacts,
        availability: fixture.availability,
        userProfile: fixture.userProfile
      })
    );
    return;
  }

  printJson(runMaterialDrivenPipeline(fixture));
}

const [command, arg] = process.argv.slice(2);

switch (command) {
  case "validate-config":
    runValidateConfig(arg);
    break;
  case "scaffold-check":
    runScaffoldCheck();
    break;
  case "sample-pipeline":
    runSamplePipeline(arg);
    break;
  default:
    process.stdout.write(
      [
        "Hackathon Copilot CLI",
        "Usage:",
        "  npm run cli -- validate-config <path>",
        "  npm run cli -- scaffold-check",
        "  npm run cli -- sample-pipeline <a-link|a-image|b-discovery>"
      ].join("\n")
    );
    process.stdout.write("\n");
    process.exitCode = 1;
}
