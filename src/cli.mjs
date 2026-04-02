import fs from "node:fs";
import path from "node:path";

import { validateConfig } from "./config.mjs";
import { buildFeishuCommandPlan } from "./feishu-command-plan.mjs";
import { upsertIntelRecordViaFeishu } from "./feishu-intel-sync.mjs";
import { buildTaskBundle, upsertTodoRecordViaFeishu, writeTaskBundle } from "./feishu-todo-sync.mjs";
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

function readJsonFile(targetPath) {
  return JSON.parse(fs.readFileSync(path.resolve(process.cwd(), targetPath), "utf8"));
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
    "docs/feishu-cli-integration.md",
    "docs/table-schema.md",
    "templates/config.example.json",
    "config/schema.json",
    "examples/payloads/intel-payload.example.json",
    "examples/payloads/todo-payload.example.json",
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

function runFeishuDoctor(targetPath) {
  const absolutePath = path.resolve(process.cwd(), targetPath);
  const config = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  const validation = validateConfig(config);
  const envReady = Boolean(process.env.FEISHU_APP_ID && (process.env.FEISHU_APP_SECRET || process.env.FEISHU_SECRET_KEY));
  const tablesReady = {
    hackathonIntel: Boolean(config.tables?.hackathonIntel?.appToken && config.tables?.hackathonIntel?.tableId),
    personalTodo: Boolean(config.tables?.personalTodo?.appToken && config.tables?.personalTodo?.tableId)
  };

  printJson({
    ok: validation.valid && envReady && tablesReady.hackathonIntel && tablesReady.personalTodo,
    validation,
    envReady,
    tablesReady,
    commandPlan: buildFeishuCommandPlan({
      configPath: targetPath
    })
  });

  process.exitCode = validation.valid ? 0 : 1;
}

function runFeishuCommandPlan(targetPath, examplesDir) {
  printJson(
    buildFeishuCommandPlan({
      configPath: targetPath,
      examplesDir: examplesDir ?? "examples/payloads"
    })
  );
}

async function runFeishuIntelUpsert(configPath, payloadPath) {
  const config = readJsonFile(configPath);
  const payload = readJsonFile(payloadPath);
  const result = await upsertIntelRecordViaFeishu({
    tableRef: config.tables.hackathonIntel,
    intelRecord: payload.intelRecord ?? payload.record ?? payload,
    recommendation: payload.recommendation ?? {},
    sourceFlow: payload.sourceFlow ?? payload.path ?? "A-path",
    now: payload.now ?? new Date().toISOString()
  });
  printJson(result);
}

async function runFeishuTodoUpsert(configPath, payloadPath) {
  const config = readJsonFile(configPath);
  const payload = readJsonFile(payloadPath);
  const todo = payload.todo ?? payload.todoPlan ?? payload;
  const tasks = payload.tasks ?? [];

  const result = await upsertTodoRecordViaFeishu({
    tableRef: config.tables.personalTodo,
    todo,
    tasks,
    sourceFlow: payload.sourceFlow ?? payload.path ?? "A-path",
    now: payload.now ?? new Date().toISOString()
  });

  printJson(result);
}

function runFeishuTaskBundle(_configPath, payloadPath, outputPath) {
  const payload = readJsonFile(payloadPath);
  const bundle = buildTaskBundle({
    todo: payload.todo ?? payload.todoPlan ?? payload,
    tasks: payload.tasks ?? [],
    sourceFlow: payload.sourceFlow ?? payload.path ?? "A-path"
  });

  if (outputPath) {
    const writtenPath = writeTaskBundle(bundle, path.resolve(process.cwd(), outputPath));
    printJson({
      action: "written",
      outputPath: writtenPath,
      taskCount: bundle.taskCount
    });
    return;
  }

  printJson(bundle);
}

const [command, arg1, arg2, arg3] = process.argv.slice(2);

await (async () => {
  switch (command) {
    case "validate-config":
      runValidateConfig(arg1);
      break;
    case "scaffold-check":
      runScaffoldCheck();
      break;
    case "sample-pipeline":
      runSamplePipeline(arg1);
      break;
    case "feishu:doctor":
      runFeishuDoctor(arg1);
      break;
    case "feishu:command-plan":
      runFeishuCommandPlan(arg1, arg2);
      break;
    case "feishu:intel-upsert":
      await runFeishuIntelUpsert(arg1, arg2);
      break;
    case "feishu:todo-upsert":
      await runFeishuTodoUpsert(arg1, arg2);
      break;
    case "feishu:task-bundle":
      runFeishuTaskBundle(arg1, arg2, arg3);
      break;
    default:
      process.stdout.write(
        [
          "Hackathon Copilot CLI",
          "Usage:",
          "  npm run cli -- validate-config <path>",
          "  npm run cli -- scaffold-check",
          "  npm run cli -- sample-pipeline <a-link|a-image|b-discovery>",
          "  npm run cli -- feishu:doctor <config-path>",
          "  npm run cli -- feishu:command-plan <config-path> [examples-dir]",
          "  npm run cli -- feishu:intel-upsert <config-path> <payload-path>",
          "  npm run cli -- feishu:todo-upsert <config-path> <payload-path>",
          "  npm run cli -- feishu:task-bundle <config-path> <payload-path> [output-path]"
        ].join("\n")
      );
      process.stdout.write("\n");
      process.exitCode = 1;
  }
})();
