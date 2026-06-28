export interface SpyRecord {
  method: string;
  args: unknown[];
  result: unknown;
  executionTimeMs: number;
}

export function createAdvancedSpy<T extends object>(
  object: T,
  methodName: keyof T
): SpyRecord[] {
  const records: SpyRecord[] = [];
  const originalMethod = object[methodName] as Function;

  (object as any)[methodName] = (...args: unknown[]) => {
    const start = performance.now();
    const result = originalMethod.apply(object, args);
    const end = performance.now();

    records.push({
      method: String(methodName),
      args,
      result,
      executionTimeMs: end - start
    });

    return result;
  };

  return records;
}