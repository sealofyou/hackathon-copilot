import path from "node:path";
import { fileURLToPath } from "node:url";

export function resolveProjectRoot(importMetaUrl) {
  return path.dirname(fileURLToPath(new URL(".", importMetaUrl)));
}
