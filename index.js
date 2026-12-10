function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";
    let priorityBadge = document.createElement("small");
    priorityBadge.innerText = task.priority || "Medium";
    priorityBadge.className = "priority-badge " + (task.priority || "Medium").toLowerCase();
    let deadline = document.getElementById("taskDeadline").value;

    checkbox.onclick = function () {
        span.classList.toggle("completed");
        updateProgress();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
        li.remove();
        updateProgress();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(priorityBadge);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
// Focus Timer

let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Focus session completed!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

updateTimerDisplay();
// Progress Tracker

function updateProgress() {
    let tasks = document.querySelectorAll("#taskList li");
    let completedTasks = document.querySelectorAll("#taskList .task-text.completed");

    let total = tasks.length;
    let completed = completedTasks.length;

    let percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    document.getElementById("progressText").innerText =
        percentage + "% Completed";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}

updateProgress();
// Dark Mode Toggle

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", isDark);
}

// Remember Theme
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
}
// Dark Mode Toggle

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("darkMode", isDark);
}

// Remember Theme
if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
}