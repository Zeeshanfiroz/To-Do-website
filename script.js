const STORAGE_KEY = 'task-manager.tasks.v1';
const form = document.querySelector('.todo-form');
const taskInput = document.querySelector('.todo-input');
const addButton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todo-list');

function loadTasks() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        return Array.isArray(data) ? data.filter(task => task && Number.isSafeInteger(task.id) && typeof task.text === 'string' && typeof task.completed === 'boolean') : [];
    } catch {
        return [];
    }
}
let tasks = loadTasks();
let taskIdCount = tasks.reduce((max, task) => Math.max(max, task.id), -1) + 1;

function refresh() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        // Keep the app usable when browser storage is unavailable.
    }
    renderTasks();
    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ id: taskIdCount++, text, completed: false });
    taskInput.value = '';
    refresh();
    taskInput.focus();
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    refresh();
}
function toggleTask(id) {
    const task = tasks.find(item => item.id === id);
    if (task) {
        task.completed = !task.completed;
        refresh();
    }
}
function renderTasks() {
    todoList.replaceChildren();
    for (const task of tasks) {
        const item = document.createElement('li');
        item.className = 'todo-item' + (task.completed ? ' completed' : '');
        const label = document.createElement('label');
        label.className = 'custom-checkbox';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', 'Mark ' + task.text + ' complete');
        checkbox.addEventListener('change', () => toggleTask(task.id));
        const checkmark = document.createElement('span');
        checkmark.className = 'checkmark';
        label.append(checkbox, checkmark);
        const title = document.createElement('span');
        title.className = 'todo-text';
        title.textContent = task.text;
        const remove = document.createElement('button');
        remove.className = 'delete-btn';
        remove.type = 'button';
        remove.textContent = 'Delete';
        remove.setAttribute('aria-label', 'Delete ' + task.text);
        remove.addEventListener('click', () => deleteTask(task.id));
        item.append(label, title, remove);
        todoList.append(item);
    }
}
function updateStats() {
    const completed = tasks.filter(task => task.completed).length;
    document.querySelector('.total-heading').textContent = tasks.length;
    document.querySelector('.completed-heading').textContent = completed;
    document.querySelector('.pending-heading').textContent = tasks.length - completed;
}
renderTasks();
updateStats();
addButton.addEventListener('click', addTask);
form.addEventListener('submit', event => {
    event.preventDefault();
    addTask();
});
