import { classifyInput } from "./intake.mjs";
import { buildIntelRecord } from "./intel-record.mjs";
import { recommendHackathon } from "./recommend.mjs";
import { planTodo } from "./todo-plan.mjs";
import { taskifyTodoPlan } from "./taskify.mjs";

export function runMaterialDrivenPipeline({
  rawInput,
  extractedFacts,
  availability,
  userProfile = {}
}) {
  const intake = classifyInput(rawInput);
  const record = buildIntelRecord({
    source: {
      sourceType: intake.sourceType,
      sourceUrl: intake.links[0] ?? "",
      sourceLabel: extractedFacts.title
    },
    facts: extractedFacts,
    process: {
      extractionMethod: intake.sourceType === "image_only" ? "direct_image_read" : "web_fetch",
      confidenceLevel: "medium",
      ocrTriggered: false,
      completeness: extractedFacts.submissionDeadline ? "high" : "medium",
      needsHumanReview: false,
      imageNotes: intake.images.join(", ")
    }
  });

  const recommendation = recommendHackathon(record, userProfile);
  const todo = planTodo({
    intelRecord: {
      ...record,
      sourceIntelId: record.intelId,
      preferredTrack: extractedFacts.tracks?.[0] ?? ""
    },
    recommendation,
    availability,
    now: userProfile.now
  });
  const tasks = taskifyTodoPlan(todo);

  return {
    path: "A-path",
    intake,
    intelRecord: record,
    recommendation,
    todo,
    tasks
  };
}

export function runDiscoveryPipeline({
  userIntent,
  discoveredFacts,
  availability,
  userProfile = {}
}) {
  const record = buildIntelRecord({
    source: {
      sourceType: "discovery_seed",
      sourceUrl: "",
      sourceLabel: discoveredFacts.title
    },
    facts: discoveredFacts,
    process: {
      extractionMethod: "discovery",
      confidenceLevel: "medium",
      ocrTriggered: false,
      completeness: discoveredFacts.submissionDeadline ? "high" : "medium",
      needsHumanReview: false,
      imageNotes: ""
    }
  });

  const recommendation = recommendHackathon(record, userProfile);
  const todo = planTodo({
    intelRecord: {
      ...record,
      sourceIntelId: record.intelId,
      preferredTrack: discoveredFacts.tracks?.[0] ?? ""
    },
    recommendation,
    availability,
    now: userProfile.now
  });
  const tasks = taskifyTodoPlan(todo);

  return {
    path: "B-path",
    intake: {
      rawInput: userIntent,
      sourceType: "discovery_seed",
      links: [],
      images: [],
      recommendedNextSkill: "hackathon-discovery",
      hasMixedSources: false
    },
    intelRecord: record,
    recommendation,
    todo,
    tasks
  };
}
