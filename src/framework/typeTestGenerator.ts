type TypeCase = {
  name: string;
  input: unknown[];
  expectedType: string;
  fn: (...args: any[]) => unknown;
};

export function generateTypeTests(cases: TypeCase[]): void {
  cases.forEach((testCase) => {
    it(`Generación automática por tipo: ${testCase.name}`, () => {
      const result = testCase.fn(...testCase.input);
      expect(typeof result).toBe(testCase.expectedType);
    });
  });
}