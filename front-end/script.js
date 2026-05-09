// Show only one section at a time
function showSection(sectionId) {
  document.querySelectorAll("section").forEach((section) => {
    section.style.display = "none";
  });
  document.getElementById(sectionId).style.display = "block";
}

// Default section
showSection("home");

// Simulated login behavior
function login() {
  const userType = document.getElementById("userType").value;
  const dashboard = document.getElementById("dashboardContent");
  showSection("dashboard");

  let html = "";
  if (userType === "elderly") {
    html = `
      <div class="card">
        <h3>👴 Elderly Dashboard</h3>
        <p>BP: 130/80 mmHg<br>Medication: Taken ✅<br>Next Checkup: Tomorrow</p>
      </div>
    `;
  } else if (userType === "caregiver") {
    html = `
      <div class="card">
        <h3>👩‍⚕️ Caregiver Dashboard</h3>
        <p>Patients Monitored: 3<br>Tasks Completed: 5/7</p>
      </div>
    `;
  } else if (userType === "doctor") {
    html = `
      <div class="card">
        <h3>🩺 Doctor Dashboard</h3>
        <p>Reports Pending: 2<br>Appointments Today: 4</p>
      </div>
    `;
  } else {
    html = `
      <div class="card">
        <h3>👨‍👩‍👧 Family Dashboard</h3>
        <p>Monitoring Patient: John Doe<br>Status: Stable ❤️</p>
      </div>
    `;
  }
  dashboard.innerHTML = html;
}

// Emergency alert resolution simulation
function alertResolved() {
  alert("Emergency has been resolved ✅");
  showSection("dashboard");
}
