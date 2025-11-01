const API_URL = "http://localhost:5000/api/maharashtra";

const districtSelect = document.getElementById("districtSelect");
const totalWorkers = document.getElementById("totalWorkers");
const completedProjects = document.getElementById("completedProjects");
const totalWages = document.getElementById("totalWages");

let chartInstance;

// Load districts
async function loadDistricts() {
  const res = await fetch(API_URL);
  const data = await res.json();

  data.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.district;
    opt.textContent = d.district;
    districtSelect.appendChild(opt);
  });

  districtSelect.addEventListener("change", () => showDistrictData(data));
}

function showDistrictData(data) {
  const selected = districtSelect.value;
  const district = data.find(d => d.district === selected);
  if (!district) return;

  totalWorkers.textContent = district.totalWorkers.toLocaleString();
  completedProjects.textContent = district.completedProjects;
  totalWages.textContent = `₹${district.totalWages.toLocaleString()}`;

  updateChart(district);
}

function updateChart(district) {
  const ctx = document.getElementById("chart").getContext("2d");
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Workers", "Projects", "Wages"],
      datasets: [{
        label: district.district,
        data: [district.totalWorkers, district.completedProjects, district.totalWages],
        backgroundColor: ["#42a5f5", "#66bb6a", "#ffca28"]
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
}

loadDistricts();
