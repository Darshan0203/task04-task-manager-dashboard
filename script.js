let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addtask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    if (taskText) {
        tasks.push(taskText);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        displaytask();
        taskInput.value = '';
    }
}

function deletetask() {
    tasks = [];
    localStorage.removeItem('tasks');
    displaytask();
}

function displaytask() {
    const taskList = document.getElementById('tasklist');
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
        li.onclick = () => {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            displaytask();
        };
        taskList.appendChild(li);
    });
}

function searchTasks() {
    const searchTerm = document.getElementById('searchbox').value.toLowerCase();
    const filteredTasks = tasks.filter(task => task.toLowerCase().includes(searchTerm));
    const taskList = document.getElementById('tasklist');
    taskList.innerHTML = '';
    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.textContent = task;
        taskList.appendChild(li);
    });
}
displaytask();