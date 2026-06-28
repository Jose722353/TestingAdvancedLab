import { binarySearch } from "../src/core/binarySearch";

describe("Binary Search - pruebas unitarias", () => {
  it("debe encontrar un número existente", () => {
    const result = binarySearch([1, 2, 3, 4, 5], 4);
    expect(result).toBe(3);
  });

  it("debe retornar -1 si el número no existe", () => {
    const result = binarySearch([1, 2, 3, 4, 5], 9);
    expect(result).toBe(-1);
  });

  it("debe funcionar con arreglo vacío", () => {
    const result = binarySearch([], 10);
    expect(result).toBe(-1);
  });

  it("debe funcionar con números negativos", () => {
    const result = binarySearch([-10, -5, 0, 5, 10], -5);
    expect(result).toBe(1);
  });
});