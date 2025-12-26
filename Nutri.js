/* ===============================
   GLOBAL DATA
================================ */

var dailyIntake = {
  protein: 0,
  iron: 0,
  vitaminD: 0
};

var DRI_TARGETS = {
  protein: 50,
  iron: 8,
  vitaminD: 15
};

var foodDB = {
  apple: { protein: 0.3, iron: 0.1, vitaminD: 0 },
  milk: { protein: 8.0, iron: 0.05, vitaminD: 2.4 },
  "rice & dal": { protein: 12.0, iron: 2.5, vitaminD: 0 },
  spinach: { protein: 0.5, iron: 1.5, vitaminD: 0.05 },
  chicken: { protein: 30.0, iron: 1.5, vitaminD: 0.1 }
};

/* ===============================
   LOCAL STORAGE HANDLING
================================ */

function loadIntakeData() {
  var saved = localStorage.getItem("dailyIntakeData");
  if (saved) {
    dailyIntake = JSON.parse(saved);
  }
}

function saveIntakeData() {
  localStorage.setItem("dailyIntakeData", JSON.stringify(dailyIntake));
}

/* ===============================
   USER FOOD LOGIC
================================ */

var foodForm = document.getElementById("foodForm");
if (foodForm) {
  foodForm.addEventListener("submit", handleFoodLog);
}

function handleFoodLog(e) {
  e.preventDefault();

  var food = document.getElementById("food-item").value.toLowerCase().trim();
  var qty = parseFloat(document.getElementById("quantity").value);

  if (!foodDB[food] || qty <= 0) {
    alert("Invalid food item or quantity!");
    return;
  }

  dailyIntake.protein += foodDB[food].protein * qty;
  dailyIntake.iron += foodDB[food].iron * qty;
  dailyIntake.vitaminD += foodDB[food].vitaminD * qty;

  saveIntakeData();

  alert("Logged " + qty + " serving(s) of " + food);
}

/* ===============================
   REPORT & DEFICIENCY LOGIC
================================ */

function updateNutrientSummary() {
  loadIntakeData();

  var summary = document.getElementById("nutrient-summary");
  var alertBox = document.getElementById("deficiency-alert");

  if (!summary || !alertBox) return;

  var spans = summary.querySelectorAll("span");

  spans[0].textContent =
    dailyIntake.protein.toFixed(1) + "g / " + DRI_TARGETS.protein + "g";

  spans[1].textContent =
    dailyIntake.iron.toFixed(1) + "mg / " + DRI_TARGETS.iron + "mg";

  spans[2].textContent =
    dailyIntake.vitaminD.toFixed(1) + "mcg / " + DRI_TARGETS.vitaminD + "mcg";

  checkDeficiency(alertBox);
}

function checkDeficiency(alertBox) {
  var deficit = [];

  if (dailyIntake.protein < DRI_TARGETS.protein * 0.5 && dailyIntake.protein > 0)
    deficit.push("Protein");

  if (dailyIntake.iron < DRI_TARGETS.iron * 0.5 && dailyIntake.iron > 0)
    deficit.push("Iron");

  if (deficit.length > 0) {
    alertBox.textContent =
      "🚨 Deficiency detected in: " + deficit.join(", ");
    alertBox.className = "alert alert-danger text-center";
  } else if (dailyIntake.protein > 0) {
    alertBox.textContent = "✅ Nutrient intake is balanced!";
    alertBox.className = "alert alert-success text-center";
  } else {
    alertBox.textContent = "Start logging your meals today!";
    alertBox.className = "alert alert-info text-center";
  }
}

/* ===============================
   AUTO LOAD ON PAGE OPEN
================================ */

updateNutrientSummary();
// Navigate to diet plan page
function generatePlan() {
    // Optional: store current data in localStorage if needed
    // localStorage.setItem("latestIntake", JSON.stringify(data));

    // Navigate to diet_plan.html
    window.location.href = "diet_plan.html";
}
// Admin navigation functions

function goToFoodDB() {
    window.location.href = "manage_food.html";
}

function goToLogic() {
    window.location.href = "update_logic.html";
}

function goToReports() {
    window.location.href = "user_reports.html";
}