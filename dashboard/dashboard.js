const coverageCtx = document.getElementById("coverageChart");

new Chart(coverageCtx, {
  type: "bar",
  data: {
    labels: ["binarySearch", "framework", "spec"],
    datasets: [
      {
        label: "Cobertura %",
        data: [100, 100, 100]
      },
      {
        label: "Defectos detectados",
        data: [2, 1, 3]
      }
    ]
  }
});

const reliabilityCtx = document.getElementById("reliabilityChart");

new Chart(reliabilityCtx, {
  type: "line",
  data: {
    labels: ["Semana 1", "Semana 2", "Semana 3", "Semana 4"],
    datasets: [
      {
        label: "Confiabilidad estimada",
        data: [0.81, 0.84, 0.88, 0.91]
      }
    ]
  }
});

const mutationCtx = document.getElementById("mutationChart");

new Chart(mutationCtx, {
  type: "bar",
  data: {
    labels: ["binarySearch", "framework", "testing"],
    datasets: [
      {
        label: "Mutation score %",
        data: [90.48, 85, 88]
      }
    ]
  }
});