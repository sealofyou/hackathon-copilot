import test from "node:test";
import assert from "node:assert/strict";

import { classifyInput } from "../src/intake.mjs";

test("classifyInput recognizes a link-only source", () => {
  const result = classifyInput("帮我看看这个比赛：https://example.com/hackathon");

  assert.equal(result.sourceType, "text_link");
  assert.equal(result.recommendedNextSkill, "hackathon-web-fetch");
  assert.deepEqual(result.links, ["https://example.com/hackathon"]);
  assert.deepEqual(result.images, []);
});

test("classifyInput recognizes an image-only source", () => {
  const result = classifyInput("E:\\workspace\\poster.png");

  assert.equal(result.sourceType, "image_only");
  assert.equal(result.recommendedNextSkill, "hackathon-image-read");
  assert.deepEqual(result.images, ["E:\\workspace\\poster.png"]);
});

test("classifyInput preserves mixed link and image materials", () => {
  const result = classifyInput(
    "资料在这里：https://example.com/hackathon 海报在 E:\\workspace\\poster.jpg"
  );

  assert.equal(result.sourceType, "mixed_content");
  assert.equal(result.recommendedNextSkill, "hackathon-web-fetch");
  assert.deepEqual(result.links, ["https://example.com/hackathon"]);
  assert.deepEqual(result.images, ["E:\\workspace\\poster.jpg"]);
});
