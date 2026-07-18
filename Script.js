document.addEventListener("DOMContentLoaded", displayTasks);

function calculatePriority(deadline, difficulty, category) {
    let score = 0;

    const today = new Date();
    const dueDate = new Date(deadline);

    const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) score += 5;
    else if (diffDays <= 3) score += 3;
    else score += 1;

    score += Number(difficulty);

    if (category === "Work") score += 2;
    if (category === "Study") score += 1;

    if (score >= 7) return "High";
    if (score >= 4) return "Medium";
    return "Low";
}

function addTask() {
    const name = document.getElementById("taskName").value.trim();
    const deadline = document.getElementById("taskDeadline").value;
    const difficulty = document.getElementById("taskDifficulty").value;
    const category = document.getElementById("taskCategory").value;

    if (!name || !deadline || !difficulty) {
        alert("Please fill all fields");
        return;
    }

    const priority = calculatePriority(deadline, difficulty, category);

    const task = {
        id: Date.now(),
        name,
        deadline,
        difficulty,
        category,
        priority
    };

    const tasks = getTasks();
    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
    clearForm();
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function displayTasks() {
    const tasks = getTasks();
    const container = document.getElementById("tasks");

    container.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");

        div.className = `task-card priority-${task.priority.toLowerCase()}`;

        div.innerHTML = `
            <div>
                <h3>${task.name}</h3>
                <p>📅 Deadline: ${task.deadline}</p>
                <p>⚡ Difficulty: ${task.difficulty}</p>
                <p>📂 Category: ${task.category}</p>
                <p><b>Priority: ${task.priority}</b></p>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;

        container.appendChild(div);
    });
}

function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

function clearForm() {
    document.getElementById("taskName").value = "";
    document.getElementById("taskDeadline").value = "";
    document.getElementById("taskDifficulty").value = "";
}