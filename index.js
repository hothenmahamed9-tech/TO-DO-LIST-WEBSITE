const taskform = document.getElementById("task-form");
const taskinput = document.getElementById("task-input");
const tasklist = document.getElementById("task-list");
taskform.addEventListener("submit", function(e){
    e.preventDefault();

    addTask(taskinput.value);

});

function addTask(task){
    const li = document.createElement("li");
    li.innerHTML = '<span class="task-text">' + task + '</span>';
 tasklist.appendChild(li);
 const span = document.createElement("span");
 span.textContent ="x"
 li.append(span)
}