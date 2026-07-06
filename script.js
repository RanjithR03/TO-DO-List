let task = document.getElementById("task");
let action = document.getElementById("action");
let doDoList = document.getElementById("doDoList");
let finishedList = document.getElementById("finishedList");

action.addEventListener("click", addTask);

function addTask() {

    if (task.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task.value;

    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Completed";

    completeBtn.onclick = function () {
        completeBtn.remove();
        finishedList.appendChild(li);
    };

    li.appendChild(completeBtn);
    doDoList.appendChild(li);

    task.value = "";
}