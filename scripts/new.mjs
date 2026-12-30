#!/usr/bin/env node
/**
 * `npm run new` — asks what you want to add, then starts the right wizard.
 */
import { spawnSync } from "node:child_process";
import { ask, canPrompt } from "./content-lib.mjs";

if (!canPrompt()) {
  console.log("Use one of:");
  console.log('  npm run new:project -- my-slug "Project Title"');
  console.log('  npm run new:article -- my-slug "Article Title"');
  process.exit(0);
}
const answer = await ask("What do you want to add? (project / article)", {
  default: "project",
  validate: (v) => (/^(project|article)$/i.test(v) ? null : "Type project or article."),
});
const script = answer.toLowerCase() === "article" ? "new-article.mjs" : "new-project.mjs";
const result = spawnSync(process.execPath, [script], { stdio: "inherit" });
process.exit(result.status ?? 0);
