function addTask() {
    const taskText = document.getElementById('new-task').value.trim();
    if (taskText === '') {
        document.getElementById('res').innerHTML = 'Please enter some text';
    }
    const todoList = document.getElementById('todo-list');
    const li = document.createElement('li'); // creating html element from js
    li.className = 'todo-item'; // giving a classname to the newly created element from js
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn'; // delete button
    deleteBtn.onclick = function () {
        todoList.removeChild(li);
    };
    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    taskText.textContent = '';
}