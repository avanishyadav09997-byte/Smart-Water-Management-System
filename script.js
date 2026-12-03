// AquaTrack frontend demo: values below are sample data, not live sensor readings.
const demo = { capacity: 1000, level: 720, usage: 185, saved: 34 };
const tips = [
  ["Check for small leaks", "A slow drip can waste water over time. Check taps and visible pipes regularly.", "🌱"],
  ["Turn off taps when not needed", "Avoid leaving the tap running while brushing your teeth or washing dishes.", "🚰"],
  ["Reuse suitable water", "Where safe and appropriate, reuse water from rinsing vegetables to water plants.", "🪴"],
  ["Run full laundry loads", "Using the washing machine with full loads can help reduce water use.", "🧺"]
];
let tipIndex = 0;
let chart;

function updateDashboard() {
  const percent = Math.round((demo.level / demo.capacity) * 100);
  document.getElementById("capacityValue").textContent = demo.capacity.toLocaleString("en-IN");
  document.getElementById("levelValue").textContent = demo.level.toLocaleString("en-IN");
  document.getElementById("usageValue").textContent = demo.usage.toLocaleString("en-IN");
  document.getElementById("savedValue").textContent = demo.saved.toLocaleString("en-IN");
  document.getElementById("levelPercent").textContent = percent + "%";
  document.getElementById("levelProgress").style.width = percent + "%";
  document.getElementById("tankPercent").textContent = percent + "%";
  document.getElementById("tankFill").style.height = percent + "%";
  document.getElementById("tankLitres").textContent = demo.level + " L";
  document.getElementById("tankProgress").style.width = percent + "%";
}

function createChart(period = "week") {
  const labels = period === "week"
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : ["Week 1", "Week 2", "Week 3", "Week 4"];
  const values = period === "week" ? [150, 190, 165, 210, 175, 185, 160] : [980, 1120, 1040, 890];
  const ctx = document.getElementById("usageChart");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "line",
    data: { labels, datasets: [{
      label: "Water used (L)", data: values, borderColor: "#2789e8",
      backgroundColor: "rgba(39,137,232,.10)", fill: true, tension: .38,
      borderWidth: 2.5, pointRadius: 3, pointHoverRadius: 5,
      pointBackgroundColor: "#fff", pointBorderColor: "#2789e8", pointBorderWidth: 2
    }]},
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: item => ` ${item.raw} litres` } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: "#9aa7b5", font: { size: 10 } }, border: { display: false } },
        y: { beginAtZero: true, grid: { color: "#f0f3f6" }, ticks: { color: "#9aa7b5", font: { size: 9 } }, border: { display: false } }
      }
    }
  });
}

document.getElementById("periodSelect").addEventListener("change", event => createChart(event.target.value));
document.getElementById("refreshButton").addEventListener("click", () => {
  // Small random variation keeps this clearly marked demo dashboard interactive.
  demo.level = Math.max(250, Math.min(950, demo.level + Math.round(Math.random() * 60 - 30)));
  demo.usage = Math.max(80, demo.usage + Math.round(Math.random() * 20 - 10));
  updateDashboard();
});

document.getElementById("pumpToggle").addEventListener("click", event => {
  const button = event.currentTarget;
  const active = button.classList.toggle("on");
  button.setAttribute("aria-pressed", String(active));
  document.getElementById("pumpNotice").textContent = active
    ? "Demo preview: the interface switch is ON. No physical pump is being controlled."
    : "Demo preview: the interface switch is OFF. No physical pump is being controlled.";
});

document.getElementById("nextTip").addEventListener("click", () => {
  tipIndex = (tipIndex + 1) % tips.length;
  const [title, description, emoji] = tips[tipIndex];
  document.querySelector(".tip-content strong").textContent = title;
  document.querySelector(".tip-content p").textContent = description;
  document.querySelector(".tip-illustration").textContent = emoji;
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    document.getElementById("sidebar").classList.remove("open");
  });
});

updateDashboard();
createChart();
