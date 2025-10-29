const taskForm = document.getElementById('taskForm');
const taskAddButton = document.getElementById('taskAddButton');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const listItem = e.target.closest('li');
        if (listItem) {
            listItem.remove();
        }
    }
});

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = taskInput.value.trim();
    
    if (taskText) {
        const li = document.createElement('li');
        
        const taskSpan = document.createElement('span');
        taskSpan.innerText = taskText;
        
        const deleteButton = document.createElement('button');
        deleteButton.innerHTML = '×';
        deleteButton.className = 'delete-btn';
        
        li.appendChild(taskSpan);
        li.appendChild(deleteButton);
        
        taskList.appendChild(li);
        
        taskInput.value = "";
    }
});