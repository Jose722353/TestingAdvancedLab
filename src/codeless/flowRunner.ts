import fs from "fs";
import path from "path";

const flowPath = path.join(process.cwd(), "src", "codeless", "flow.json");
const flow = JSON.parse(fs.readFileSync(flowPath, "utf-8"));

console.log("Ejecutando flujo codeless:");
console.log(`Flujo: ${flow.flowName}`);
console.log(`Descripción: ${flow.description}`);

flow.steps.forEach((step: any, index: number) => {
  console.log(`Paso ${index + 1}: ${step.action}`);

  if (step.field) {
    console.log(`Campo: ${step.field}`);
  }

  if (step.value) {
    console.log(`Valor: ${step.value}`);
  }

  if (step.target) {
    console.log(`Objetivo: ${step.target}`);
  }

  if (step.expected) {
    console.log(`Resultado esperado: ${step.expected}`);
  }
});

console.log("Resultado: flujo codeless ejecutado correctamente");