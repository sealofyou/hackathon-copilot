const TABLE_KEYS = ["url", "appToken", "tableId"];
const BOOLEAN_KEYS = [
  "autoInit",
  "preferDirectImageRead",
  "enableOcrFallback",
  "enableDiscovery",
  "enableTaskify"
];

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateTableRef(tableRef, path, errors) {
  if (!isPlainObject(tableRef)) {
    errors.push(`${path} must be an object`);
    return;
  }

  for (const key of TABLE_KEYS) {
    if (typeof tableRef[key] !== "string") {
      errors.push(`${path}.${key} must be a string`);
    }
  }
}

export function validateConfig(config) {
  const errors = [];

  if (!isPlainObject(config)) {
    return { valid: false, errors: ["config must be an object"] };
  }

  if (!isPlainObject(config.user)) {
    errors.push("user must be an object");
  } else if (typeof config.user.timezone !== "string" || !config.user.timezone.trim()) {
    errors.push("user.timezone must be a non-empty string");
  }

  if (!isPlainObject(config.tables)) {
    errors.push("tables must be an object");
  } else {
    validateTableRef(config.tables.hackathonIntel, "tables.hackathonIntel", errors);
    validateTableRef(config.tables.personalTodo, "tables.personalTodo", errors);
  }

  if (!isPlainObject(config.behavior)) {
    errors.push("behavior must be an object");
  } else {
    for (const key of BOOLEAN_KEYS) {
      if (typeof config.behavior[key] !== "boolean") {
        errors.push(`behavior.${key} must be a boolean`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
