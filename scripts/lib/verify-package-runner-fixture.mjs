import { writeFileSync } from "node:fs";

writeFileSync(
  process.env.MAGNT_NPX_LOG,
  JSON.stringify(process.argv.slice(2)) + "\n",
);
process.stdout.write("│ ✓ Cursor: isolated │\n");
