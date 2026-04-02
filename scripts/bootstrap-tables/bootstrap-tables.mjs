import { hackathonIntelFields, personalTodoFields } from "../../src/table-schema.mjs";

const output = {
  tables: {
    hackathonIntel: hackathonIntelFields,
    personalTodo: personalTodoFields
  },
  note: "第一版先输出表结构说明，后续再接真实飞书建表 API。"
};

process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);
