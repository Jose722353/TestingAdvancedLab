import fc from "fast-check";
import { binarySearch } from "../src/core/binarySearch";

describe("Binary Search - Property Based Testing", () => {
  it("si retorna un índice válido, el valor en ese índice debe ser el buscado", () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer(), { minLength: 1 }).map(arr =>
          [...new Set(arr)].sort((a, b) => a - b)
        ),
        fc.integer(),
        (array, target) => {
          const index = binarySearch(array, target);

          if (index !== -1) {
            expect(array[index]).toBe(target);
          } else {
            expect(array.includes(target)).toBeFalse();
          }
        }
      )
    );
  });

  it("no debe modificar el arreglo original", () => {
    fc.assert(
      fc.property(
        fc.array(fc.integer()).map(arr => arr.sort((a, b) => a - b)),
        fc.integer(),
        (array, target) => {
          const original = [...array];

          binarySearch(array, target);

          expect(array).toEqual(original);
        }
      )
    );
  });
});