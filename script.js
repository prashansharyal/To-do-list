

let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    // create li
    let li = document.createElement("li");

    // task text
    let span = document.createElement("span");
    span.innerText = taskText;

    // delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("deleteBtn");

    // delete event
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // append elements
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = "";
});