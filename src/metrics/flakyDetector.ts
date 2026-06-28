import { execSync } from "child_process";
import fs from "fs";

const executions = 5;
const results: string[] = [];

for (let i = 1; i <= executions; i++) {
  try {
    execSync("npm test", { stdio: "pipe" });
    results.push("PASSED");
  } catch {
    results.push("FAILED");
  }
}

const passed = results.filter(r => r === "PASSED").length;
const failed = results.filter(r => r === "FAILED").length;

const flaky = passed > 0 && failed > 0;

const report = {
  executions,
  passed,
  failed,
  flaky,
  results
};

fs.writeFileSync(
  "src/metrics/flaky-results.json",
  JSON.stringify(report, null, 2)
);

console.table(report);