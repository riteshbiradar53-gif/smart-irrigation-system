const moistureSlider = document.getElementById("moistureSlider");
const thresholdSlider = document.getElementById("thresholdSlider");
const moistureValue = document.getElementById("moistureValue");
const thresholdValue = document.getElementById("thresholdValue");

const autoBtn = document.getElementById("autoBtn");
const manualBtn = document.getElementById("manualBtn");
const pumpStatus = document.getElementById("pumpStatus");
const pumpToggle = document.getElementById("pumpToggle");
const statusMessage = document.getElementById("statusMessage");

const dryBtn = document.getElementById("dryBtn");
const wetBtn = document.getElementById("wetBtn");

const historyList = document.getElementById("historyList");
const clearHistory = document.getElementById("clearHistory");

let mode = "automatic";
let pumpOn = false;

function addHistory(message) {
  const time = new Date().toLocaleTimeString();
  const item = document.createElement("li");
  item.textContent = time + " - " + message;
  historyList.prepend(item);
}

function updatePump(status, message) {
  pumpOn = status;

  if (pumpOn) {
    pumpStatus.textContent = "PUMP ON";
    pumpStatus.classList.remove("off");
    pumpStatus.classList.add("on");
  } else {
    pumpStatus.textContent = "PUMP OFF";
    pumpStatus.classList.remove("on");
    pumpStatus.classList.add("off");
  }

  statusMessage.textContent = message;
  addHistory(message);
}

function checkAutomaticIrrigation() {
  const moisture = Number(moistureSlider.value);
  const threshold = Number(thresholdSlider.value);

  if (mode !== "automatic") return;

  if (moisture < threshold) {
    if (!pumpOn) {
      updatePump(
        true,
        "Soil moisture is " + moisture + "%. It is below threshold " + threshold + "%. Pump turned ON."
      );
    }
  } else {
    if (pumpOn) {
      updatePump(
        false,
        "Soil moisture is " + moisture + "%. It is above threshold " + threshold + "%. Pump turned OFF."
      );
    }
  }
}

moistureSlider.addEventListener("input", () => {
  moistureValue.textContent = moistureSlider.value + "%";

  if (mode === "automatic") {
    checkAutomaticIrrigation();
  } else {
    statusMessage.textContent = "Manual mode is active. Use the pump button to control irrigation.";
  }
});

thresholdSlider.addEventListener("input", () => {
  thresholdValue.textContent = thresholdSlider.value + "%";

  if (mode === "automatic") {
    checkAutomaticIrrigation();
  }
});

autoBtn.addEventListener("click", () => {
  mode = "automatic";
  autoBtn.classList.add("active");
  manualBtn.classList.remove("active");
  pumpToggle.classList.add("hidden");

  statusMessage.textContent = "Automatic mode is active.";
  addHistory("Automatic mode selected.");
  checkAutomaticIrrigation();
});

manualBtn.addEventListener("click", () => {
  mode = "manual";
  manualBtn.classList.add("active");
  autoBtn.classList.remove("active");
  pumpToggle.classList.remove("hidden");

  statusMessage.textContent = "Manual mode is active. Use the pump button to control irrigation.";
  addHistory("Manual mode selected.");
});

pumpToggle.addEventListener("click", () => {
  if (pumpOn) {
    updatePump(false, "Pump manually turned OFF.");
    pumpToggle.textContent = "Turn Pump ON";
  } else {
    updatePump(true, "Pump manually turned ON.");
    pumpToggle.textContent = "Turn Pump OFF";
  }
});

dryBtn.addEventListener("click", () => {
  moistureSlider.value = 15;
  moistureValue.textContent = "15%";
  checkAutomaticIrrigation();
});

wetBtn.addEventListener("click", () => {
  moistureSlider.value = 85;
  moistureValue.textContent = "85%";
  checkAutomaticIrrigation();
});

clearHistory.addEventListener("click", () => {
  historyList.innerHTML = "<li>No activity yet.</li>";
});