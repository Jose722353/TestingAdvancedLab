export function hybridDescribe(title: string, callback: () => void): void {
  describe(`[Hybrid Framework] ${title}`, () => {
    beforeAll(() => {
      console.log("Iniciando suite híbrida de pruebas");
    });

    callback();

    afterAll(() => {
      console.log("Finalizando suite híbrida de pruebas");
    });
  });
}