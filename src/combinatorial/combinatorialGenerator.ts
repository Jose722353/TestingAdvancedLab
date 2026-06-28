type ParameterMap = Record<string, string[]>;

const parameters: ParameterMap = {
  browser: ["Chrome", "Firefox", "Edge"],
  userType: ["admin", "guest", "registered"],
  network: ["fast", "slow"],
  dataSize: ["small", "medium", "large"]
};

function generateCombinations(params: ParameterMap): Record<string, string>[] {
  const keys = Object.keys(params);

  return keys.reduce<Record<string, string>[]>(
    (acc, key) => {
      const values = params[key];

      return acc.flatMap(existing =>
        values.map(value => ({
          ...existing,
          [key]: value
        }))
      );
    },
    [{}]
  );
}

function calculateRisk(testCase: Record<string, string>): number {
  let risk = 0;

  if (testCase.browser === "Edge") risk += 2;
  if (testCase.network === "slow") risk += 3;
  if (testCase.userType === "admin") risk += 3;
  if (testCase.dataSize === "large") risk += 2;

  return risk;
}

const cases = generateCombinations(parameters)
  .map(testCase => ({
    ...testCase,
    risk: calculateRisk(testCase)
  }))
  .sort((a, b) => b.risk - a.risk);

console.table(cases);

export { generateCombinations, calculateRisk };