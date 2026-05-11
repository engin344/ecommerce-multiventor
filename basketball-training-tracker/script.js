const STORAGE_KEY = "basketball-training-workouts";

const form = document.querySelector("#workoutForm");
const workoutList = document.querySelector("#workoutList");
const clearAllButton = document.querySelector("#clearAll");
const dateInput = document.querySelector("#date");
const totalWorkouts = document.querySelector("#totalWorkouts");
const totalMinutes = document.querySelector("#totalMinutes");
const totalMakes = document.querySelector("#totalMakes");
const topSkill = document.querySelector("#topSkill");

let workouts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

dateInput.valueAsDate = new Date();

function saveWorkouts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateValue}T00:00:00`));
}

function getTopSkill() {
  if (workouts.length === 0) {
    return "None yet";
  }

  const skillTotals = workouts.reduce((totals, workout) => {
    totals[workout.skill] = (totals[workout.skill] || 0) + 1;
    return totals;
  }, {});

  return Object.entries(skillTotals).sort((first, second) => second[1] - first[1])[0][0];
}

function updateStats() {
  const minutes = workouts.reduce((sum, workout) => sum + workout.minutes, 0);
  const makes = workouts.reduce((sum, workout) => sum + workout.makes, 0);

  totalWorkouts.textContent = workouts.length;
  totalMinutes.textContent = minutes;
  totalMakes.textContent = makes;
  topSkill.textContent = getTopSkill();
}

function createWorkoutCard(workout) {
  const card = document.createElement("article");
  const details = document.createElement("div");
  const skillTitle = document.createElement("h3");
  const dateText = document.createElement("p");
  const notesText = document.createElement("p");
  const meta = document.createElement("div");
  const minutesBadge = document.createElement("span");
  const makesBadge = document.createElement("span");
  const deleteButton = document.createElement("button");

  card.className = "workout-item";
  meta.className = "workout-item__meta";
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Delete ${workout.skill} workout`);

  skillTitle.textContent = workout.skill;
  dateText.textContent = formatDate(workout.date);
  notesText.textContent = workout.notes || "No notes added yet.";
  minutesBadge.textContent = `${workout.minutes} minutes`;
  makesBadge.textContent = `${workout.makes} makes`;
  deleteButton.textContent = "×";

  meta.append(minutesBadge, makesBadge);
  details.append(skillTitle, dateText, notesText, meta);
  card.append(details, deleteButton);

  deleteButton.addEventListener("click", () => {
    workouts = workouts.filter((item) => item.id !== workout.id);
    saveWorkouts();
    render();
  });

  return card;
}

function renderWorkouts() {
  workoutList.innerHTML = "";

  if (workouts.length === 0) {
    workoutList.innerHTML = `
      <div class="empty-state">
        <strong>No workouts yet.</strong>
        <p>Add your first session to start tracking progress.</p>
      </div>
    `;
    return;
  }

  workouts
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .forEach((workout) => workoutList.appendChild(createWorkoutCard(workout)));
}

function render() {
  updateStats();
  renderWorkouts();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const workout = {
    id: crypto.randomUUID(),
    date: formData.get("date"),
    skill: formData.get("skill"),
    minutes: Number(formData.get("minutes")),
    makes: Number(formData.get("makes")),
    notes: formData.get("notes").trim(),
  };

  workouts.push(workout);
  saveWorkouts();
  render();
  form.reset();
  dateInput.valueAsDate = new Date();
});

clearAllButton.addEventListener("click", () => {
  if (workouts.length === 0) {
    return;
  }

  const shouldClear = confirm("Delete every saved workout?");

  if (shouldClear) {
    workouts = [];
    saveWorkouts();
    render();
  }
});

render();
