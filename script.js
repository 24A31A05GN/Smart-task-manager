let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {

    let taskName = document.getElementById("taskName").value;
    let assignee = document.getElementById("assignee").value;
    let dueDate = document.getElementById("dueDate").value;
    let priority = document.getElementById("priority").value;
    let label = document.getElementById("label").value;
    let status = document.getElementById("status").value;
    let progress = document.getElementById("progress").value;

    if(taskName.trim() === ""){
        alert("Please enter task name");
        return;
    }

    // AI Demo Suggestion
    if(taskName.toLowerCase().includes("urgent")){
        priority = "High";
    }

    tasks.push({
        taskName,
        assignee,
        dueDate,
        priority,
        label,
        status,
        progress
    });

    saveTasks();
    clearForm();
    displayTasks();
}

function displayTasks(){

    let container = document.getElementById("taskContainer");

    container.innerHTML = "";

    tasks.forEach((task,index)=>{

        let priorityClass =
            task.priority.toLowerCase();

        container.innerHTML += `

        <div class="task-card ${priorityClass}">

            <div class="task-title">
                ${task.taskName}
            </div>

            <div class="task-info">
                👤 ${task.assignee}
            </div>

            <div class="task-info">
                📅 ${task.dueDate}
            </div>

            <div class="task-info">
                Priority:
                <span class="badge bg-danger">
                ${task.priority}
                </span>
            </div>

            <div class="task-info">
                Label:
                <span class="badge bg-primary">
                ${task.label}
                </span>
            </div>

            <div class="task-info">
                Status:
                <span class="badge bg-success">
                ${task.status}
                </span>
            </div>

            <div class="progress">

                <div
                    class="progress-bar"
                    role="progressbar"
                    style="width:${task.progress}%">

                    ${task.progress}%

                </div>

            </div>

            <br>

            <button
            class="btn btn-warning btn-sm"
            onclick="editTask(${index})">
            Edit
            </button>

            <button
            class="btn btn-danger btn-sm"
            onclick="deleteTask(${index})">
            Delete
            </button>

        </div>

        `;
    });

    updateDashboard();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

function editTask(index){

    let task = tasks[index];

    document.getElementById("taskName").value =
        task.taskName;

    document.getElementById("assignee").value =
        task.assignee;

    document.getElementById("dueDate").value =
        task.dueDate;

    document.getElementById("priority").value =
        task.priority;

    document.getElementById("label").value =
        task.label;

    document.getElementById("status").value =
        task.status;

    document.getElementById("progress").value =
        task.progress;

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

function updateDashboard(){

    document.getElementById("totalTasks").innerText =
        tasks.length;

    let completed =
        tasks.filter(
            task => task.status === "Completed"
        ).length;

    let pending =
        tasks.filter(
            task => task.status === "To Do"
        ).length;

    let progress =
        tasks.filter(
            task => task.status === "In Progress"
        ).length;

    document.getElementById("completedTasks").innerText =
        completed;

    document.getElementById("pendingTasks").innerText =
        pending;

    document.getElementById("progressTasks").innerText =
        progress;
}

function searchTask(){

    let search =
        document.getElementById("search")
        .value.toLowerCase();

    let cards =
        document.querySelectorAll(".task-card");

    cards.forEach(card=>{

        if(
            card.innerText
            .toLowerCase()
            .includes(search)
        ){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function clearForm(){

    document.getElementById("taskName").value="";
    document.getElementById("assignee").value="";
    document.getElementById("dueDate").value="";
    document.getElementById("progress").value="";

}