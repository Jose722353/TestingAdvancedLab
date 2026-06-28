import { binarySearch } from "../src/core/binarySearch";
import { generateTypeTests } from "../src/framework/typeTestGenerator";

describe("Pruebas generadas automáticamente por tipos", () => {
  generateTypeTests([
    {
      name: "binarySearch debe retornar number cuando encuentra elemento",
      input: [[1, 2, 3], 2],
      expectedType: "number",
      fn: binarySearch
    },
    {
      name: "binarySearch debe retornar number cuando no encuentra elemento",
      input: [[1, 2, 3], 9],
      expectedType: "number",
      fn: binarySearch
    }
  ]);
});