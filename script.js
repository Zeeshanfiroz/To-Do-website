const addButton = document.querySelector('.todo-button');
let tasks = [];
let taskIdCount = 0;
function addTask() {
    const taskInput = document.querySelector('.todo-input');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        return;
    }

    const task = {
        id: taskIdCount++,
        text: taskText,
        completed: false
    };

    tasks.push(task);
    taskInput.value = '';
    renderTasks();
    updateStats();
}
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    renderTasks();
    updateStats();
}
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
    }
}
function renderTasks() {
    const todoList = document.querySelector('.todo-list');
    todoList.innerHTML = tasks.map(task => `
        <div class="todo-item ${task.completed ? 'completed' : ''}">
            <label class="custom-checkbox">
                <input type="checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="toggleTask(${task.id})">
                <span class="checkmark"></span>
            </label>
            <span class="todo-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `).join('');
}
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.querySelector('.total-heading').textContent = total;
    document.querySelector('.completed-heading').textContent = completed;
    document.querySelector('.pending-heading').textContent = pending;
}
renderTasks();
updateStats();
addButton.addEventListener('click', addTask);
document.querySelector('.todo-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addTask();
    }
});
