import fs from "fs";
import path from "path";

function calculateCyclomaticComplexity(code: string): number {
  const patterns = [
    /\bif\b/g,
    /\belse if\b/g,
    /\bfor\b/g,
    /\bwhile\b/g,
    /\bcase\b/g,
    /\bcatch\b/g,
    /\?/g,
    /&&/g,
    /\|\|/g
  ];

  let complexity = 1;

  patterns.forEach(pattern => {
    const matches = code.match(pattern);
    if (matches) {
      complexity += matches.length;
    }
  });

  return complexity;
}

function analyzeSpecFiles(): void {
  const specPath = path.join(process.cwd(), "spec");
  const files = fs.readdirSync(specPath).filter(file => file.endsWith(".ts"));

  const results = files.map(file => {
    const code = fs.readFileSync(path.join(specPath, file), "utf-8");
    const complexity = calculateCyclomaticComplexity(code);

    return {
      file,
      cyclomaticComplexity: complexity,
      estimatedRisk:
        complexity > 10 ? "Alto" :
        complexity > 5 ? "Medio" : "Bajo"
    };
  });

  fs.writeFileSync(
    "src/metrics/metrics-results.json",
    JSON.stringify(results, null, 2)
  );

  console.table(results);
}

analyzeSpecFiles();