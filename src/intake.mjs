const LINK_REGEX = /https?:\/\/[^\s]+/gi;
const WINDOWS_IMAGE_REGEX = /[a-zA-Z]:\\[^\s]+?\.(png|jpg|jpeg|webp|gif)/gi;

function unique(values) {
  return [...new Set(values)];
}

function inferSourceType(links, images, text) {
  if (links.length > 0 && images.length > 0) {
    return "mixed_content";
  }

  if (links.length > 0) {
    return "text_link";
  }

  if (images.length > 0) {
    return "image_only";
  }

  return text.includes("\n") ? "doc_text" : "plain_text";
}

function inferNextSkill(sourceType) {
  switch (sourceType) {
    case "image_only":
      return "hackathon-image-read";
    case "text_link":
    case "mixed_content":
      return "hackathon-web-fetch";
    default:
      return "hackathon-intel-write";
  }
}

export function classifyInput(rawInput) {
  const text = String(rawInput ?? "").trim();
  const links = unique(text.match(LINK_REGEX) ?? []);
  const images = unique(text.match(WINDOWS_IMAGE_REGEX) ?? []);
  const sourceType = inferSourceType(links, images, text);

  return {
    rawInput: text,
    sourceType,
    links,
    images,
    recommendedNextSkill: inferNextSkill(sourceType),
    hasMixedSources: links.length > 0 && images.length > 0
  };
}
