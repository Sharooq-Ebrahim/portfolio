import { readFile, mkdir, writeFile } from "node:fs/promises";
import vm from "node:vm";
import ts from "typescript";

const source = await readFile(
  new URL("../src/data/portfolio.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const content = {};
vm.runInNewContext(compiled, { exports: content });
await mkdir(new URL("../artifacts", import.meta.url), { recursive: true });
await writeFile(
  new URL("../artifacts/resume-data.json", import.meta.url),
  JSON.stringify(content, null, 2),
);
console.log("Exported verified portfolio content for the resume.");
