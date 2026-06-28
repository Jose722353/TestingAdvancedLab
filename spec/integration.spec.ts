import { binarySearch } from "../src/core/binarySearch";
import { createAdvancedSpy } from "../src/framework/advancedSpy";
import { hybridDescribe } from "../src/framework/hybridFramework";

hybridDescribe("Prueba de integración con espía personalizado", () => {
  it("debe registrar argumentos, resultado y tiempo de ejecución", () => {
    const service = {
      search: binarySearch
    };

    const records = createAdvancedSpy(service, "search");

    const result = service.search([1, 2, 3, 4, 5], 3);

    expect(result).toBe(2);
    expect(records.length).toBe(1);
    expect(records[0].method).toBe("search");
    expect(records[0].args).toEqual([[1, 2, 3, 4, 5], 3]);
    expect(records[0].result).toBe(2);
    expect(records[0].executionTimeMs).toBeGreaterThanOrEqual(0);
  });
});