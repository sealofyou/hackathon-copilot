import { ensureArray, fullHash, pickFirstNonEmpty, shortHash, slugify } from "./shared.mjs";

export function buildIntelRecord({ source, facts, process }) {
  const normalizedFacts = facts ?? {};
  const normalizedProcess = process ?? {};
  const title = pickFirstNonEmpty(normalizedFacts.title, source?.sourceLabel, "未命名比赛");
  const organizer = pickFirstNonEmpty(normalizedFacts.organizer, "未知主办方");
  const sourceUrl = pickFirstNonEmpty(source?.sourceUrl, normalizedFacts.sourceUrl);
  const sourceType = pickFirstNonEmpty(source?.sourceType, "manual_entry");
  const dedupeSeed = pickFirstNonEmpty(sourceUrl, organizer, title);

  return {
    intelId: `intel_${shortHash(`${title}:${dedupeSeed}`)}`,
    title,
    organizer,
    sourceType,
    sourceUrl,
    tracks: ensureArray(normalizedFacts.tracks),
    registrationDeadline: pickFirstNonEmpty(normalizedFacts.registrationDeadline),
    submissionDeadline: pickFirstNonEmpty(normalizedFacts.submissionDeadline),
    prizeSummary: pickFirstNonEmpty(normalizedFacts.prizeSummary),
    extractionMethod: pickFirstNonEmpty(normalizedProcess.extractionMethod, "manual_entry"),
    confidenceLevel: pickFirstNonEmpty(normalizedProcess.confidenceLevel, "medium"),
    ocrTriggered: Boolean(normalizedProcess.ocrTriggered),
    completeness: pickFirstNonEmpty(normalizedProcess.completeness, "medium"),
    needsHumanReview: Boolean(normalizedProcess.needsHumanReview),
    imageNotes: pickFirstNonEmpty(normalizedProcess.imageNotes),
    sourceHash: fullHash(
      JSON.stringify({
        sourceType,
        sourceUrl,
        facts: normalizedFacts,
        process: normalizedProcess
      })
    ),
    dedupeKey: `${slugify(title)}:${shortHash(dedupeSeed)}`
  };
}
