import { binarySearch } from "../src/core/binarySearch";

function isSorted(array: number[]): boolean {
  return array.every((value, index) => index === 0 || array[index - 1] <= value);
}

describe("Binary Search - Contract Testing", () => {
  it("precondición: el arreglo debe estar ordenado", () => {
    const array = [1, 2, 3, 4, 5];

    expect(isSorted(array)).toBeTrue();
  });

  it("postcondición: debe retornar índice válido o -1", () => {
    const array = [1, 3, 5, 7, 9];
    const target = 7;

    const result = binarySearch(array, target);

    expect(result === -1 || (result >= 0 && result < array.length)).toBeTrue();
  });

  it("si retorna índice válido, el valor debe coincidir con el buscado", () => {
    const array = [1, 3, 5, 7, 9];
    const target = 5;

    const result = binarySearch(array, target);

    expect(array[result]).toBe(target);
  });

  it("si retorna -1, el elemento no debe existir en el arreglo", () => {
    const array = [2, 4, 6, 8];
    const target = 5;

    const result = binarySearch(array, target);

    expect(result).toBe(-1);
    expect(array.includes(target)).toBeFalse();
  });
});