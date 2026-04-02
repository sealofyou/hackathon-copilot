import { hackathonIntelFields, personalTodoFields } from "../../src/table-schema.mjs";

const payload = {
  publicTemplateVersion: "0.1.0",
  hackathonIntelFields,
  personalTodoFields
};

process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
