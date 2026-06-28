type ModuleMetrics = {
  module: string;
  historicalFailures: number;
  complexity: number;
  coverage: number;
  mutationScore: number;
  usageFrequency: number;
  flakyRate: number;
};

function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

export function predictFailureProbability(metrics: ModuleMetrics): number {
  const score =
    -2.5 +
    0.45 * Math.log(1 + metrics.historicalFailures) +
    0.08 * metrics.complexity -
    0.03 * metrics.coverage -
    0.02 * metrics.mutationScore +
    0.04 * metrics.usageFrequency +
    0.7 * metrics.flakyRate;

  return sigmoid(score);
}

export function predictReliability(metrics: ModuleMetrics): number {
  return 1 - predictFailureProbability(metrics);
}

const modules: ModuleMetrics[] = [
  {
    module: "binarySearch",
    historicalFailures: 2,
    complexity: 4,
    coverage: 100,
    mutationScore: 90.48,
    usageFrequency: 7,
    flakyRate: 0.02
  },
  {
    module: "hybridFramework",
    historicalFailures: 1,
    complexity: 5,
    coverage: 100,
    mutationScore: 85,
    usageFrequency: 6,
    flakyRate: 0.01
  },
  {
    module: "combinatorialGenerator",
    historicalFailures: 5,
    complexity: 12,
    coverage: 78,
    mutationScore: 65,
    usageFrequency: 9,
    flakyRate: 0.10
  }
];

console.table(
  modules.map(module => ({
    module: module.module,
    failureProbability: predictFailureProbability(module).toFixed(3),
    reliability: predictReliability(module).toFixed(3)
  }))
);